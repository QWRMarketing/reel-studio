"""Build the code-made half of the motion kit (kit/textures, kit/overlays): deterministic, seeded, licence-free.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/motion-kit-build.py

The photographed textures (kit/textures/*.jpg, ambientCG CC0), icons (kit/icons, Lucide ISC) and SFX (kit/sfx, Artlist)
are downloaded assets listed in kit/kit.json; this script only makes the procedural ones, so the kit can be rebuilt.
PNG overlays are alpha masks in white or black, tinted in the shot; SVGs use currentColor so the pack colour applies.
"""
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "kit")
TEX, OVL = os.path.join(ROOT, "textures"), os.path.join(ROOT, "overlays")
os.makedirs(TEX, exist_ok=True)
os.makedirs(OVL, exist_ok=True)
rng = np.random.default_rng(20261023)


def save(arr, path, mode="L"):
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode).save(path, optimize=True)
    print("wrote", os.path.relpath(path, ROOT))


def alpha(a, ink=0):
    """Alpha mask → RGBA PNG in one ink (0 = black, 255 = white)."""
    h, w = a.shape
    out = np.zeros((h, w, 4), np.uint8)
    out[..., :3] = ink
    out[..., 3] = np.clip(a, 0, 255)
    return out


def tile_noise(n, scale, octaves=3):
    """Tileable value noise in [0, 1] (sum of wrapped bilinear grids)."""
    acc, amp, tot = np.zeros((n, n)), 1.0, 0.0
    for o in range(octaves):
        g = max(2, int(scale * 2 ** o))
        grid = rng.random((g, g))
        big = np.array(Image.fromarray((grid * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255
        acc += amp * big
        tot += amp
        amp *= 0.5
    return acc / tot


# ---- halftone dot screens (tileable, 45°): dot area follows a flat 50 % tone, used as a mask over a tint
def halftone(n, cell, name):
    y, x = np.mgrid[0:n, 0:n].astype(float)
    u, v = (x + y) / np.sqrt(2), (x - y) / np.sqrt(2)
    du = (u % cell) - cell / 2
    dv = (v % cell) - cell / 2
    d = np.sqrt(du ** 2 + dv ** 2)
    a = np.clip((cell * 0.38 - d) * 255 / 1.5, 0, 255)
    save(alpha(a), os.path.join(TEX, name), "RGBA")


halftone(512, 16, "halftone-coarse.png")
halftone(512, 6, "halftone-fine.png")

# ---- manga screentone (round dots, square grid)
y, x = np.mgrid[0:512, 0:512].astype(float)
d = np.sqrt(((x % 8) - 4) ** 2 + ((y % 8) - 4) ** 2)
save(alpha(np.clip((1.7 - d) * 255, 0, 255)), os.path.join(TEX, "screentone.png"), "RGBA")

# ---- riso grain: clumpy ink grain + speckle, tileable
g = tile_noise(512, 256, 1)
speck = rng.random((512, 512))
a = np.where(speck > 0.992, 220, 0) + (g > 0.64) * 70
save(alpha(np.clip(a, 0, 255)), os.path.join(TEX, "riso-grain.png"), "RGBA")

# ---- film grain: 4 tileable frames of fine luminance grain (mid-grey, soft-light / overlay blend)
for i in range(4):
    n = rng.normal(128, 26, (512, 512))
    n = np.array(Image.fromarray(np.clip(n, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6)))
    save(n, os.path.join(TEX, f"film-grain-{i}.png"))

# ---- scanlines (CRT / hologram fills): 1 px dark line every 3 px, tileable
s = np.zeros((96, 96))
s[::3, :] = 110
save(alpha(s), os.path.join(TEX, "scanlines.png"), "RGBA")

# ---- drafting grids: paper (blue, every 5th stronger) and blueprint (white), 300 px tiles = 60 px cells
for name, ink in (("paper-grid.png", (27, 62, 210)), ("blueprint-grid.png", (255, 255, 255))):
    t = np.zeros((300, 300, 4), np.uint8)
    t[..., :3] = ink
    for k in range(0, 300, 60):
        t[k, :, 3] = t[:, k, 3] = 34
    t[0, :, 3] = t[:, 0, 3] = 70
    Image.fromarray(t, "RGBA").save(os.path.join(TEX, name), optimize=True)
    print("wrote", "textures/" + name)

# ---- overlays at 1920×1080
W, H = 1920, 1080
yy, xx = np.mgrid[0:H, 0:W].astype(float)
nx, ny = (xx - W / 2) / (W / 2), (yy - H / 2) / (H / 2)
r = np.sqrt(nx ** 2 * 0.9 + ny ** 2 * 1.1)
save(alpha(np.clip((r - 0.55) / 0.75, 0, 1) ** 1.6 * 230), os.path.join(OVL, "vignette.png"), "RGBA")

# CRT: rounded-rect screen mask (black outside, soft inner shadow) + slight barrel darkening in the corners
img = Image.new("L", (W, H), 0)
ImageDraw.Draw(img).rounded_rectangle([70, 50, W - 70, H - 50], radius=110, fill=255)
m = np.array(img.filter(ImageFilter.GaussianBlur(18)), float) / 255
save(alpha((1 - m) * 255 + np.clip(r - 0.8, 0, 1) * 120), os.path.join(OVL, "crt-mask.png"), "RGBA")

# VHS tracking strip: horizontal noisy band, used rolling down the frame on rewinds
band = np.zeros((140, W))
for row in range(140):
    k = np.exp(-((row - 70) / 38) ** 2)
    band[row] = k * (rng.random(W) ** 3) * 255 * (0.6 + 0.4 * np.sin(row * 0.9))
save(alpha(np.clip(band, 0, 255), 255), os.path.join(OVL, "vhs-tracking.png"), "RGBA")

# ---- SVG templates (currentColor; {TEXT} placeholders filled by tools/motion-kit.mjs)
def svg(name, body, vb="0 0 1000 1000"):
    p = os.path.join(OVL, name)
    open(p, "w", encoding="utf-8").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" fill="none">{body}</svg>\n')
    print("wrote", "overlays/" + name)


rays = "".join(
    f'<path d="M500 500 L{500 + 1400 * np.cos(a0):.1f} {500 + 1400 * np.sin(a0):.1f} L{500 + 1400 * np.cos(a0 + np.pi / 32):.1f} {500 + 1400 * np.sin(a0 + np.pi / 32):.1f} Z" fill="currentColor"/>'
    for a0 in np.linspace(0, 2 * np.pi, 32, endpoint=False))
svg("sunburst.svg", rays)
svg("seal-stamp.svg",
    '<g stroke="currentColor"><rect x="80" y="80" width="840" height="840" rx="40" stroke-width="44"/><rect x="150" y="150" width="700" height="700" rx="20" stroke-width="10"/></g>'
    '<text x="500" y="560" text-anchor="middle" font-size="240" font-weight="700" fill="currentColor" font-family="Heros, Helvetica, Arial">{TEXT}</text>')
svg("tape-label.svg",
    '<rect x="0" y="0" width="1000" height="180" rx="14" fill="currentColor"/>'
    '<g fill="#000" fill-opacity=".18"><rect x="0" y="0" width="1000" height="14"/><rect x="0" y="166" width="1000" height="14"/></g>'
    '<text x="40" y="122" font-size="96" font-weight="700" letter-spacing="10" fill="#fff" font-family="Heros, Helvetica, Arial">{TEXT}</text>', "0 0 1000 180")
ticks = "".join(f'<line x1="{60 if i % 10 == 0 else 80 if i % 5 == 0 else 92}" y1="{20 + i * 9.6:.1f}" x2="120" y2="{20 + i * 9.6:.1f}" stroke="currentColor" stroke-width="{3 if i % 10 == 0 else 1.5}"/>' for i in range(101))
svg("ruler-vertical.svg", f'<line x1="120" y1="20" x2="120" y2="980" stroke="currentColor" stroke-width="3"/>{ticks}', "0 0 140 1000")
blades = "".join(
    f'<path d="M500 500 L{500 + 520 * np.cos(a0):.1f} {500 + 520 * np.sin(a0):.1f} A520 520 0 0 1 {500 + 520 * np.cos(a0 + np.pi / 3 + 0.25):.1f} {500 + 520 * np.sin(a0 + np.pi / 3 + 0.25):.1f} Z" fill="currentColor" stroke="#000" stroke-opacity=".35" stroke-width="4" transform="rotate({i * 60 + 18} 500 500) translate(150 0)"/>'
    for i, a0 in enumerate([0] * 6))
svg("iris-6.svg", f'<defs><clipPath id="c"><circle cx="500" cy="500" r="480"/></clipPath></defs><g clip-path="url(#c)">{blades}</g>')
svg("rec-hud.svg",
    '<g stroke="currentColor" stroke-width="6"><path d="M60 160V60H160M1760 60H1860V160M60 920V1020H160M1760 1020H1860V920"/><rect x="1650" y="80" width="110" height="50" rx="6"/><rect x="1762" y="95" width="10" height="20"/></g>'
    '<circle cx="110" cy="105" r="18" fill="#d8141c"/><text x="140" y="120" font-size="44" font-weight="700" fill="currentColor" font-family="Heros, Helvetica, Arial">REC</text>'
    '<text x="1860" y="1000" text-anchor="end" font-size="40" fill="currentColor" font-family="Heros, Helvetica, Arial">{TEXT}</text>', "0 0 1920 1080")
svg("registration-marks.svg",
    "".join(f'<g transform="translate({x} {y})" stroke="currentColor" stroke-width="3"><circle r="26"/><line x1="-44" x2="44"/><line y1="-44" y2="44"/></g>' for x, y in ((80, 80), (1840, 80), (80, 1000), (1840, 1000))),
    "0 0 1920 1080")
print("done")
