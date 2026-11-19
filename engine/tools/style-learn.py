"""Learn a style pack from reference work: a reel (or a folder of frames / screenshots) → palette + grade → a pack skeleton.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/style-learn.py <video.mp4 | frames-folder> --id <pack-id> [--frames 60]

What it measures, per sampled frame:
- canvas: large flat regions (a 16 px block whose pixels barely vary) → the designed backgrounds (XR: #0056b6 cobalt);
- accents: saturated pixels outside the canvas, k-means'd across frames → emphasis words, map fills, highlights;
- inks: near-white / near-black text pixels on the canvas;
- grade: mean luma, chroma, contrast of the non-canvas (footage) frames, for the pack's `finish` numbers.
Writes out/style/<id>/pack.json (paste into src/style/packs.ts and fill the type block), swatches.jpg (the palette
with where each colour was found) and frames.jpg (the sampled frames). Type is not detected: name the faces from the
user's font files (Adobe "User Owned Fonts", the project's fonts/) or identify them by eye from frames.jpg.
"""
import argparse
import glob
import json
import os
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("--id", required=True)
ap.add_argument("--frames", type=int, default=60)
a = ap.parse_args()

out = os.path.join("out", "style", a.id)
os.makedirs(out, exist_ok=True)

# ---- frames ----
if os.path.isdir(a.src):
    paths = sorted(sum((glob.glob(os.path.join(a.src, e)) for e in ("*.png", "*.jpg", "*.jpeg", "*.webp")), []))
    step = max(1, len(paths) // a.frames)
    frames = [Image.open(p).convert("RGB") for p in paths[::step][: a.frames]]
else:
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.src], capture_output=True, text=True).stdout.strip() or 0)
    tmp = tempfile.mkdtemp()
    fps = a.frames / max(1.0, dur)
    subprocess.run(["ffmpeg", "-v", "error", "-i", a.src, "-vf", f"fps={fps:.4f},scale=480:-2", os.path.join(tmp, "f_%03d.png")], check=True)
    frames = [Image.open(p).convert("RGB") for p in sorted(glob.glob(os.path.join(tmp, "*.png")))]
if not frames:
    sys.exit("no frames")
frames = [f.resize((480, int(480 * f.height / f.width))) for f in frames]
# Letterbox / pillarbox (Instagram downloads put 16:9 inside 9:16): crop rows and columns that stay black in ≥ 90 % of frames.
stack = np.stack([np.asarray(f).max(2) for f in frames])
dark_rows = ((stack < 18).mean(2) > 0.98).mean(0) > 0.9
dark_cols = ((stack < 18).mean(1) > 0.98).mean(0) > 0.9
rows, cols_ = np.where(~dark_rows)[0], np.where(~dark_cols)[0]
if len(rows) and len(cols_) and (len(rows) < len(dark_rows) * 0.97 or len(cols_) < len(dark_cols) * 0.97):
    box = (int(cols_[0]), int(rows[0]), int(cols_[-1]) + 1, int(rows[-1]) + 1)
    frames = [f.crop(box) for f in frames]
    print(f"cropped letterbox to {box}")

hexc = lambda c: "#%02x%02x%02x" % tuple(int(round(v)) for v in c)


def kmeans(px, k, iters=15, seed=0):
    if len(px) < k:
        return px, np.ones(len(px))
    rng = np.random.default_rng(seed)
    c = px[rng.choice(len(px), k, replace=False)].astype(np.float32)
    for _ in range(iters):
        lab = ((px[:, None] - c[None]) ** 2).sum(2).argmin(1)
        c = np.array([px[lab == j].mean(0) if (lab == j).any() else c[j] for j in range(k)])
    return c, np.bincount(lab, minlength=k)


canvas_px, accent_px, ink_px, footage = [], [], [], []
per_frame = []
for f in frames:
    x = np.asarray(f).astype(np.float32)
    h, w, _ = x.shape
    B = 16
    hb, wb = h // B, w // B
    blocks = x[: hb * B, : wb * B].reshape(hb, B, wb, B, 3).swapaxes(1, 2).reshape(hb, wb, B * B, 3)
    flat = blocks.std(2).mean(2) < 4.0  # flat colour blocks
    flat_share = flat.mean()
    means = blocks.mean(2)
    if flat_share > 0.25:
        canvas_px.append(means[flat])
    else:
        footage.append(x)
    mx, mn = x.max(2), x.min(2)
    sat = (mx - mn) / np.maximum(mx, 1)
    # Canvas mask at pixel level (expand the flat blocks) so accents are what sits on top of it.
    cmask = np.repeat(np.repeat(flat, B, 0), B, 1)
    cmask = np.pad(cmask, ((0, h - cmask.shape[0]), (0, w - cmask.shape[1])))
    acc = (sat > 0.55) & (mx > 110) & ~cmask
    accent_px.append(x[acc])
    ink = ((mn > 225) | (mx < 25)) & ~cmask
    ink_px.append(x[ink])
    per_frame.append(flat_share)

pack = {"id": a.id}
found = []
if canvas_px:
    cp = np.concatenate(canvas_px)
    c, n = kmeans(cp, 4)
    order = np.argsort(-n)
    canv = [(hexc(c[i]), float(n[i] / n.sum())) for i in order if n[i] / n.sum() > 0.05]
    pack["canvas"] = canv[0][0]
    pack["canvasAlt"] = [h for h, _ in canv[1:]]
    found += [("canvas", h, s) for h, s in canv]
ap_ = np.concatenate([p for p in accent_px if len(p)]) if any(len(p) for p in accent_px) else np.zeros((0, 3))
if len(ap_) > 50:
    ap_ = ap_[np.random.default_rng(1).choice(len(ap_), min(len(ap_), 60000), replace=False)]
    c, n = kmeans(ap_, 8, seed=2)
    order = np.argsort(-n)
    acc = []
    for i in order:
        if n[i] / n.sum() < 0.03:
            continue
        hx = hexc(c[i])
        rgb = lambda h: np.array([int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16)])
        # merge near-duplicates, and drop the canvas itself (anti-aliased edges around text)
        if any(np.abs(c[i] - rgb(h)).sum() < 40 for h, _ in acc) or ("canvas" in pack and np.abs(c[i] - rgb(pack["canvas"])).sum() < 60):
            continue
        acc.append((hx, float(n[i] / n.sum())))
    pack["emphasis"] = [h for h, _ in acc[:6]]
    found += [("accent", h, s) for h, s in acc[:6]]
ip = np.concatenate([p for p in ink_px if len(p)]) if any(len(p) for p in ink_px) else np.zeros((0, 3))
if len(ip):
    light = (ip.min(1) > 225).mean()
    pack["ink"] = "#ffffff" if light > 0.5 else "#111111"
if footage:
    y = np.concatenate([(0.299 * f[..., 0] + 0.587 * f[..., 1] + 0.114 * f[..., 2]).ravel() for f in footage])
    chroma = np.concatenate([(f.max(2) - f.min(2)).ravel() for f in footage])
    pack["grade"] = {"luma_mean": round(float(y.mean()), 1), "luma_p05": round(float(np.percentile(y, 5)), 1), "luma_p95": round(float(np.percentile(y, 95)), 1), "chroma_mean": round(float(chroma.mean()), 1)}
pack["designed_share"] = round(float(np.mean([s > 0.25 for s in per_frame])), 2)  # share of frames that are designed canvas
pack["type"] = {"display": "TODO (name from the font files)", "label": "TODO", "number": "TODO"}
json.dump(pack, open(os.path.join(out, "pack.json"), "w"), indent=1)

# ---- swatches + frames sheets ----
try:
    font = ImageFont.truetype("arial.ttf", 22)
except OSError:
    font = ImageFont.load_default()
sw = Image.new("RGB", (220 * max(1, len(found)), 260), "#202020")
d = ImageDraw.Draw(sw)
for i, (kind, hx, share) in enumerate(found):
    d.rectangle([i * 220 + 10, 10, i * 220 + 210, 190], fill=hx)
    d.text((i * 220 + 12, 198), f"{kind} {hx}", fill="#eeeeee", font=font)
    d.text((i * 220 + 12, 226), f"{share * 100:.0f}% of its kind", fill="#aaaaaa", font=font)
sw.save(os.path.join(out, "swatches.jpg"), quality=90)
cols = 8
tw, th = 240, int(240 * frames[0].height / frames[0].width)
sheet = Image.new("RGB", (cols * tw, ((len(frames) + cols - 1) // cols) * th), "#000")
for i, f in enumerate(frames):
    sheet.paste(f.resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
sheet.save(os.path.join(out, "frames.jpg"), quality=85)
print(json.dumps(pack, indent=1))
print(f"wrote {out}/pack.json, swatches.jpg, frames.jpg")
