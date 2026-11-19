"""ChatGPT home screen, redrawn for the green-screen devices (img/ui_phone.png, img/ui_desktop.png).

Layout and colours follow the public logged-out home screen: dark #212121 page, "ChatGPT" top-left, "What can I help
with?" centred, a rounded "Ask anything" bar with + on the left and the voice button on the right. No OpenAI logo.
Text is drawn larger than the real UI so it reads on a phone held at arm's length in a 0.7 s shot.
  ../.venv/Scripts/python.exe -I public/projects/gta-hook/make_ui.py
"""
import os

from PIL import Image, ImageDraw, ImageFont

here = os.path.dirname(os.path.abspath(__file__))
BG, INK, DIM, BAR = "#212121", "#ececec", "#b4b4b4", "#303030"
font = lambda px, bold=False: ImageFont.truetype(os.path.join(here, "..", "..", "fonts", "texgyreheros-bold.otf" if bold else "texgyreheros-regular.otf"), px)


def voice_button(d, cx, cy, r):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill="#ffffff")
    for i, h in enumerate([0.35, 0.7, 1.0, 0.6, 0.3]):  # waveform bars
        x = cx - r * 0.5 + i * r * 0.25
        d.rounded_rectangle([x - r * 0.06, cy - r * 0.45 * h, x + r * 0.06, cy + r * 0.45 * h], radius=r * 0.06, fill="#111111")


def plus(d, cx, cy, s, w):
    d.line([cx - s, cy, cx + s, cy], fill=INK, width=w)
    d.line([cx, cy - s, cx, cy + s], fill=INK, width=w)


def phone(W=1080, H=2340):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    for i in range(2):  # menu
        d.rounded_rectangle([70, 170 + i * 34, 150, 182 + i * 34], radius=6, fill=INK)
    d.text((190, 150), "ChatGPT", font=font(64, True), fill=INK)
    d.text((W / 2, H * 0.44), "What can I", font=font(104, True), fill=INK, anchor="mm")
    d.text((W / 2, H * 0.44 + 125), "help with?", font=font(104, True), fill=INK, anchor="mm")
    y0, y1 = H - 330, H - 150
    d.rounded_rectangle([50, y0, W - 50, y1], radius=(y1 - y0) / 2, fill=BAR)
    plus(d, 140, (y0 + y1) / 2, 30, 8)
    d.text((210, (y0 + y1) / 2), "Ask anything", font=font(62), fill=DIM, anchor="lm")
    voice_button(d, W - 150, (y0 + y1) / 2, 58)
    return im


def desktop(W=1920, H=1200):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.text((60, 50), "ChatGPT", font=font(52, True), fill=INK)
    d.text((W / 2, H * 0.4), "What can I help with?", font=font(96, True), fill=INK, anchor="mm")
    x0, x1, y0, y1 = W * 0.16, W * 0.84, H * 0.5, H * 0.5 + 150
    d.rounded_rectangle([x0, y0, x1, y1], radius=75, fill=BAR)
    plus(d, x0 + 85, (y0 + y1) / 2, 26, 7)
    d.text((x0 + 150, (y0 + y1) / 2), "Ask anything", font=font(56), fill=DIM, anchor="lm")
    voice_button(d, x1 - 90, (y0 + y1) / 2, 50)
    return im


os.makedirs(os.path.join(here, "img"), exist_ok=True)
phone().save(os.path.join(here, "img", "ui_phone.png"))
desktop().save(os.path.join(here, "img", "ui_desktop.png"))
print("wrote img/ui_phone.png, img/ui_desktop.png")
