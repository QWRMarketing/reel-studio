"""Machine critic, pass 2: compare a measured reel with measured references and rank what is abrupt or wrong.

Usage (from the engine folder, after analyze.py has written out/critic/<name>.json for each video):
  ../.venv/Scripts/python.exe -I tools/critic/report.py GTA --refs DM5EqooNNOP Da5jDu6twVc ...
      [--storyboard public/projects/<slug>/storyboard.json] [--strips 16]

Every flag is relative to the references: a cut is "abrupt" when a feature is beyond the references' 90th/95th
percentile for that feature, so the bar is the house style, not an arbitrary number. Writes out/critic/<name>_report.md,
<name>_events.json and frame strips around the worst events (out/critic/strips/<name>_*.jpg).
"""
import argparse
import json
import math
import os
import subprocess
import sys

import numpy as np

CRITIC = "out/critic"
# The house baseline: one analyze.py JSON per measured Metromedia reel (re-measure with tools/critic/baseline.md).
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
REFS_DIR = os.path.join(REPO, "study", "critic")
# Other style packs and the reference reels that define them (--style <id>; BASELINE.md in each folder).
STYLE_REFS = {
    "metromedia": (REFS_DIR, None),
    # @edo.growth 4:3 "case file" reels only (Oct 2026); the vertical and talking-head eras are measured but not the pack.
    "edo": (os.path.join(REPO, "study", "edo", "critic"), ["DeTT3xFk3LA", "DetrQZDRxxu", "DegzVlvE05r", "DemBfAYzjVW", "DewQHvWR9h-"]),
}


def load(name, folder=CRITIC):
    return json.load(open(os.path.join(folder, f"{name}.json"), encoding="utf-8"))


def pct(xs, q):
    xs = [x for x in xs if x is not None and not (isinstance(x, float) and math.isnan(x))]
    return float(np.percentile(xs, q)) if xs else float("nan")


def tc(t):
    return f"{int(t // 60)}:{t % 60:05.2f}"


def summary(d):
    sh = d["shots"]
    lens = np.array([s["len"] for s in sh])
    cuts = d["cuts"]
    dur = d["duration"]
    au = d.get("audio") or {}
    out = {
        "duration": dur,
        "cuts_per_min": len(cuts) / dur * 60,
        "median_shot": float(np.median(lens)),
        "mean_shot": float(lens.mean()),
        "shot_cv": float(lens.std() / lens.mean()),
        "pct_flash_lt_0_45": float((lens < 0.45).mean() * 100),
        "pct_lt_1s": float((lens < 1).mean() * 100),
        "holds_ge_2s_per_min": float((lens >= 2).sum() / dur * 60),
        "longest_hold": float(lens.max()),
        "abs_dluma_p50": pct([abs(c["d_luma"]) for c in cuts], 50),
        "abs_dluma_p90": pct([abs(c["d_luma"]) for c in cuts], 90),
        "eye_jump_p50": pct([c["eye_jump"] for c in cuts], 50),
        "eye_jump_p90": pct([c["eye_jump"] for c in cuts], 90),
        "speed_jump_p90": pct([abs(math.log(c["speed_ratio"])) for c in cuts], 90),
        "dir_flip_pct": float(np.mean([c["dir_cos"] is not None and c["dir_cos"] < -0.5 for c in cuts]) * 100) if cuts else 0,
        "motion_p50": pct([s["motion"] for s in sh], 50),
        "frozen_pct": float(np.mean([s["motion"] < 0.06 and s["len"] > 0.8 for s in sh]) * 100),
        "zoom_abs_p90": pct([abs(s["zoom_rate"]) for s in sh], 90),
        "luma_mean": pct([s["luma"] for s in sh], 50),
        "sat_mean": pct([s["sat"] for s in sh], 50),
        "adj_luma_step_p90": pct([abs(sh[i + 1]["luma"] - sh[i]["luma"]) for i in range(len(sh) - 1)], 90),
        "rms_p50": au.get("rms_db_p50", float("nan")),
        "rms_p10": au.get("rms_db_p10", float("nan")),
        "dead_air_per_min": len(au.get("dead_air", [])) / dur * 60,
        "level_jumps_per_min": len(au.get("level_jumps", [])) / dur * 60,
        "clicks_per_min": len(au.get("clicks", [])) / dur * 60,
        "cuts_on_onset_pct": float(np.mean([c.get("to_onset", 9) < 0.06 for c in cuts]) * 100) if cuts else 0,
        "cuts_on_beat_pct": float(np.mean([c.get("to_beat", 9) < 0.06 for c in cuts]) * 100) if cuts else 0,
        "tempo": au.get("tempo", float("nan")),
    }
    if any("to_word" in c for c in cuts):
        out["cuts_on_word_pct"] = float(np.mean([c["to_word"] < 0.1 for c in cuts]) * 100)
        out["mid_word_cut_pct"] = float(np.mean([bool(c.get("mid_word")) for c in cuts]) * 100)
        out["cut_to_word_p50"] = pct([c["to_word"] for c in cuts], 50)
    if d.get("speech"):
        out["wps"] = d["speech"]["wps"]
        out["vo_gap_max"] = d["speech"]["gap_max"]
        if "bed_under_voice_db" in d["speech"]:
            out["bed_under_voice_db"] = d["speech"]["bed_under_voice_db"]
    clips = [s["clip"] for s in sh if "clip" in s]
    if clips:
        out["clip_p50"] = float(np.median(clips))
        out["clip_p10"] = float(np.percentile(clips, 10))
    return out


LABELS = {
    "cuts_per_min": ("cuts / min", "{:.0f}"),
    "median_shot": ("median shot (s)", "{:.2f}"),
    "mean_shot": ("mean shot (s)", "{:.2f}"),
    "shot_cv": ("shot-length variation (CV)", "{:.2f}"),
    "pct_flash_lt_0_45": ("flash shots < 0.45 s (%)", "{:.0f}"),
    "pct_lt_1s": ("shots < 1 s (%)", "{:.0f}"),
    "holds_ge_2s_per_min": ("holds ≥ 2 s per min", "{:.1f}"),
    "longest_hold": ("longest hold (s)", "{:.1f}"),
    "abs_dluma_p50": ("brightness jump at cut, median", "{:.1f}"),
    "abs_dluma_p90": ("brightness jump at cut, p90", "{:.1f}"),
    "eye_jump_p50": ("eye-trace jump at cut, median", "{:.3f}"),
    "eye_jump_p90": ("eye-trace jump at cut, p90", "{:.3f}"),
    "speed_jump_p90": ("motion-speed jump at cut, p90 |ln|", "{:.2f}"),
    "dir_flip_pct": ("motion direction flips at cut (%)", "{:.0f}"),
    "motion_p50": ("in-shot motion, median (px/f)", "{:.2f}"),
    "frozen_pct": ("frozen shots > 0.8 s (%)", "{:.0f}"),
    "zoom_abs_p90": ("zoom rate p90", "{:.3f}"),
    "luma_mean": ("brightness (median shot)", "{:.0f}"),
    "sat_mean": ("chroma saturation (median shot)", "{:.1f}"),
    "adj_luma_step_p90": ("grade step between shots, p90", "{:.1f}"),
    "rms_p50": ("audio RMS median (dBFS)", "{:.1f}"),
    "rms_p10": ("audio RMS 10th pct (dBFS)", "{:.1f}"),
    "dead_air_per_min": ("dead-air gaps / min", "{:.2f}"),
    "level_jumps_per_min": ("sudden level jumps / min", "{:.1f}"),
    "clicks_per_min": ("click transients / min", "{:.1f}"),
    "cuts_on_onset_pct": ("cuts on an audio onset (%)", "{:.0f}"),
    "cuts_on_beat_pct": ("cuts on a detected beat (%)", "{:.0f}"),
    "cuts_on_word_pct": ("cuts within 0.1 s of a word onset (%)", "{:.0f}"),
    "mid_word_cut_pct": ("cuts inside a word (%)", "{:.0f}"),
    "cut_to_word_p50": ("cut → nearest word onset, median (s)", "{:.2f}"),
    "wps": ("words / s", "{:.2f}"),
    "vo_gap_max": ("longest VO gap (s)", "{:.2f}"),
    "bed_under_voice_db": ("music+SFX bed under voice (dB, word-gap estimate)", "{:.1f}"),
    "clip_p50": ("CLIP picture↔words match, median", "{:.3f}"),
    "clip_p10": ("CLIP picture↔words match, p10", "{:.3f}"),
}


def strip(video, t, path, box):
    """5 frames around a cut (−0.12, −0.04, +0.04, +0.12, +0.32 s) side by side."""
    x0, y0, x1, y1 = box
    ts = [t - 0.12, t - 0.04, t + 0.04, t + 0.12, t + 0.32]
    inputs = []
    for q in ts:
        inputs += ["-ss", f"{max(0, q):.3f}", "-i", video]
    crop = f"crop={x1 - x0}:{y1 - y0}:{x0}:{y0},scale=320:-2"
    graph = ";".join(f"[{i}:v]{crop},trim=end_frame=1[v{i}]" for i in range(5)) + ";" + "".join(f"[v{i}]" for i in range(5)) + "hstack=inputs=5"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", graph, "-frames:v", "1", path], check=False)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("name")
    ap.add_argument("--refs", nargs="*", help="names in --refs-dir (default: every JSON there)")
    ap.add_argument("--refs-dir", default=REFS_DIR)
    ap.add_argument("--style", choices=sorted(STYLE_REFS), help="compare with this style pack's reference reels")
    ap.add_argument("--storyboard")
    ap.add_argument("--strips", type=int, default=16)
    a = ap.parse_args()
    if a.style:
        a.refs_dir, ids = STYLE_REFS[a.style]
        a.refs = a.refs or ids
    me = load(a.name)
    if not a.refs:
        a.refs = sorted(f[:-5] for f in os.listdir(a.refs_dir) if f.endswith(".json") and not f.endswith("_events.json"))
    refs = [load(r, a.refs_dir) for r in a.refs]
    S = summary(me)
    R = [summary(r) for r in refs]

    # 1. House-style table: ours vs the reference range.
    md = [f"# Machine critic — {a.name}", "", f"Video `{me['video']}` · {me['duration']:.1f} s · cuts from {me['cut_source']} · compared with {len(refs)} reference reels.", ""]
    md += ["## 1. Ours vs the references", "", "| metric | ours | refs p10 | refs median | refs p90 | verdict |", "|---|---|---|---|---|---|"]
    for k, (lab, fmt) in LABELS.items():
        if k not in S:
            continue
        vals = [r[k] for r in R if k in r and not math.isnan(r[k])]
        if not vals:
            continue
        lo, mid, hi = np.percentile(vals, 10), np.median(vals), np.percentile(vals, 90)
        v = S[k]
        verdict = "✅" if lo <= v <= hi else ("⬆ above" if v > hi else "⬇ below")
        md.append(f"| {lab} | **{fmt.format(v)}** | {fmt.format(lo)} | {fmt.format(mid)} | {fmt.format(hi)} | {verdict} |")
    md.append("")

    # 2. Per-event flags, thresholds from the pooled reference cuts/shots.
    rc = [c for r in refs for c in r["cuts"]]
    rs = [s for r in refs for s in r["shots"]]
    th = {
        "eye": pct([c["eye_jump"] for c in rc], 90),
        "dluma": pct([abs(c["d_luma"]) for c in rc], 90),
        "speed": pct([abs(math.log(c["speed_ratio"])) for c in rc], 90),
        "zoom": pct([abs(s["zoom_rate"]) for s in rs], 95),
        "motion_lo": pct([s["motion"] for s in rs if s["len"] > 0.8], 10),
        "clip_lo": pct([s["clip"] for s in rs if "clip" in s], 10),
        "to_word": pct([c["to_word"] for c in rc if "to_word" in c], 90),
    }
    sb = json.load(open(a.storyboard, encoding="utf-8")) if a.storyboard else None
    shot_at = lambda t: next((s for s in (sb["shots"] if sb else []) if s["start"] - 0.02 <= t < s["end"]), None)
    events = []
    # A cut renders on the frame that rounds the shot's start (2.493 s → frame 62 = 2.48 s): match the nearest start.
    starts = sorted(sb["shots"], key=lambda s: s["start"]) if sb else []
    cut_shot = lambda t: min(starts, key=lambda s: abs(s["start"] - t)) if starts and min(abs(s["start"] - t) for s in starts) <= 0.06 else shot_at(t + 0.01)
    for c in me["cuts"]:
        s_in = cut_shot(c["t"])
        trans = (s_in or {}).get("transition", "cut")
        why = []
        score = 0.0
        intended_flash = trans in ("flash", "invert") or c["flash"]
        if c["eye_jump"] > th["eye"]:
            why.append(f"eye-trace jumps {c['eye_jump']:.2f} of frame (refs p90 {th['eye']:.2f}) — the eye has to hunt for the subject")
            score += c["eye_jump"] / th["eye"]
        if abs(c["d_luma"]) > th["dluma"] and not intended_flash:
            why.append(f"brightness jumps {c['d_luma']:+.0f} (refs p90 ±{th['dluma']:.0f}) without a flash to motivate it")
            score += abs(c["d_luma"]) / th["dluma"]
        sj = abs(math.log(c["speed_ratio"]))
        if sj > th["speed"]:
            why.append(f"motion speed changes ×{c['speed_ratio']:.1f} across the cut ({c['speed_pre']:.2f}→{c['speed_post']:.2f} px/f)")
            score += sj / th["speed"]
        if c["dir_cos"] is not None and c["dir_cos"] < -0.6:
            why.append("camera/subject motion reverses direction across the cut")
            score += 1.0
        # Picture cuts inside a word are normal over VO (refs 34–58 %), so they are reported as a rate, not flagged.
        if "to_word" in c and c["to_word"] > max(0.35, th["to_word"]) and not c.get("mid_word"):
            why.append(f"cut is {c['to_word']:.2f} s from any word onset (lands in a pause, not on a clause)")
            score += 0.5
        if c.get("click_near"):
            why.append("audio click/pop within 60 ms of the cut")
            score += 1.0
        if why:
            events.append({"t": c["t"], "type": "cut", "transition": trans, "score": round(score, 2), "why": why})
    for i, s in enumerate(me["shots"]):
        why = []
        score = 0.0
        if s["len"] > 0.8 and s["motion"] < th["motion_lo"]:
            why.append(f"frozen for {s['len']:.1f} s (motion {s['motion']:.2f} px/f, refs p10 {th['motion_lo']:.2f}) — add drift/push")
            score += 0.8 + s["len"] / 3
        if abs(s["zoom_rate"]) > th["zoom"]:
            why.append(f"zoom rate {s['zoom_rate']:+.3f} beyond refs p95 {th['zoom']:.3f} — reads as an aggressive punch")
            score += abs(s["zoom_rate"]) / th["zoom"]
        if "clip" in s and s["clip"] < th["clip_lo"]:
            why.append(f"picture barely matches the words (CLIP {s['clip']:.3f} < refs p10 {th['clip_lo']:.3f}): “{s['said'][:70]}”")
            score += 0.7
        if i and abs(s["luma"] - me["shots"][i - 1]["luma"]) > max(60, S["adj_luma_step_p90"] * 1.2):
            pass  # covered by the per-cut brightness flag
        if why:
            events.append({"t": s["start"], "end": s["end"], "type": "shot", "score": round(score, 2), "why": why})
    au = me.get("audio") or {}
    for t, d in au.get("level_jumps", []):
        events.append({"t": t, "type": "audio", "score": round(abs(d) / 12, 2), "why": [f"audio level {'rises' if d > 0 else 'drops'} {abs(d):.0f} dB in 100 ms"]})
    for t0, t1 in au.get("dead_air", []):
        events.append({"t": t0, "end": t1, "type": "audio", "score": 1.5, "why": [f"dead air {t1 - t0:.2f} s (below −45 dBFS)"]})
    for t in au.get("clicks", []):
        events.append({"t": t, "type": "audio", "score": 0.8, "why": ["click/pop transient"]})

    # Storyboard checks (only for our own builds): zoom amount, reading time on text-heavy shots, caption load.
    if sb:
        P = sb.get("phrases", [])
        W = sb.get("words", [])
        for s in sb["shots"]:
            cam = s.get("camera") or {}
            scales = []
            if cam.get("scale"):
                scales += list(cam["scale"])
            # camera.steps are step-zooms: hard cuts to a tighter crop (the engine and clampZoom treat them so), not pushes.
            if scales and max(scales) / max(1e-3, min(scales)) > 1.2:
                events.append({"t": s["start"], "end": s["end"], "type": "zoom", "score": round(max(scales) / min(scales) - 0.2, 2),
                               "why": [f"camera scales {min(scales):.2f}→{max(scales):.2f} (×{max(scales) / min(scales):.2f}) in {s['end'] - s['start']:.1f} s; craft limit ≈ ×1.15 per push"]})
            card = s.get("card")
            if card:
                # card.read = the words meant to be read (a highlighted figure); the rest of the page is texture (same rule as plan-kit lint).
                read = card.get("read")  # a word count (plan-kit lint) or the words themselves
                txt = read if isinstance(read, str) else " ".join(str(v) for k, v in card.items() if k in ("title", "dek", "query", "lines", "text", "outlet") and v)
                n = read if isinstance(read, (int, float)) else len(txt.replace("[", " ").split())
                need = 0.3 + 0.25 * min(n, 14)
                if s["end"] - s["start"] < need:
                    events.append({"t": s["start"], "end": s["end"], "type": "read", "score": round(need / (s["end"] - s["start"]), 2),
                                   "why": [f"{card.get('type')} card with ~{n} words held {s['end'] - s['start']:.2f} s; needs ≈ {need:.1f} s to read"]})
        for p in P:
            ws = W[p["from"] : p["to"] + 1]
            if len(ws) > 7:
                events.append({"t": ws[0]["start"], "type": "caption", "score": round((len(ws) - 7) / 4, 2),
                               "why": [f"caption phrase holds {len(ws)} words on screen at once (“{' '.join(w['text'] for w in ws)[:60]}”) — refs build 2–6"]})

    events.sort(key=lambda e: -e["score"])
    md += ["## 2. Worst moments (ranked)", "", "| # | time | kind | score | what the machine sees |", "|---|---|---|---|---|"]
    for k, e in enumerate(events[:40], 1):
        span = f"{tc(e['t'])}" + (f"–{tc(e['end'])}" if e.get("end") else "")
        kind = e["type"] + (f" ({e['transition']})" if e.get("transition") and e["transition"] != "cut" else "")
        md.append(f"| {k} | {span} | {kind} | {e['score']} | {'; '.join(e['why'])} |")
    md.append("")
    counts = {}
    for e in events:
        counts[e["type"]] = counts.get(e["type"], 0) + 1
    md += ["Flag counts: " + ", ".join(f"{k} {v}" for k, v in sorted(counts.items(), key=lambda x: -x[1])), "",
           "Thresholds (pooled reference cuts/shots): " + ", ".join(f"{k} {v:.3f}" for k, v in th.items()), ""]

    os.makedirs(os.path.join(CRITIC, "strips"), exist_ok=True)
    n_strip = 0
    for e in events:
        if n_strip >= a.strips:
            break
        if e["type"] != "cut":
            continue
        n_strip += 1
        p = os.path.join(CRITIC, "strips", f"{a.name}_{n_strip:02d}_{e['t']:.2f}.jpg")
        strip(me["video"], e["t"], p, me["box"])
        e["strip"] = p
    json.dump({"summary": S, "refs": dict(zip(a.refs, R)), "thresholds": th, "events": events}, open(os.path.join(CRITIC, f"{a.name}_events.json"), "w", encoding="utf-8"), indent=1)
    open(os.path.join(CRITIC, f"{a.name}_report.md"), "w", encoding="utf-8").write("\n".join(md))
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(md[:60]))


if __name__ == "__main__":
    main()
