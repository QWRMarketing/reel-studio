"""Per-shot look check on an export: exposure, contrast, saturation, cut-to-cut jumps, subtitle legibility.

  python -I look_check.py <reel_dir> <export.mp4> [--write-dims]

Reads 06-cut/cutplan.json for shot boundaries, 07-captions/captions.kino.json for where subtitles show.
Writes 08-post/look-report.md, and with --write-dims sets a suggested `dim` on footage shots in shotlist.json whose
subtitle zone is too bright (rebuild the cut afterwards).

Bands (style-bible §3 finish, measured):
  footage   luma p50 30–95 (edo low-key: case files 36–64, investigations brighter), p90 ≤ 235 (not blown), sat ≤ ~0.75
  pages     receipts/UI may be bright (p50 up to 230) — that is the look; the Lift-out page falls back to ~0.26
  slates    black (p50 < 8)
  cuts      brightness jump |Δp50| ≤ 45 between neighbouring footage shots (edo median 23, p90 30); bigger = a flash
  subtitles the 42 % × 16 % mid-frame zone should read p75 ≤ 170 under white type, else dim the shot (0.3–0.5) or
            move the phrase
"""
import json
import os
import sys

import cv2
import numpy as np

FPS = 30


def frame_at(cap, t):
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
    ok, f = cap.read()
    return f if ok else None


def stats(f):
    small = cv2.resize(f, (360, 270))
    yuv = cv2.cvtColor(small, cv2.COLOR_BGR2YUV)
    y = yuv[:, :, 0].astype(np.float32)
    hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)
    zone = y[int(270 * 0.42):int(270 * 0.58), int(360 * 0.29):int(360 * 0.71)]
    return {"p10": float(np.percentile(y, 10)), "p50": float(np.percentile(y, 50)), "p90": float(np.percentile(y, 90)),
            "sat": float(hsv[:, :, 1].mean() / 255), "zone75": float(np.percentile(zone, 75))}


def main(a):
    if len(a) < 3:
        print(__doc__)
        return 1
    reel, video = a[1], a[2]
    cut = json.load(open(os.path.join(reel, "06-cut", "cutplan.json"), encoding="utf-8"))
    capj = os.path.join(reel, "07-captions", "captions.kino.json")
    segs = json.load(open(capj, encoding="utf-8"))["segments"] if os.path.exists(capj) else []

    def sub_on(t):
        f = t * FPS
        return any(s["from"] <= f < s["from"] + s["durationInFrames"] and s.get("style", {}).get("display") != "none"
                   and s.get("style", {}).get("top", "50%") == "50%" for s in segs)

    cap = cv2.VideoCapture(video)
    rows, prev = [], None
    for c in cut:
        mid = c["start"] + c["dur"] * (0.7 if c.get("look") == "liftout" else 0.5)
        f = frame_at(cap, mid)
        if f is None:
            continue
        s = stats(f)
        kind = "slate" if c["kind"] == "slate" else ("page" if c["kind"] in ("receipt", "ui") else "footage")
        flags = []
        if kind == "footage":
            if not 30 <= s["p50"] <= 95:
                flags.append("too dark" if s["p50"] < 30 else "too bright for the low-key look")
            if s["p90"] > 235:
                flags.append("highlights blown")
            if s["sat"] > 0.75:
                flags.append("oversaturated")
            if prev and prev[0] == "footage" and abs(s["p50"] - prev[1]) > 45:
                flags.append(f"brightness jump {s['p50'] - prev[1]:+.0f} from the last shot")
        elif kind == "slate" and s["p50"] > 8:
            flags.append("slate not black")
        need_dim = kind == "footage" and sub_on(mid) and s["zone75"] > 170
        if need_dim:
            flags.append(f"subtitle zone bright (p75 {s['zone75']:.0f}) → dim ~{min(0.5, (s['zone75'] - 150) / 200 + 0.2):.2f}")
        rows.append({**c, **{k: round(v, 2) for k, v in s.items()}, "class": kind, "flags": flags,
                     "dim": round(min(0.5, (s["zone75"] - 150) / 200 + 0.2), 2) if need_dim else None})
        prev = (kind, s["p50"])
    cap.release()

    foot = [r for r in rows if r["class"] == "footage"]
    p50s = [r["p50"] for r in foot]
    jumps = [abs(foot[i]["p50"] - foot[i - 1]["p50"]) for i in range(1, len(foot))]
    md = [f"# Look check · {os.path.basename(video)}", "",
          f"Footage shots: {len(foot)} · luma p50 median {np.median(p50s) if p50s else 0:.0f} (edo low-key 36–64; investigations up to ~95)"
          f" · cut jump median {np.median(jumps) if jumps else 0:.0f} (edo 23)", "",
          "| shot | at | class | p10 | p50 | p90 | sat | flags |", "|---|---|---|---|---|---|---|---|"]
    md += [f"| {r['shot']} | {r['start']:.1f}s | {r['class']} | {r['p10']:.0f} | {r['p50']:.0f} | {r['p90']:.0f} | {r['sat']:.2f} | "
           f"{'; '.join(r['flags']) or 'ok'} |" for r in rows]
    nflag = sum(1 for r in rows if r["flags"])
    md += ["", f"{nflag} of {len(rows)} shots flagged."]
    os.makedirs(os.path.join(reel, "08-post"), exist_ok=True)
    open(os.path.join(reel, "08-post", "look-report.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
    print("\n".join(md))

    if "--write-dims" in a:
        sp = os.path.join(reel, "04-visuals", "shotlist.json")
        shots = json.load(open(sp, encoding="utf-8"))
        want = {r["shot"]: r["dim"] for r in rows if r["dim"]}
        n = 0
        for s in shots:
            if s["shot"] in want and not s.get("dim"):
                s["dim"] = want[s["shot"]]
                n += 1
        json.dump(shots, open(sp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        print(f"set dim on {n} shots in shotlist.json; rebuild the cut (build_kino.mjs)")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
