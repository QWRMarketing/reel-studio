"""Animation events inside a reference clip: when things move, for how long, with what easing, and at what step rate.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/critic/events.py <clip.mp4> [<clip2.mp4> …] [--out out/critic/events]

Per frame: mean absolute luma difference to the previous frame at 320 px wide (the motion signal). Cuts are frames whose
difference is a spike far above both neighbours (> 6× the local median, > 18 levels) that changes > 45 % of the picture. Between cuts, an *event* is a
run of frames above max(1.2 levels, 3 × the shot's median), merged across gaps ≤ 2 frames. For each event:
  dur       visible frames and seconds (an ease-out tail moving < ~2 px is invisible: to rebuild a measured
            move, give an expo/ease-out ~1.5x the visible frames)
  front     share of the event's motion in its first third (≈0.33 linear, ≥ 0.5 ease-out/expo, ≤ 0.25 ease-in)
  dup       share of zero-difference frames inside it → stepped animation ("on twos" at 25 fps ≈ 0.5 → ~12 fps)
Also per shot: length, hold time (frames below the threshold), mean luma. Writes <out>/<clip>.json and prints a table.
"""
import argparse
import json
import os
import sys

import cv2
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser()
ap.add_argument("clips", nargs="+")
ap.add_argument("--out", default=os.path.join("out", "critic", "events"))
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)


def signal(path):
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 25.0
    prev, diffs, lumas, changed = None, [], [], []
    while True:
        ok, f = cap.read()
        if not ok:
            break
        h, w = f.shape[:2]
        g = cv2.cvtColor(cv2.resize(f, (320, max(1, int(320 * h / w)))), cv2.COLOR_BGR2GRAY).astype(np.float32)
        lumas.append(float(g.mean()))
        ad = None if prev is None else np.abs(g - prev)
        diffs.append(0.0 if ad is None else float(ad.mean()))
        changed.append(0.0 if ad is None else float((ad > 25).mean()))  # share of the picture that changed
        prev = g
    return fps, np.array(diffs), np.array(lumas), np.array(changed)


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


rows = []
for path in a.clips:
    name = os.path.splitext(os.path.basename(path))[0]
    fps, d, lum, ch = signal(path)
    n = len(d)
    med = np.array([np.median(d[max(0, i - 6): i + 7]) for i in range(n)])
    # A cut changes most of the picture; a fast move (expo-out's first frame) changes only what moved.
    cuts = [i for i in range(1, n) if ch[i] > 0.45 and d[i] > 18 and d[i] > 6 * max(med[i], 0.5) and d[i] >= d[max(0, i - 1)] and d[i] >= d[min(n - 1, i + 1)]]
    bounds = [0] + cuts + [n]
    shots = []
    for s, e in zip(bounds[:-1], bounds[1:]):
        seg = d[s + 1: e]  # the cut frame itself is not motion
        if len(seg) < 2:
            continue
        thr = max(1.2, 3 * float(np.median(seg)))
        evs = []
        for a0, a1 in runs(seg > thr):
            m = seg[a0: a1 + 1]
            k = len(m)
            third = max(1, k // 3)
            evs.append({
                "t": round((s + 1 + a0) / fps, 2),
                "frames": k,
                "dur": round(k / fps, 2),
                "front": round(float(m[:third].sum() / max(m.sum(), 1e-6)), 2) if k >= 3 else None,
                "dup": round(float((m < 0.05).mean()), 2),
                "peak": round(float(m.max()), 1),
            })
        evs = [e_ for e_ in evs if e_["frames"] >= 2]
        moving = sum(e_["frames"] for e_ in evs)
        shots.append({"t": round(s / fps, 2), "len": round((e - s) / fps, 2), "hold": round((e - s - moving) / fps, 2),
                      "luma": round(float(lum[s:e].mean()), 1), "events": evs})
    # Stepped motion over the whole clip: zero-difference frames among frames that are part of any motion.
    moving_idx = [i for i in range(1, n) if d[i] > 0.05 or (0 < i < n - 1 and d[i - 1] > 1.2 and d[i + 1] > 1.2)]
    dup_share = float(np.mean([d[i] < 0.05 for i in moving_idx])) if moving_idx else 0.0
    res = {"clip": name, "fps": round(fps, 3), "frames": n, "cuts": [round(c / fps, 2) for c in cuts], "shots": shots, "dup_share": round(dup_share, 2)}
    json.dump(res, open(os.path.join(a.out, f"{name}.json"), "w"), indent=1)
    evs = [e_ for s_ in shots for e_ in s_["events"]]
    fr = [e_["front"] for e_ in evs if e_["front"] is not None]
    lens = [s_["len"] for s_ in shots]
    rows.append((name, fps, len(cuts), np.median(lens) if lens else 0, len(evs), np.median([e_["frames"] for e_ in evs]) if evs else 0, np.median(fr) if fr else 0, dup_share))

print(f"{'clip':8} {'fps':>5} {'cuts':>5} {'med shot s':>10} {'events':>6} {'med ev frames':>13} {'front':>6} {'dup':>5}")
for r in rows:
    print(f"{r[0]:8} {r[1]:5.1f} {r[2]:5d} {r[3]:10.2f} {r[4]:6d} {r[5]:13.1f} {r[6]:6.2f} {r[7]:5.2f}")
