"""A wall of code racing upward while one line types itself at the centre, then a step-zoom onto that line.

Usage:
  ../.venv/Scripts/python.exe -I tools/code_wall.py <out.mp4> [--dur 0.8] [--zoom-at 0.43]
      [--zoom 2.1] [--speed 2600] [--fps 25] [--seed 3]

- Lines scroll up at --speed px/s (a blur of work, the "writing code" beat); the centre line types ~5 chars/frame.
- From --zoom-at (seconds) the frame cuts in --zoom× on the typing line (a step-zoom: a cut, not a move).
- Slam in: the first 3 frames start at 1.25× with an RGB split that settles to nothing.
- Generic code (no product, no brand). Phosphor green on near-black, the same palette as glyph_assemble.py.
"""
import argparse
import random
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--dur", type=float, default=0.8)
ap.add_argument("--zoom-at", dest="zoom_at", type=float, default=0.43)
ap.add_argument("--zoom", type=float, default=2.1)
ap.add_argument("--speed", type=float, default=2600)
ap.add_argument("--fps", type=int, default=25)
ap.add_argument("--seed", type=int, default=3)
a = ap.parse_args()

W, H, LH = 1920, 1080, 40
rng = random.Random(a.seed)
font = ImageFont.truetype("C:/Windows/Fonts/consola.ttf", 30)
fontb = ImageFont.truetype("C:/Windows/Fonts/consolab.ttf", 30)
KEY = ("def ", "return", "import", "const ", "async", "await", "for ", "if ", "class ", "SELECT", "export")
LINES = [
    "def ship(order, region):", "    invoice = build_invoice(order)", "    return client.post('/v2/settle', invoice)",
    "const rows = await db.query('SELECT * FROM ledger')", "for (let i = 0; i < batch.length; i++) {", "  queue.push(retry(batch[i]))",
    "import { schedule } from './jobs'", "class PayrollRun extends Job {", "  async run() { await this.reconcile() }",
    "SELECT id, amount FROM orders WHERE status = 'open';", "if (!user.verified) throw new AuthError(401)", "export default router",
    "    tests.append(case(name, expected=200))", "git commit -m 'fix: timezone in billing cron'", "res.json({ ok: true, id })",
    "    for row in report: totals[row.dept] += row.cost", "await deploy({ env: 'prod', replicas: 12 })", "def migrate(schema):",
]
TYPE = "    return build(app, region='IN', ship=True)"
N = max(2, round(a.dur * a.fps))
rows = [rng.choice(LINES) for _ in range(400)]
indent = [rng.choice([0, 0, 4, 8]) for _ in rows]


def color(line):
    s = line.strip()
    if s.startswith(KEY) or s.startswith("#"):
        return (235, 255, 240)
    return (70, 235, 130) if "'" not in s else (242, 196, 92)


ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(a.fps), "-i", "-",
                       "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", a.out], stdin=subprocess.PIPE)
cy = H // 2 - LH // 2
for i in range(N):
    t = i / a.fps
    im = Image.new("RGB", (W, H), (8, 10, 9))
    d = ImageDraw.Draw(im)
    off = (t * a.speed) % LH
    first = int(t * a.speed // LH)
    for r in range(-1, H // LH + 2):
        y = r * LH - off
        if abs(y - cy) < LH * 0.6:
            continue  # the typing line owns the centre row
        line = " " * indent[(first + r) % len(rows)] + rows[(first + r) % len(rows)]
        d.text((120, y), line, font=font, fill=tuple(int(c * 0.55) for c in color(line)))
    typed = TYPE[: min(len(TYPE), 4 + i * 5)]
    d.rectangle([100, cy - 6, W - 100, cy + LH], fill=(18, 40, 26))  # the line being written
    d.text((120, cy), typed, font=fontb, fill=(235, 255, 240))
    cx = 120 + d.textlength(typed, font=fontb)
    if (i // 2) % 2 == 0 or len(typed) < len(TYPE):
        d.rectangle([cx + 2, cy - 2, cx + 18, cy + LH - 6], fill=(157, 255, 196))
    glow = np.asarray(im.filter(ImageFilter.GaussianBlur(6))).astype(np.float32)
    arr = np.clip(np.asarray(im).astype(np.float32) + 1.1 * glow, 0, 255).astype(np.uint8)
    # Camera: slam in over 3 frames, then a hard step-zoom onto the typing line.
    z = a.zoom if t >= a.zoom_at else 1.25 - 0.25 * min(1, i / 3)
    if z != 1:
        fx = min(cx, W * 0.62)  # keep the cursor in the zoomed frame
        img = Image.fromarray(arr)
        w2, h2 = W / z, H / z
        x0 = max(0, min(W - w2, fx - w2 * 0.62))
        y0 = max(0, min(H - h2, cy + LH / 2 - h2 / 2))
        arr = np.asarray(img.crop((int(x0), int(y0), int(x0 + w2), int(y0 + h2))).resize((W, H), Image.BICUBIC))
    if i < 3:  # RGB split settles with the slam
        s = 14 - 5 * i
        arr = arr.copy()
        arr[:, s:, 0] = arr[:, :-s, 0]
        arr[:, :-s, 2] = arr[:, s:, 2]
    ff.stdin.write(np.ascontiguousarray(arr).tobytes())
ff.stdin.close()
ff.wait()
print(f"wrote {a.out}: {N} frames")
