"""Rank stock candidates by what is actually in the picture (CLIP), not by their titles.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/stock-rank.py <candidates.json | folder> "<what the beat needs>" ["<alt phrasing>" …] [--top 8]

- candidates.json (from `node tools/stock.mjs <slug> search …`): scores each candidate's thumbnail, rewrites the file
  sorted best-first with a `clip` score, and saves a labelled contact sheet next to it (candidates_ranked.jpg).
  `node tools/stock.mjs <slug> get 0 <name>` then downloads the best one.
- a folder of clips/images (e.g. Artlist downloads for one need): samples 3 frames per video, scores the best frame,
  prints the ranking and writes ranked.json + ranked.jpg in that folder.
Several phrasings help: the score is the max over them. Typical CLIP ViT-B/32 cosine: < 0.20 off-topic, 0.24+ on it.
"""
import json
import os
import subprocess
import sys
import tempfile
import urllib.request

import numpy as np
from PIL import Image, ImageDraw

VIDEO = (".mp4", ".mov", ".webm", ".m4v", ".mkv", ".ogv")
IMAGE = (".jpg", ".jpeg", ".png", ".webp")


def frames_of(path, tmp):
    if path.lower().endswith(IMAGE):
        return [Image.open(path).convert("RGB")]
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True).stdout or 0)
    out = []
    for k, frac in enumerate((0.2, 0.5, 0.8)):
        f = os.path.join(tmp, f"f{k}.jpg")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{dur * frac:.2f}", "-i", path, "-frames:v", "1", "-vf", "scale=448:-2", f])
        if os.path.exists(f):
            out.append(Image.open(f).convert("RGB"))
    return out


def fetch(url, tmp, i):
    f = os.path.join(tmp, f"t{i}.img")
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 docu-reel"})
    with urllib.request.urlopen(req, timeout=30) as r, open(f, "wb") as o:
        o.write(r.read())
    return Image.open(f).convert("RGB")


def sheet(items, path):
    tiles = []
    for it in items:
        im = it["_img"].copy()
        im.thumbnail((360, 203))
        canvas = Image.new("RGB", (360, 230), "black")
        canvas.paste(im, ((360 - im.width) // 2, 0))
        ImageDraw.Draw(canvas).text((6, 207), f"{it['_rank']}  {it['clip']:.3f}  {it.get('src', '')} {str(it.get('title', it.get('file', '')))[:28]}", fill="yellow")
        tiles.append(canvas)
    cols = 4
    rows = (len(tiles) + cols - 1) // cols
    out = Image.new("RGB", (360 * cols, 230 * rows), "black")
    for i, t in enumerate(tiles):
        out.paste(t, ((i % cols) * 360, (i // cols) * 230))
    out.save(path, quality=88)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    args = [a for a in sys.argv[1:]]
    top = 8
    if "--top" in args:
        top = int(args[args.index("--top") + 1])
        del args[args.index("--top") : args.index("--top") + 2]
    target, texts = args[0], args[1:]
    if not texts:
        sys.exit("give at least one description of what the beat needs")
    import torch
    from transformers import CLIPModel, CLIPProcessor

    dev = "cuda" if torch.cuda.is_available() else "cpu"
    model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32").to(dev).eval()
    proc = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
    with torch.no_grad():
        te = model.get_text_features(**proc(text=texts, return_tensors="pt", padding=True).to(dev))
        te = te / te.norm(dim=-1, keepdim=True)

    def score(images):
        with torch.no_grad():
            ie = model.get_image_features(pixel_values=proc(images=images, return_tensors="pt")["pixel_values"].to(dev))
            ie = ie / ie.norm(dim=-1, keepdim=True)
            return (ie @ te.T).max().item(), int((ie @ te.T).max(dim=1).values.argmax().item())

    tmp = tempfile.mkdtemp()
    if os.path.isdir(target):
        files = sorted(os.path.join(target, f) for f in os.listdir(target) if f.lower().endswith(VIDEO + IMAGE) and not f.startswith("ranked"))
        items = []
        for f in files:
            fr = frames_of(f, tmp)
            if not fr:
                continue
            s, k = score(fr)
            items.append({"file": os.path.basename(f), "clip": round(s, 4), "_img": fr[k]})
        out_json, out_jpg = os.path.join(target, "ranked.json"), os.path.join(target, "ranked.jpg")
    else:
        items = json.load(open(target, encoding="utf-8"))
        for i, c in enumerate(items):
            try:
                img = fetch(c["thumb"], tmp, i) if c.get("thumb") else None
            except Exception:
                img = None
            if img is None:
                c["clip"] = -1.0
                continue
            c["clip"] = round(score([img])[0], 4)
            c["_img"] = img
        out_json, out_jpg = target, os.path.join(os.path.dirname(target), "candidates_ranked.jpg")
    items.sort(key=lambda c: -c.get("clip", -1))
    for r, c in enumerate(items):
        c["_rank"] = r
    sheet([c for c in items if "_img" in c][:top], out_jpg)
    for c in items[:top]:
        print(f"{c['_rank']:>2}  {c.get('clip', -1):.3f}  [{c.get('src', 'file')}] {str(c.get('title', c.get('file')))[:70]}")
    json.dump([{k: v for k, v in c.items() if not k.startswith("_")} for c in items], open(out_json, "w", encoding="utf-8"), indent=1)
    print(f"ranked → {out_json}; sheet → {out_jpg}")


if __name__ == "__main__":
    main()
