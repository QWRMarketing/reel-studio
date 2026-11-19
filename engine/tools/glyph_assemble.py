"""Code tries to become a thing: code characters fly in and assemble into a shape, hold, then glitch apart and fall.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/glyph_assemble.py <out.mp4> [--shape chip | --mask shape.png]
      [--dur 1.3] [--assemble 0.45] [--break 0.62] [--fps 25] [--seed 7]

- The shape is a mask (white = inside) scaled to the frame; `chip` draws a camera-sensor chip (die, sensor grid, pins).
- Phases (fractions of --dur): fly in with an expo-out ease until --assemble, hold with flicker, then from --break the
  glyphs slice sideways in bands (RGB split) and fall with gravity into noise.
- 1920x1080 on #060606, glyphs in terminal green with white highlights; H.264, no audio. Deterministic per --seed.
"""
import argparse
import os
import random
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--shape", default="chip")
ap.add_argument("--mask")
ap.add_argument("--dur", type=float, default=1.3)
ap.add_argument("--assemble", type=float, default=0.45)
ap.add_argument("--break", dest="brk", type=float, default=0.62)
ap.add_argument("--fps", type=int, default=25)
ap.add_argument("--seed", type=int, default=7)
a = ap.parse_args()

W, H, CELL = 1920, 1080, 22
GW, GH = W // CELL, H // CELL
rng = random.Random(a.seed)


def chip_mask():
    m = Image.new("L", (GW, GH), 0)
    d = ImageDraw.Draw(m)
    cx, cy, s = GW // 2, GH // 2, int(GH * 0.30)
    d.rectangle([cx - s, cy - s, cx + s, cy + s], fill=255)  # package
    for i in range(-s + 3, s - 1, 4):  # pins on all four sides
        d.rectangle([cx + i, cy - s - 4, cx + i + 1, cy - s - 1], fill=255)
        d.rectangle([cx + i, cy + s + 1, cx + i + 1, cy + s + 4], fill=255)
        d.rectangle([cx - s - 4, cy + i, cx - s - 1, cy + i + 1], fill=255)
        d.rectangle([cx + s + 1, cy + i, cx + s + 4, cy + i + 1], fill=255)
    die = int(s * 0.58)
    d.rectangle([cx - die, cy - die, cx + die, cy + die], fill=0)  # the sensor window reads as a hole …
    for gx in range(cx - die + 2, cx + die - 1, 3):  # … crossed by a pixel grid
        d.line([gx, cy - die + 2, gx, cy + die - 2], fill=255)
    for gy in range(cy - die + 2, cy + die - 1, 3):
        d.line([cx - die + 2, gy, cx + die - 2, gy], fill=255)
    return np.array(m) > 0


if a.mask:
    mk = np.array(Image.open(a.mask).convert("L").resize((GW, GH))) > 127
else:
    mk = chip_mask()
targets = [(x, y) for y in range(GH) for x in range(GW) if mk[y, x]]
GLYPHS = list("{}()<>=;:+-*/[]#$&|01ifn")
font = ImageFont.truetype("consola.ttf", CELL) if os.path.exists("C:/Windows/Fonts/consola.ttf") else ImageFont.load_default()
parts = []
for tx, ty in targets:
    ang = rng.uniform(0, 6.283)
    r = rng.uniform(0.6, 1.2) * W
    parts.append({
        "tx": tx * CELL, "ty": ty * CELL,
        "sx": W / 2 + np.cos(ang) * r, "sy": H / 2 + np.sin(ang) * r * 0.6,
        "delay": rng.uniform(0, 0.35), "g": rng.choice(GLYPHS), "hi": rng.random() < 0.12,
        "vx": rng.uniform(-260, 260), "band": int(ty // 6),
    })
expo = lambda x: 1 - 2 ** (-10 * min(1, max(0, x)))
N = max(2, round(a.dur * a.fps))
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(a.fps), "-i", "-",
                       "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", a.out], stdin=subprocess.PIPE)
for i in range(N):
    p = i / (N - 1)
    im = Image.new("RGB", (W, H), (6, 6, 6))
    d = ImageDraw.Draw(im)
    brk = max(0.0, (p - a.brk) / (1 - a.brk)) if p > a.brk else 0.0
    band_dx = {b: (rng.uniform(-1, 1) * 90 * brk if brk > 0 else 0) for b in range(GH // 6 + 1)}
    for q in parts:
        k = expo((p - q["delay"] * a.assemble) / (a.assemble * (1 - q["delay"])))
        x = q["sx"] + (q["tx"] - q["sx"]) * k
        y = q["sy"] + (q["ty"] - q["sy"]) * k
        if brk > 0:  # collapse: bands slide, glyphs fall with gravity
            t = brk * (a.dur * (1 - a.brk))
            x += band_dx[q["band"]] + q["vx"] * t
            y += 0.5 * 2600 * t * t
        if y > H + CELL:
            continue
        hold = a.assemble <= p <= a.brk
        g = rng.choice(GLYPHS) if (hold and rng.random() < 0.08) or brk > 0.2 else q["g"]
        col = (235, 255, 240) if q["hi"] else (70, 255, 140)
        alpha = min(1.0, k * 1.6) * (1 - 0.6 * brk)
        col = tuple(int(c * alpha + 6 * (1 - alpha)) for c in col)
        d.text((x, y), g, font=font, fill=col)
    glow = np.asarray(im.filter(ImageFilter.GaussianBlur(7))).astype(np.float32)  # phosphor glow: reads at phone size
    arr = np.clip(np.asarray(im).astype(np.float32) + 1.3 * glow, 0, 255).astype(np.uint8)
    if brk > 0:  # RGB split grows with the break
        s = int(4 + 16 * brk)
        arr[:, s:, 0] = arr[:, :-s, 0]
        arr[:, :-s, 2] = arr[:, s:, 2]
    ff.stdin.write(arr.tobytes())
ff.stdin.close()
ff.wait()
print(f"wrote {a.out}: {N} frames, {len(parts)} glyphs")
