"""Put a UI on a green-screen device (phone / laptop / monitor stock): track the screen's 4 corners per frame, warp the
UI into them, show it only through the green (hands and fingers stay on top), despill the edges.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/screen_replace.py <clip.mp4> <ui.png> <out.mp4> [--from 0] [--to <end>] [--pad 0.012]

- Screen = largest green region (HSV hue 35–85, sat > 70, val > 50), its convex hull fitted to 4 corners; the corners
  are median-smoothed over ±2 frames so the insert doesn't jitter. Frames where no screen is found reuse the last quad.
- `--pad` grows the quad (fraction of its size) so the UI covers the keyed edge instead of leaving a green rim.
- Output is the [from, to] window at the source fps, 1080p H.264 (CRF 16), no audio. Writes <out>.quads.json too.
"""
import argparse
import json
import subprocess
import sys

import cv2
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser()
ap.add_argument("clip")
ap.add_argument("ui")
ap.add_argument("out")
ap.add_argument("--from", dest="t0", type=float, default=0.0)
ap.add_argument("--to", dest="t1", type=float)
ap.add_argument("--pad", type=float, default=0.012)
a = ap.parse_args()


def green_mask(bgr):
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    m = cv2.inRange(hsv, (35, 70, 50), (85, 255, 255))
    return cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))


def order(pts):
    s, d = pts.sum(1), np.diff(pts, axis=1).ravel()
    return np.array([pts[s.argmin()], pts[d.argmin()], pts[s.argmax()], pts[d.argmax()]], np.float32)  # TL TR BR BL


def quad(mask):
    n, lab, stats, _ = cv2.connectedComponentsWithStats(mask)
    if n < 2:
        return None
    k = 1 + int(stats[1:, cv2.CC_STAT_AREA].argmax())
    if stats[k, cv2.CC_STAT_AREA] < 0.002 * mask.size:
        return None
    cs, _ = cv2.findContours((lab == k).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    hull = cv2.convexHull(max(cs, key=cv2.contourArea))
    peri = cv2.arcLength(hull, True)
    for eps in np.linspace(0.01, 0.12, 23):
        ap_ = cv2.approxPolyDP(hull, eps * peri, True)
        if len(ap_) == 4:
            return order(ap_.reshape(4, 2).astype(np.float32))
    return order(cv2.boxPoints(cv2.minAreaRect(hull)).astype(np.float32))  # rounded / occluded: fall back to a box


def grow(q, pad):
    c = q.mean(0)
    return c + (q - c) * (1 + pad)


cap = cv2.VideoCapture(a.clip)
fps = cap.get(cv2.CAP_PROP_FPS) or 25.0
W, H = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
f0 = int(round(a.t0 * fps))
f1 = int(round(a.t1 * fps)) if a.t1 is not None else int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
cap.set(cv2.CAP_PROP_POS_FRAMES, f0)
frames, quads = [], []
for _ in range(f0, f1):
    ok, fr = cap.read()
    if not ok:
        break
    frames.append(fr)
    quads.append(quad(green_mask(fr)))
if not frames:
    sys.exit("no frames in that window")
last = next((q for q in quads if q is not None), None)
if last is None:
    sys.exit("no green screen found")
for i, q in enumerate(quads):  # hold the last good quad through misses
    quads[i] = last = q if q is not None else last
Q = np.stack(quads)
Qs = np.stack([np.median(Q[max(0, i - 2): i + 3], axis=0) for i in range(len(Q))])

ui = cv2.imread(a.ui)
uh, uw = ui.shape[:2]
src = np.float32([[0, 0], [uw, 0], [uw, uh], [0, uh]])
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", f"{fps}", "-i", "-",
                       "-c:v", "libx264", "-crf", "16", "-preset", "fast", "-pix_fmt", "yuv420p", a.out], stdin=subprocess.PIPE)
for fr, q in zip(frames, Qs):
    M = cv2.getPerspectiveTransform(src, grow(q, a.pad).astype(np.float32))
    warped = cv2.warpPerspective(ui, M, (W, H), flags=cv2.INTER_LINEAR)
    m = green_mask(fr).astype(np.float32) / 255
    m = cv2.GaussianBlur(m, (5, 5), 0)[..., None]  # soft key edge
    fg = fr.astype(np.float32)
    b, g, r = fg[..., 0], fg[..., 1], fg[..., 2]
    fg[..., 1] = np.minimum(g, np.maximum(b, r))  # despill: green never exceeds the other two channels
    out = fg * (1 - m) + warped.astype(np.float32) * m
    ff.stdin.write(np.clip(out, 0, 255).astype(np.uint8).tobytes())
ff.stdin.close()
ff.wait()
json.dump({"fps": fps, "from": a.t0, "quads": Qs.round(1).tolist()}, open(a.out + ".quads.json", "w"))
print(f"wrote {a.out}: {len(frames)} frames, screen found in {sum(q is not None for q in quads)}/{len(frames)}")
