"""Motion learner: per-template motion fingerprints learned from the measured Metromedia reels, and a scorer that says
how close a new animation is to them (and where it is better or worse).

Usage (from the engine folder):
  PY=../.venv/Scripts/python.exe
  $PY -I tools/motion-learn.py learn                      # 8 reels × reel skeletons → templates/motion_learned.json
  $PY -I tools/motion-learn.py ref <clip.mp4> --style <id> # a repo style's own timing (its video) → out/motion/styles/<id>.json
  $PY -I tools/motion-learn.py score <render.mp4> --template T20 [--start 3.1 --end 4.2] [--tone tense|rapid|calm]

What it learns. The reel skeletons in study/templates/TEMPLATES.md label every second of the 8 reels with a template
(primary segments and nested instances). For each reel, one pass measures per frame the same signal as
tools/critic/events.py (mean luma difference at 320 px, share of the picture that changed, same cut rule), plus
saturation, flat "designed canvas" blocks and small colour thumbnails. Each labelled segment then gives:
  dur, shot lengths and cuts/s inside it, animation events (visible frames, `front` = share of the motion in the first
  third → easing, `dup` = zero-difference frames → stepped animation), time to the first move, hold share, motion,
  brightness, saturation, designed share, and accent colours (k-means on saturated pixels).
Per template the segments are pooled into p10 / median / p90 bands. Tone factors come from the user's own films as
measured by the critic are recorded as evidence (out/critic/GTA.json = the slower film, vibe-01.json = the rapid one); a
tone moves the target inside each band (rapid toward p10–median, tense/calm toward median–p90), never outside it.
tools/motion.mjs reads the result and writes the numbers into each motion style's prompt; `score` closes the loop.
"""
import argparse
import glob
import json
import math
import os
import re
import sys

import cv2
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
ENGINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STUDY = os.path.join(os.path.dirname(ENGINE), "study")
CACHE = os.path.join(ENGINE, "out", "motion", "cache")

METRICS = {  # key: (label, unit, how a deviation is fixed)
    "dur": ("beat length", "s", "shorten or lengthen the beat to the VO; the band is what the house gives this beat"),
    "shot": ("shot length", "s", "cut more often (below) or hold longer (above)"),
    "cuts_per_s": ("cuts per second", "/s", "add or remove picture changes inside the beat"),
    "event": ("move duration (visible)", "s", "retime the main moves; build an expo-out ~1.5x the visible length"),
    "front": ("easing front-load", "", "≥ 0.5 = expo/ease-out arrive-fast-land-soft; raise it by front-loading the curve"),
    "dup": ("stepped frames", "", "high = on-twos stop-motion feel; lower it with per-frame motion, or raise it on purpose"),
    "first_move": ("time to first move", "s", "something must move within this time of the beat starting"),
    "hold": ("hold share", "", "share of frames with no visible move; above band = dead air (add a slow push), below = restless"),
    "motion": ("motion energy", "lv/f", "average picture change per frame"),
    "luma": ("brightness", "0-255", "grade brighter or darker"),
    "sat": ("saturation", "%", "push or pull colour"),
    "designed": ("designed-canvas share", "", "share of flat designed blocks (paper, slate, card) vs footage"),
}
# Direction-aware fixes where "above" and "below" need different advice.
FIX = {
    ("dur", "above"): "the beat runs longer than the house gives it: tighten the VO or split it into two beats",
    ("dur", "below"): "the beat is shorter than the house gives it: let the picture breathe or merge it with its neighbour",
    ("event", "above"): "moves are slower than the house: shorten them (house moves land in ~0.1–0.4 s visible)",
    ("event", "below"): "moves are snappier than the house: lengthen them a little or ease them out",
    ("front", "above"): "moves are more front-loaded (snappier) than the house: soften the ease-out",
    ("front", "below"): "moves start too slowly: front-load the curve (expo/ease-out, arrive fast, land soft)",
    ("first_move", "above"): "nothing moves for too long after the beat starts: start a push or the first element sooner",
    ("hold", "above"): "too many still frames: add a slow push or a small secondary move on holds",
    ("hold", "below"): "restless: let key frames hold so the eye can read",
    ("motion", "above"): "more picture change than the house: calm the camera or the cut rate",
    ("motion", "below"): "less picture change than the house: add a push, a cut or a moving element",
    ("sat", "below"): "less saturated than the house refs (fine if the film's grade is deliberately matte); otherwise lift colour",
    ("sat", "above"): "more saturated than the house refs: pull colour toward the matte grade",
}


# ---------------------------------------------------------------- measurement (shared by learn / ref / score)
def active_box(path):
    cap = cv2.VideoCapture(path)
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or 1
    acc = []
    for i in np.linspace(0, n - 1, 24).astype(int):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(i))
        ok, f = cap.read()
        if ok:
            acc.append(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY))
    cap.release()
    if not acc:
        return None
    st = np.stack(acc)
    dark_rows = ((st < 18).mean(2) > 0.98).mean(0) > 0.9
    dark_cols = ((st < 18).mean(1) > 0.98).mean(0) > 0.9
    rows, cols = np.where(~dark_rows)[0], np.where(~dark_cols)[0]
    if not len(rows) or not len(cols):
        return None
    return int(cols[0]), int(rows[0]), int(cols[-1]) + 1, int(rows[-1]) + 1


def measure(path, cache_key=None):
    """Per-frame signal for a whole clip (cached by key)."""
    if cache_key:
        os.makedirs(CACHE, exist_ok=True)
        cp = os.path.join(CACHE, f"{cache_key}.npz")
        if os.path.exists(cp) and os.path.getmtime(cp) > os.path.getmtime(path):
            z = np.load(cp)
            return {k: z[k] for k in z.files}
    box = active_box(path)
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 25.0
    prev, diffs, changed, luma, sat, flat, thumbs, thumb_t = None, [], [], [], [], [], [], []
    i = 0
    while True:
        ok, f = cap.read()
        if not ok:
            break
        if box:
            f = f[box[1]: box[3], box[0]: box[2]]
        h, w = f.shape[:2]
        small = cv2.resize(f, (320, max(1, int(320 * h / w))))
        g = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY).astype(np.float32)
        hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)
        luma.append(float(g.mean()))
        sat.append(float(hsv[..., 1].mean() / 2.55))
        # Designed canvas: share of 16 px blocks that are flat (paper, slate, card) — as in tools/style-learn.py.
        bh, bw = g.shape[0] // 16, g.shape[1] // 16
        blocks = g[: bh * 16, : bw * 16].reshape(bh, 16, bw, 16).std(axis=(1, 3))
        flat.append(float((blocks < 4).mean()) if blocks.size else 0.0)
        ad = None if prev is None else np.abs(g - prev)
        diffs.append(0.0 if ad is None else float(ad.mean()))
        changed.append(0.0 if ad is None else float((ad > 25).mean()))
        prev = g
        if i % max(1, int(round(fps / 5))) == 0:  # colour thumbnail 5× a second
            thumbs.append(cv2.cvtColor(cv2.resize(f, (64, max(1, int(64 * h / w)))), cv2.COLOR_BGR2RGB))
            thumb_t.append(i / fps)
        i += 1
    cap.release()
    th = max((t.shape[0] for t in thumbs), default=36)
    thumbs = np.stack([cv2.resize(t, (64, th)) for t in thumbs]) if thumbs else np.zeros((0, th, 64, 3), np.uint8)
    res = {"fps": np.array(fps), "diff": np.array(diffs), "changed": np.array(changed), "luma": np.array(luma), "sat": np.array(sat),
           "flat": np.array(flat), "thumbs": thumbs, "thumb_t": np.array(thumb_t)}
    if cache_key:
        np.savez_compressed(cp, **res)
    return res


def cuts_of(d, ch):
    """Cut frames: same rule as tools/critic/events.py."""
    n = len(d)
    med = np.array([np.median(d[max(0, i - 6): i + 7]) for i in range(n)])
    return [i for i in range(1, n) if ch[i] > 0.45 and d[i] > 18 and d[i] > 6 * max(med[i], 0.5) and d[i] >= d[max(0, i - 1)] and d[i] >= d[min(n - 1, i + 1)]]


def runs(mask, gap=2):
    out, start, last = [], None, None
    for i, m in enumerate(mask):
        if m:
            if start is None:
                start = i
            elif i - last > gap + 1:
                out.append((start, last))
                start = i
            last = i
    if start is not None:
        out.append((start, last))
    return out


def segment_features(sig, cuts, t0, t1):
    fps = float(sig["fps"])
    d, n = sig["diff"], len(sig["diff"])
    f0, f1 = max(0, int(round(t0 * fps))), min(n, int(round(t1 * fps)))
    if f1 - f0 < 3:
        return None
    inside = [c for c in cuts if f0 < c < f1]
    bounds = [f0] + inside + [f1]
    shots, events, moving = [], [], 0
    for s, e in zip(bounds[:-1], bounds[1:]):
        shots.append((e - s) / fps)
        seg = d[s + 1: e]
        if len(seg) < 2:
            continue
        thr = max(1.2, 3 * float(np.median(seg)))
        for a0, a1 in runs(seg > thr):
            m = seg[a0: a1 + 1]
            k = len(m)
            if k < 2:
                continue
            third = max(1, k // 3)
            events.append({"t": (s + 1 + a0) / fps, "dur": k / fps, "front": float(m[:third].sum() / max(m.sum(), 1e-6)) if k >= 3 else None,
                           "dup": float((m < 0.05).mean())})
            moving += k
    starts = [ev["t"] for ev in events] + [c / fps for c in inside]
    first = (min(starts) - t0) if starts else (t1 - t0)
    sl = slice(f0, f1)
    tt = sig["thumb_t"]
    th = sig["thumbs"][(tt >= t0) & (tt < t1)] if len(tt) else []
    return {
        "dur": t1 - t0,
        "shots": shots,
        "cuts_per_s": len(inside) / (t1 - t0),
        "events": events,
        "first_move": max(0.0, first),
        "hold": 1 - moving / max(1, f1 - f0),
        "motion": float(np.median(d[sl])),
        "luma": float(sig["luma"][sl].mean()),
        "sat": float(sig["sat"][sl].mean()),
        "designed": float(sig["flat"][sl].mean()),
        "thumbs": th,
    }


def kmeans_accents(pixels, k=3, seed=7):
    """Saturated, not-too-dark pixels → k cluster centres with shares (deterministic)."""
    if len(pixels) < k * 20:
        return []
    rng = np.random.default_rng(seed)
    px = pixels.astype(np.float32)
    if len(px) > 20000:
        px = px[rng.choice(len(px), 20000, replace=False)]
    cen = px[rng.choice(len(px), k, replace=False)]
    for _ in range(20):
        lab = np.argmin(((px[:, None, :] - cen[None]) ** 2).sum(2), 1)
        new = np.array([px[lab == j].mean(0) if (lab == j).any() else cen[j] for j in range(k)])
        if np.allclose(new, cen, atol=0.5):
            break
        cen = new
    shares = np.bincount(lab, minlength=k) / len(lab)
    order = np.argsort(-shares)
    return [{"hex": "#%02x%02x%02x" % tuple(int(round(v)) for v in cen[j]), "share": round(float(shares[j]), 2)} for j in order]


def saturated(thumbs):
    if not len(thumbs):
        return np.zeros((0, 3))
    px = np.concatenate([t.reshape(-1, 3) for t in thumbs])
    hsv = cv2.cvtColor(px.reshape(-1, 1, 3).astype(np.uint8), cv2.COLOR_RGB2HSV).reshape(-1, 3)
    return px[(hsv[:, 1] > 115) & (hsv[:, 2] > 75)]


def band(xs, nd=2):
    xs = [x for x in xs if x is not None and not (isinstance(x, float) and math.isnan(x))]
    if not xs:
        return None
    return [round(float(np.percentile(xs, q)), nd) for q in (10, 50, 90)]


def pool(feats):
    """Segment features → one fingerprint with p10/median/p90 bands."""
    evs = [e for f in feats for e in f["events"]]
    fp = {
        "segments": len(feats),
        "dur": band([f["dur"] for f in feats]),
        "shot": band([s for f in feats for s in f["shots"]]),
        "cuts_per_s": band([f["cuts_per_s"] for f in feats]),
        "event": band([e["dur"] for e in evs]),
        "front": band([e["front"] for e in evs if e["front"] is not None]),
        "dup": band([e["dup"] for e in evs]),
        "first_move": band([f["first_move"] for f in feats]),
        "hold": band([f["hold"] for f in feats]),
        "motion": band([f["motion"] for f in feats]),
        "luma": band([f["luma"] for f in feats], 0),
        "sat": band([f["sat"] for f in feats], 1),
        "designed": band([f["designed"] for f in feats]),
        "events_per_s": round(len(evs) / max(1e-6, sum(f["dur"] for f in feats)), 2),
    }
    fr = fp["front"][1] if fp["front"] else 0.33
    fp["ease"] = "expo-out (arrive fast, land soft)" if fr >= 0.5 else "ease-out" if fr >= 0.4 else "near-linear / ease-in-out" if fr >= 0.28 else "ease-in (builds into the hit)"
    du = fp["dup"][1] if fp["dup"] else 0
    fp["stepping"] = "on twos (~12 fps stop-motion)" if du >= 0.4 else "partly stepped" if du >= 0.15 else "on ones (smooth)"
    acc = kmeans_accents(saturated([t for f in feats for t in f["thumbs"]]))
    fp["accents"] = acc
    return fp


# ---------------------------------------------------------------- skeleton parsing
def parse_skeleton(path):
    txt = open(path, encoding="utf-8").read()
    codes = dict(re.findall(r"\*\*([A-Z])\*\* (D[\w-]+)", txt.split("## Summary")[0]))
    sk = txt.split("## Reel skeletons", 1)[1].split("**The common spine", 1)[0]
    segs, reel = [], None
    for line in sk.splitlines():
        m = re.match(r"\*\*([A-Z]) (D[\w-]+) \(", line)
        if m:
            reel = m.group(2)
            continue
        m = re.match(r"\d+\. (\d+\.\d+)–(\d+\.\d+) (.*)$", line.strip())
        if not (m and reel):
            continue
        t0, t1, rest = float(m.group(1)), float(m.group(2)), m.group(3)
        head = re.split(r"[\[(]", rest, 1)[0]
        for tid in sorted(set(re.findall(r"T\d\d", head))):
            segs.append({"reel": reel, "template": tid, "start": t0, "end": t1, "kind": "primary"})
        nb = re.search(r"\[(.*)\]", rest)
        if nb:
            for part in nb.group(1).split(";"):
                ids = re.findall(r"T\d\d", part.split("–")[0])
                ids = [x for x in ids if x] or []
                for a, b in re.findall(r"(\d+\.\d+)–(\d+\.\d+)", part):
                    for tid in sorted(set(ids)):
                        segs.append({"reel": reel, "template": tid, "start": float(a), "end": float(b), "kind": "nested"})
    return codes, segs


def film_tempo(name):
    p = os.path.join(ENGINE, "out", "critic", f"{name}.json")
    if not os.path.exists(p):
        return None
    sh = [s["len"] for s in json.load(open(p, encoding="utf-8")).get("shots", [])]
    return float(np.median(sh)) if sh else None


# ---------------------------------------------------------------- commands
def cmd_learn(a):
    codes, segs = parse_skeleton(a.skeleton)
    by_reel = {}
    for s in segs:
        by_reel.setdefault(s["reel"], []).append(s)
    feats_by_t, house, reels_used = {}, [], []
    for reel, ss in by_reel.items():
        path = os.path.join(a.reels, f"{reel}.mp4")
        if not os.path.exists(path):
            print(f"skip {reel}: no video")
            continue
        print(f"measuring {reel} …", flush=True)
        sig = measure(path, cache_key=reel)
        cuts = cuts_of(sig["diff"], sig["changed"])
        dur = len(sig["diff"]) / float(sig["fps"])
        reels_used.append(reel)
        whole = segment_features(sig, cuts, 0, dur)
        if whole:
            house.append(whole)
        for s in ss:
            f = segment_features(sig, cuts, s["start"], min(s["end"], dur))
            if f:
                f["reel"], f["kind"] = reel, s["kind"]
                feats_by_t.setdefault(s["template"], []).append(f)
    templates = {}
    for tid in sorted(feats_by_t):
        fs = feats_by_t[tid]
        fp = pool(fs)
        fp["reels"] = sorted({f["reel"] for f in fs})
        fp["primary_segments"] = sum(f["kind"] == "primary" for f in fs)
        templates[tid] = fp
    # Tones move the target inside each learned band (0 = p10, 0.5 = median, 1 = p90) instead of inventing multipliers:
    # rapid sits toward the quick end, tense/calm toward the long end. The user's own films (critic-measured median
    # shot vs the Metromedia baseline) are kept as evidence: GTA = the slow film, vibe-01 = the rapid one.
    base = [s["len"] for p in glob.glob(os.path.join(STUDY, "critic", "*.json")) for s in json.load(open(p, encoding="utf-8")).get("shots", [])]
    base_med = float(np.median(base)) if base else None
    tones = {}
    for tone, pos, film in (("rapid", 0.25, "vibe-01"), ("house", 0.5, None), ("tense", 0.75, "GTA"), ("calm", 0.75, None)):
        med = film_tempo(film) if film else None
        tones[tone] = {"position": pos, "film_ratio": round(med / base_med, 2) if (med and base_med) else None,
                       "measured_from": f"out/critic/{film}.json median shot {med:.2f} s vs Metromedia {base_med:.2f} s" if (med and base_med) else
                       ("Metromedia baseline" if tone == "house" else "no film of this tone measured yet")}
    out = {
        "about": "Per-template motion fingerprints learned by tools/motion-learn.py from the 8 measured Metromedia reels (study/reels) and the reel skeletons in study/templates/TEMPLATES.md. Bands are [p10, median, p90]. Times in seconds.",
        "metrics": {k: {"label": v[0], "unit": v[1], "fix": v[2]} for k, v in METRICS.items()},
        "reels": reels_used,
        "tones": tones,
        "house": pool(house),
        "templates": templates,
    }
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    json.dump(out, open(a.out, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"wrote {a.out}: {len(templates)} templates from {len(reels_used)} reels, {sum(len(v) for v in feats_by_t.values())} segments")
    print("tones: " + ", ".join(f"{k} @{v['position']} (film ×{v['film_ratio']})" for k, v in tones.items()))
    for tid, fp in templates.items():
        print(f"  {tid} n={fp['segments']:2d} dur {fp['dur']} shot {fp['shot']} event {fp['event']} {fp['ease']} · {fp['stepping']}")


def at(b, pos):
    """Value at a band position: 0 = p10, 0.5 = median, 1 = p90 (piecewise linear)."""
    lo, md, hi = b
    return lo + (md - lo) * pos * 2 if pos <= 0.5 else md + (hi - md) * (pos - 0.5) * 2


def compare(fp, ours, pos=0.5):
    """Acceptance = inside the house band (p10–p90); the tone only moves the target inside it."""
    rows, inside = [], 0
    timed = {"dur", "shot", "event", "first_move", "hold"}
    for k in METRICS:
        b = fp.get(k)
        v = ours.get(k)
        if not b or v is None:
            continue
        lo, md, hi = b
        # Longer tones sit high on time bands and low on cut rate; rapid the opposite.
        target = at(b, pos if k in timed else (1 - pos) if k == "cuts_per_s" else 0.5)
        verdict = "ok" if lo <= v <= hi else ("above" if v > hi else "below")
        inside += verdict == "ok"
        rows.append({"metric": k, "label": METRICS[k][0], "ours": round(v, 3), "band": [round(lo, 3), round(md, 3), round(hi, 3)], "target": round(target, 3),
                     "verdict": verdict, "fix": None if verdict == "ok" else FIX.get((k, verdict), METRICS[k][2])})
    return rows, inside


def summarize(f):
    evs = f["events"]
    fr = [e["front"] for e in evs if e["front"] is not None]
    return {"dur": f["dur"], "shot": float(np.median(f["shots"])) if f["shots"] else None, "cuts_per_s": f["cuts_per_s"],
            "event": float(np.median([e["dur"] for e in evs])) if evs else None, "front": float(np.median(fr)) if fr else None,
            "dup": float(np.median([e["dup"] for e in evs])) if evs else None, "first_move": f["first_move"], "hold": f["hold"],
            "motion": f["motion"], "luma": f["luma"], "sat": f["sat"], "designed": f["designed"]}


def cmd_ref(a):
    sig = measure(a.clip)
    cuts = cuts_of(sig["diff"], sig["changed"])
    dur = len(sig["diff"]) / float(sig["fps"])
    f = segment_features(sig, cuts, 0, dur)
    fp = pool([f])
    fp["clip"] = os.path.basename(a.clip)
    out = os.path.join(ENGINE, "out", "motion", "styles", f"{a.style}.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump(fp, open(out, "w", encoding="utf-8"), indent=1)
    print(f"wrote {out}: {dur:.1f} s, shot {fp['shot']}, event {fp['event']} s, {fp['ease']}, {fp['stepping']}, accents {[x['hex'] for x in fp['accents']]}")
    if a.template:
        lib = json.load(open(a.learned, encoding="utf-8"))
        tfp = lib["templates"].get(a.template)
        if tfp:
            rows, inside = compare(tfp, summarize(f))
            print(f"\nrepo style vs house {a.template}: {inside}/{len(rows)} metrics inside the Metromedia band")
            for r in rows:
                print(f"  {r['label']:24} ours {r['ours']:>8} band {r['band']}  {r['verdict']}")


def cmd_score(a):
    lib = json.load(open(a.learned, encoding="utf-8"))
    key = a.template[:3].upper()
    if key not in lib["templates"]:
        # New templates borrow the fingerprint named in templates/library.json → motion.learn_from.
        tl = json.load(open(os.path.join(ENGINE, "templates", "library.json"), encoding="utf-8"))
        t = next((x for x in tl if x["id"][:3] == key), None)
        borrowed = next((b[:3] for b in (t or {}).get("motion", {}).get("learn_from", []) if b[:3] in lib["templates"]), None)
        if not borrowed:
            sys.exit(f"{a.template}: no learned fingerprint and no motion.learn_from to borrow one")
        print(f"{key} has no Metromedia segments of its own: scoring against {borrowed} (motion.learn_from)")
        key = borrowed
    tfp = lib["templates"][key]
    sig = measure(a.render)
    cuts = cuts_of(sig["diff"], sig["changed"])
    dur = len(sig["diff"]) / float(sig["fps"])
    f = segment_features(sig, cuts, a.start or 0, a.end or dur)
    pos = lib["tones"].get(a.tone, {"position": 0.5})["position"]
    rows, inside = compare(tfp, summarize(f), pos)
    pct = round(100 * inside / max(1, len(rows)))
    print(f"{os.path.basename(a.render)} [{a.start or 0:.2f}–{a.end or dur:.2f} s] vs learned {a.template} (tone {a.tone} @{pos}): {inside}/{len(rows)} inside the band ({pct} %)")
    for r in rows:
        mark = "✅" if r["verdict"] == "ok" else ("⬆" if r["verdict"] == "above" else "⬇")
        print(f"  {mark} {r['label']:24} ours {r['ours']:>8}  band {r['band']} target {r['target']}" + (f"  → {r['fix']}" if r["fix"] else ""))
    out = os.path.join(ENGINE, "out", "motion", "scores", f"{os.path.splitext(os.path.basename(a.render))[0]}_{a.template}.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump({"render": a.render, "template": a.template, "tone": a.tone, "inside": inside, "of": len(rows), "rows": rows}, open(out, "w", encoding="utf-8"), indent=1)


ap = argparse.ArgumentParser()
sub = ap.add_subparsers(dest="cmd", required=True)
p = sub.add_parser("learn")
p.add_argument("--reels", default=os.path.join(STUDY, "reels"))
p.add_argument("--skeleton", default=os.path.join(STUDY, "templates", "TEMPLATES.md"))
p.add_argument("--out", default=os.path.join(ENGINE, "templates", "motion_learned.json"))
p = sub.add_parser("ref")
p.add_argument("clip")
p.add_argument("--style", required=True)
p.add_argument("--template")
p.add_argument("--learned", default=os.path.join(ENGINE, "templates", "motion_learned.json"))
p = sub.add_parser("score")
p.add_argument("render")
p.add_argument("--template", required=True)
p.add_argument("--start", type=float)
p.add_argument("--end", type=float)
p.add_argument("--tone", default="house", choices=["house", "tense", "rapid", "calm"])
p.add_argument("--learned", default=os.path.join(ENGINE, "templates", "motion_learned.json"))
a = ap.parse_args()
{"learn": cmd_learn, "ref": cmd_ref, "score": cmd_score}[a.cmd](a)
