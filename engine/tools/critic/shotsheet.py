"""Shot sheet for a reference reel: one labelled frame per detected shot + a table of what is said over each shot.

Usage (from the engine folder, after tools/critic/analyze.py has written <critic>/<id>.json):
  ../.venv/Scripts/python.exe -I tools/critic/shotsheet.py <critic json> <out dir> [--cols 8]

Writes <out dir>/<id>.shots.jpg (frame from the middle of every shot, numbered, with its start time) and
<out dir>/<id>.shots.md (shot table: start, length, words, brightness, saturation, zoom). These are the raw material for
a hand-written beat sheet (study/beats/*.md format) when learning a new reference style.
"""
import argparse
import json
import os

import cv2
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("critic")
ap.add_argument("out")
ap.add_argument("--cols", type=int, default=8)
a = ap.parse_args()

j = json.load(open(a.critic, encoding="utf-8"))
os.makedirs(a.out, exist_ok=True)
name, shots = j["name"], j["shots"]
cap = cv2.VideoCapture(j["video"])
fps = cap.get(cv2.CAP_PROP_FPS) or j["fps"]
W0, H0 = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
cw = 240 if W0 >= H0 else 150
ch = int(round(cw * H0 / W0))
tiles = []
for i, s in enumerate(shots):
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(((s["start"] + s["end"]) / 2) * fps))
    ok, f = cap.read()
    f = cv2.resize(f, (cw, ch)) if ok else np.zeros((ch, cw, 3), np.uint8)
    label = f"{i + 1} {s['start']:.1f}"
    cv2.rectangle(f, (0, 0), (8 + 9 * len(label), 18), (0, 0, 0), -1)
    cv2.putText(f, label, (4, 13), cv2.FONT_HERSHEY_SIMPLEX, 0.42, (0, 255, 255), 1, cv2.LINE_AA)
    tiles.append(f)
cap.release()
rows = []
for r in range(0, len(tiles), a.cols):
    row = tiles[r : r + a.cols]
    row += [np.full((ch, cw, 3), 90, np.uint8)] * (a.cols - len(row))
    rows.append(np.hstack([np.pad(t, ((2, 2), (2, 2), (0, 0)), constant_values=90) for t in row]))
cv2.imwrite(os.path.join(a.out, f"{name}.shots.jpg"), np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 82])

md = [f"# {name} — shot table ({len(shots)} shots, {j['duration']:.1f} s)", "",
      "| # | start | len | said over it | luma | sat | zoom |", "|---|---|---|---|---|---|---|"]
for i, s in enumerate(shots):
    md.append(f"| {i + 1} | {s['start']:.2f} | {s['len']:.2f} | {s.get('said', '')} | {s['luma']:.0f} | {s['sat']:.1f} | {s['zoom_rate']:.2f} |")
open(os.path.join(a.out, f"{name}.shots.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
print(f"{name}: {len(shots)} shots -> {a.out}")
