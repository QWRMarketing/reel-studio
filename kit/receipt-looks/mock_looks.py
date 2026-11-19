"""Still mock-ups of candidate receipt looks, built from one headline.py capture (PNG + JSON with phrase boxes,
text lines and source). Each output is one 1440x1080 frame: the moment the key phrase is fully revealed.

  python -I mock_looks.py <capture.png> <out_dir>

Looks (our own, replacing edo's "screenshot + push + vignette + black box"):
  A  REDACTED     the page stays, every other line is blacked out like a declassified file; only the phrase survives
  B  LIFT-OUT     the page falls back into a dark blur; the sentence is re-set big in our type, phrase highlighted
  C  ON THE DESK  the page is a printed sheet on a dark desk, tilted, real shadow; a marker stroke on the phrase
  D  SCANNER      monochrome page, OCR boxes on every line, a scan bar, the phrase locked in a bracket
"""
import json
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

F = "C:/Windows/Fonts/"
W, H = 1440, 1080


def font(name, size):
    return ImageFont.truetype(F + name, size)


def chip(img, src, y=None, dark=True):
    """Source chip: outlet + date, bottom-left. Every look carries it, so the proof is always attributed."""
    d = ImageDraw.Draw(img)
    site = src.get("site", "")
    date = (src.get("published") or "")[:10]
    text = f"{site}  ·  {date}" if date else site
    f = font("seguisb.ttf" if os.path.exists(F + "seguisb.ttf") else "arialbd.ttf", 26)
    tw = d.textlength(text, font=f)
    x0, y0 = 64, y or H - 110
    d.rounded_rectangle([x0, y0, x0 + tw + 44, y0 + 50], radius=6, fill=(14, 14, 14) if dark else (245, 245, 245))
    d.text((x0 + 22, y0 + 9), text, font=f, fill=(240, 240, 240) if dark else (20, 20, 20))
    return img


def sentence_of(lines, boxes):
    """Rough sentence bounds: the lines that share the phrase's paragraph block (for the lift-out text)."""
    return None


def look_redacted(page, meta):
    img = page.convert("RGB").copy()
    d = ImageDraw.Draw(img)
    keep = [(b["x"] - 4, b["y"] - 3, b["x"] + b["w"] + 4, b["y"] + b["h"] + 3) for b in meta["boxes"]]
    for ln in meta["lines"]:
        x0, y0, x1, y1 = ln["x"], ln["y"] + 2, ln["x"] + ln["w"], ln["y"] + ln["h"] - 2
        if ln.get("size", 16) > 40:  # leave the headline readable
            continue
        # redact the line, but cut holes where the phrase is
        segs = [(x0, x1)]
        for kx0, ky0, kx1, ky1 in keep:
            if ky0 < y1 and ky1 > y0:
                segs = [s for seg in segs for s in ((seg[0], min(seg[1], kx0)), (max(seg[0], kx1), seg[1])) if s[1] - s[0] > 2]
        for sx0, sx1 in segs:
            d.rectangle([sx0, y0, sx1, y1], fill=(12, 12, 12))
    # paper grain + slight warm tone so it reads as a document, not a website
    arr = np.asarray(img).astype(np.float32)
    arr = arr * np.array([1.0, 0.985, 0.95]) + np.random.default_rng(3).normal(0, 6, arr.shape)
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img)
    for kx0, ky0, kx1, ky1 in keep:  # thin red underline on the surviving words
        d.rectangle([kx0, ky1 - 1, kx1, ky1 + 2], fill=(214, 40, 40))
    return chip(img, meta["source"])


def look_liftout(page, meta, sentence):
    bg = page.convert("RGB").filter(ImageFilter.GaussianBlur(14))
    bg = Image.fromarray((np.asarray(bg).astype(np.float32) * 0.22).astype(np.uint8))
    d = ImageDraw.Draw(bg)
    phrase = meta["boxes"][0]["phrase"] if meta["boxes"] else ""
    f = font("georgia.ttf", 64)
    fi = font("georgiai.ttf", 64)
    # wrap the sentence to ~70 % width
    words, lines, cur = sentence.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) > W * 0.7 and cur:
            lines.append(cur)
            cur = w
        else:
            cur = t
    lines.append(cur)
    y = H / 2 - len(lines) * 84 / 2 - 30
    lo = sentence.lower().find(phrase.lower())
    pos = 0
    for ln in lines:
        x = (W - d.textlength(ln, font=f)) / 2
        for w in ln.split(" "):
            in_phrase = lo >= 0 and lo <= pos < lo + len(phrase)
            ww = d.textlength(w + " ", font=f)
            if in_phrase:
                d.rectangle([x - 6, y + 6, x + d.textlength(w, font=f) + 8, y + 78], fill=(255, 214, 0))
                d.text((x, y), w, font=fi, fill=(10, 10, 10))
            else:
                d.text((x, y), w, font=f, fill=(242, 242, 242))
            x += ww
            pos += len(w) + 1
        y += 84
    return chip(bg, meta["source"], y=int(y + 40))


def look_desk(page, meta):
    desk = np.zeros((H, W, 3), np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    desk[:] = (28, 26, 24)
    desk *= (1.0 - 0.55 * (((xx - W * 0.5) / W) ** 2 + ((yy - H * 0.45) / H) ** 2))[..., None] * 1.4
    desk += np.random.default_rng(5).normal(0, 4, desk.shape)
    # crop the page around the phrase, as a printed sheet
    b = meta["boxes"][0] if meta["boxes"] else {"x": 720, "y": 540, "w": 10, "h": 10}
    cx, cy = b["x"] + b["w"] / 2, b["y"] + b["h"] / 2
    sheet = np.asarray(page.convert("RGB")).astype(np.float32)
    x0, y0 = int(max(0, cx - 520)), int(max(0, cy - 300))
    sheet = sheet[y0:y0 + 600, x0:x0 + 1040].copy()
    sheet = sheet * np.array([1.0, 0.98, 0.93])  # paper white, not screen white
    # marker stroke under the phrase (multiply): a slightly wobbly yellow band
    hl = np.ones_like(sheet)
    for bb in meta["boxes"]:
        bx, by = bb["x"] - x0, bb["y"] - y0
        for i in range(int(bb["w"]) + 12):
            wob = 3 * np.sin(i / 37.0)
            y_a, y_b = int(by + 3 + wob), int(by + bb["h"] + 2 + wob)
            xi = int(bx - 6 + i)
            if 0 <= xi < hl.shape[1]:
                hl[max(0, y_a):max(0, y_b), xi] = (1.0, 0.86, 0.18)
    sheet *= hl
    sh, sw = sheet.shape[:2]
    # rotate -2.5 deg and drop on the desk with a soft shadow
    M = cv2.getRotationMatrix2D((sw / 2, sh / 2), -2.5, 1.12)
    cos, sin = abs(M[0, 0]), abs(M[0, 1])
    nw, nh = int(sh * sin + sw * cos), int(sh * cos + sw * sin)
    M[0, 2] += nw / 2 - sw / 2
    M[1, 2] += nh / 2 - sh / 2
    rot = cv2.warpAffine(sheet, M, (nw, nh), borderValue=(0, 0, 0))
    mask = cv2.warpAffine(np.ones((sh, sw), np.float32), M, (nw, nh))
    ox, oy = (W - nw) // 2, (H - nh) // 2 - 20
    shadow = cv2.GaussianBlur(mask, (0, 0), 22)
    sx, sy = ox + 18, oy + 26
    region = desk[max(0, sy):sy + nh, max(0, sx):sx + nw]
    region *= (1 - 0.7 * shadow[:region.shape[0], :region.shape[1]])[..., None]
    reg = desk[oy:oy + nh, ox:ox + nw]
    m = mask[:reg.shape[0], :reg.shape[1]][..., None]
    reg[:] = reg * (1 - m) + rot[:reg.shape[0], :reg.shape[1]] * m
    img = Image.fromarray(np.clip(desk, 0, 255).astype(np.uint8))
    return chip(img, meta["source"])


def look_scanner(page, meta):
    g = cv2.cvtColor(np.asarray(page.convert("RGB")), cv2.COLOR_RGB2GRAY).astype(np.float32)
    g = 255 - g  # light text on dark
    g = g * 0.55
    rgb = np.stack([g * 0.75, g * 0.95, g * 0.9], -1)
    img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img, "RGBA")
    for ln in meta["lines"]:
        d.rectangle([ln["x"] - 3, ln["y"] - 2, ln["x"] + ln["w"] + 3, ln["y"] + ln["h"] + 2], outline=(90, 200, 170, 90), width=1)
    yb = (meta["boxes"][0]["y"] + 40) if meta["boxes"] else H // 2
    d.rectangle([0, yb, W, yb + 3], fill=(120, 255, 210, 160))
    d.rectangle([0, yb - 60, W, yb], fill=(120, 255, 210, 18))
    for b in meta["boxes"]:
        x0, y0, x1, y1 = b["x"] - 10, b["y"] - 8, b["x"] + b["w"] + 10, b["y"] + b["h"] + 8
        d.rectangle([x0, y0, x1, y1], fill=(120, 255, 210, 40))
        L = 16
        for (px, py, dx, dy) in ((x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)):
            d.line([px, py, px + dx * L, py], fill=(140, 255, 220, 255), width=3)
            d.line([px, py, px, py + dy * L], fill=(140, 255, 220, 255), width=3)
    f = font("consolab.ttf", 22)
    if meta["boxes"]:
        b = meta["boxes"][0]
        d.text((b["x"] - 10, b["y"] - 38), "MATCH 1/1", font=f, fill=(140, 255, 220, 255))
    return chip(img, meta["source"])


def main(a):
    page = Image.open(a[1])
    meta = json.load(open(a[1] + ".json", encoding="utf-8"))
    out = a[2]
    os.makedirs(out, exist_ok=True)
    sentence = a[3] if len(a) > 3 else (meta["boxes"][0]["phrase"] if meta["boxes"] else "")
    looks = {"A_redacted": look_redacted(page, meta), "B_liftout": look_liftout(page, meta, sentence),
             "C_desk": look_desk(page, meta), "D_scanner": look_scanner(page, meta)}
    for k, im in looks.items():
        im.save(os.path.join(out, f"{k}.jpg"), quality=90)
    # one comparison board
    thumbs = [im.resize((720, 540)) for im in looks.values()]
    board = Image.new("RGB", (1440, 1080))
    for i, t in enumerate(thumbs):
        board.paste(t, ((i % 2) * 720, (i // 2) * 540))
    dd = ImageDraw.Draw(board)
    for i, k in enumerate(looks):
        dd.rectangle([(i % 2) * 720, (i // 2) * 540, (i % 2) * 720 + 230, (i // 2) * 540 + 40], fill=(0, 0, 0))
        dd.text(((i % 2) * 720 + 12, (i // 2) * 540 + 6), k.replace("_", "  "), font=font("arialbd.ttf", 24), fill=(255, 220, 0))
    board.save(os.path.join(out, "board.jpg"), quality=88)
    print("wrote", ", ".join(looks), "and board.jpg to", out)


if __name__ == "__main__":
    main(sys.argv)
