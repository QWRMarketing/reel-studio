"""A gold chip on the paper page, a red rubber stamp slams onto it, then the chip multiplies in hard steps.

Usage:
  ../.venv/Scripts/python.exe -I tools/stamp_chip.py <out.mp4> [--dur 1.74] [--stamp 0.04]
      [--text "MADE IN INDIA"] [--steps 0.61:3x2,0.85:7x3,1.03:15x6] [--band 0.24] [--fps 25] [--seed 5]

- Paper = the Metromedia canvas (#ece8de) with fine grain; the stamp is Heros Bold (the pack's caption face), red #d8141c.
- The stamp slams 2.1x -> 1x in 3 frames (expo), shakes for 3 frames, then sits still; the ink has speckled gaps.
- Each --steps entry "t:CxR" cuts to a CxR grid of stamped chips at t seconds (a hard cut with a 3-frame 1.06x -> 1x
  settle): one chip becomes a market.
"""
import argparse
import math
import random
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--dur", type=float, default=1.74)
ap.add_argument("--stamp", type=float, default=0.04)
ap.add_argument("--text", default="MADE IN INDIA")
ap.add_argument("--steps", default="0.61:3x2,0.85:7x3,1.03:15x6")
ap.add_argument("--band", type=float, default=0.24, help="bottom fraction kept as clear paper on the grids (captions sit there)")
ap.add_argument("--fps", type=int, default=25)
ap.add_argument("--seed", type=int, default=5)
a = ap.parse_args()

W, H = 1920, 1080
PAPER, GOLD, GOLD_D, RED = (236, 232, 222), (232, 184, 74), (176, 128, 40), (216, 20, 28)
rng = np.random.default_rng(a.seed)
HEROS = "public/fonts/texgyreheros-bold.otf"
steps = [(float(t), tuple(int(v) for v in g.split("x"))) for t, g in (s.split(":") for s in a.steps.split(",") if s)]
N = max(2, round(a.dur * a.fps))
grain = [rng.normal(0, 7, (H, W, 1)).astype(np.float32) for _ in range(4)]


def chip(size):
    """A square gold package with pins on four sides and a dark die window crossed by a grid (RGBA)."""
    s = size
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    body = int(s * 0.74)
    o = (s - body) // 2
    pin_w, pin_l = max(2, s // 40), max(3, int(s * 0.1))
    for k in range(8):
        p = o + int(body * (k + 0.5) / 8) - pin_w // 2
        for box in ([p, o - pin_l, p + pin_w, o], [p, o + body, p + pin_w, o + body + pin_l],
                    [o - pin_l, p, o, p + pin_w], [o + body, p, o + body + pin_l, p + pin_w]):
            d.rectangle(box, fill=GOLD_D + (255,))
    d.rounded_rectangle([o, o, o + body, o + body], radius=max(2, s // 30), fill=GOLD + (255,))
    d.rounded_rectangle([o + 3, o + 3, o + body - 3, o + body // 3], radius=max(2, s // 30), fill=(244, 206, 112, 255))  # top light
    die = int(body * 0.46)
    q = (s - die) // 2
    d.rectangle([q, q, q + die, q + die], fill=(46, 36, 22, 255))
    n = 6
    for k in range(1, n):
        g = q + die * k // n
        d.line([g, q, g, q + die], fill=(120, 92, 44, 255), width=max(1, s // 160))
        d.line([q, g, q + die, g], fill=(120, 92, 44, 255), width=max(1, s // 160))
    return im


def stamp(width):
    """A red double-bordered rubber stamp with speckled ink, rotated -8 degrees (RGBA)."""
    f = ImageFont.truetype(HEROS, int(width / (len(a.text) * 0.62)))
    tw = int(ImageDraw.Draw(Image.new("L", (1, 1))).textlength(a.text, font=f))
    th = int(f.size * 1.0)
    pad = int(f.size * 0.45)
    im = Image.new("L", (tw + 2 * pad, th + 2 * pad), 0)
    d = ImageDraw.Draw(im)
    lw = max(3, f.size // 9)
    d.rectangle([0, 0, im.width - 1, im.height - 1], outline=255, width=lw)
    d.rectangle([lw * 2, lw * 2, im.width - 1 - lw * 2, im.height - 1 - lw * 2], outline=255, width=max(2, lw // 2))
    d.text((pad, pad - f.size * 0.08), a.text, font=f, fill=255)
    ink = np.asarray(im).astype(np.float32) / 255
    holes = rng.random(ink.shape) < 0.14  # dry-ink speckle
    ink = np.where(holes, ink * 0.25, ink * 0.92)
    rgba = np.zeros(ink.shape + (4,), np.uint8)
    rgba[..., :3] = RED
    rgba[..., 3] = (ink * 255).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA").rotate(8, expand=True, resample=Image.BICUBIC)


def stamped_chip(size):
    c = chip(size)
    st = stamp(int(size * 0.98))
    # Low on the package, below the dark die: red reads on gold, never on the die.
    c.alpha_composite(st, ((size - st.width) // 2, max(0, min(size - st.height, int(size * 0.74 - st.height / 2)))))
    return c


def shadow(im, r):
    a_ = im.split()[3].filter(ImageFilter.GaussianBlur(r))
    sh = Image.new("RGBA", im.size, (40, 30, 10, 0))
    sh.putalpha(a_.point(lambda v: int(v * 0.35)))
    return sh


ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(a.fps), "-i", "-",
                       "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", a.out], stdin=subprocess.PIPE)
BIG = 560
big_chip = chip(BIG)
big_stamp = stamp(int(BIG * 1.25))
cache = {}
for i in range(N):
    t = i / a.fps
    page = Image.new("RGBA", (W, H), PAPER + (255,))
    active = [s for s in steps if t >= s[0]]
    if not active:
        # One chip, centre; the stamp slams onto it.
        x0, y0 = (W - BIG) // 2, (H - BIG) // 2 - 30
        page.alpha_composite(shadow(big_chip, 18), (x0 + 10, y0 + 22))
        page.alpha_composite(big_chip, (x0, y0))
        ts = (t - a.stamp) * a.fps  # frames since the stamp's slam began
        if ts >= 0:
            k = min(1.0, ts / 3)
            sc = 2.1 - 1.1 * (1 - (1 - k) ** 3)
            shake = 0 if ts < 3 or ts > 6 else 9 * math.exp(-(ts - 3)) * (1 if int(ts) % 2 else -1)
            st = big_stamp.resize((int(big_stamp.width * sc), int(big_stamp.height * sc)), Image.BICUBIC)
            if k < 1:  # in the air: lighter, as if not yet pressed
                st.putalpha(st.split()[3].point(lambda v: int(v * (0.55 + 0.45 * k))))
            page.alpha_composite(st, (int(W / 2 - st.width / 2 + shake), int(y0 + BIG * 0.8 - st.height / 2 + shake * 0.6)))  # half on the gold, half on paper
    else:
        since, (cols, rows) = t - active[-1][0], active[-1][1]
        HG = H * (1 - a.band)
        cell = min(W / cols, HG / rows)
        key = (cols, rows)
        if key not in cache:
            cache[key] = stamped_chip(int(cell * 0.86))
        c = cache[key]
        sh = shadow(c, max(2, int(cell * 0.03)))
        gx, gy = (W - cell * cols) / 2, (HG - cell * rows) / 2
        for r in range(rows):
            for q in range(cols):
                x, y = int(gx + q * cell + cell * 0.07), int(gy + r * cell + cell * 0.07)
                page.alpha_composite(sh, (x + int(cell * 0.02), y + int(cell * 0.04)))
                page.alpha_composite(c, (x, y))
        settle = 1.06 - 0.06 * min(1, since * a.fps / 3)
        if settle > 1:
            w2, h2 = W / settle, H / settle
            page = page.crop((int((W - w2) / 2), int((H - h2) / 2), int((W + w2) / 2), int((H + h2) / 2))).resize((W, H), Image.BICUBIC)
    arr = np.asarray(page.convert("RGB")).astype(np.float32) + grain[i % 4]
    ff.stdin.write(np.clip(arr, 0, 255).astype(np.uint8).tobytes())
ff.stdin.close()
ff.wait()
print(f"wrote {a.out}: {N} frames, steps {steps}")
