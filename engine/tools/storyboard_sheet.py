"""Storyboard sheet: one frame per shot with its time, the words said over it, template, kind and logic.
The animatic approval checkpoint (before footage is pulled), and a review sheet for any draft.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/storyboard_sheet.py <slug> <render.mp4> [--cols 4]
Render the animatic first: node public/projects/<slug>/build.mjs (placeholders allowed), then
  npx remotion render src/index.ts Reel out/<slug>_animatic.mp4 --props='{"slug":"<slug>"}' --scale=0.25 --concurrency=2
Writes public/projects/<slug>/storyboard.jpg (pages of 4×4) and storyboard.html (one row per shot).
"""
import html
import json
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont

FONT = "C:/Windows/Fonts/arial.ttf"
FONT_B = "C:/Windows/Fonts/arialbd.ttf"


def wrap(draw, text, font, width):
    out, line = [], ""
    for w in text.split():
        t = (line + " " + w).strip()
        if draw.textlength(t, font=font) > width and line:
            out.append(line)
            line = w
        else:
            line = t
    if line:
        out.append(line)
    return out


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    slug, video = sys.argv[1], sys.argv[2]
    cols = int(sys.argv[sys.argv.index("--cols") + 1]) if "--cols" in sys.argv else 4
    pdir = os.path.join("public", "projects", slug)
    sb = json.load(open(os.path.join(pdir, "storyboard.json"), encoding="utf-8"))
    words = sb.get("words", [])
    tmp = tempfile.mkdtemp()
    rows = []
    for i, s in enumerate(sb["shots"]):
        mid = (s["start"] + s["end"]) / 2
        f = os.path.join(tmp, f"{i:03d}.jpg")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{mid:.3f}", "-i", video, "-frames:v", "1", "-vf", "scale=480:-2", f])
        said = " ".join(w["text"] for w in words if w["end"] > s["start"] + 0.02 and w["start"] < s["end"] - 0.02)
        rows.append({"i": i, "t": f"{s['start']:.2f}–{s['end']:.2f}", "len": s["end"] - s["start"], "img": f if os.path.exists(f) else None, "said": said,
                     "template": s.get("template", ""), "kind": s["kind"] + (f" · {s['transition']}" if s.get("transition") else ""), "logic": s.get("logic", "")})
    # JPG pages.
    fb, fr = ImageFont.truetype(FONT_B, 17), ImageFont.truetype(FONT, 15)
    tw, th, pad = 480, 270, 118
    per = cols * 4
    pages = []
    for p in range(0, len(rows), per):
        chunk = rows[p : p + per]
        n_rows = (len(chunk) + cols - 1) // cols
        page = Image.new("RGB", (cols * tw, n_rows * (th + pad)), "#111")
        d = ImageDraw.Draw(page)
        for k, r in enumerate(chunk):
            x, y = (k % cols) * tw, (k // cols) * (th + pad)
            if r["img"]:
                page.paste(Image.open(r["img"]).resize((tw, th)), (x, y))
            d.text((x + 8, y + th + 4), f"#{r['i']}  {r['t']}  ({r['len']:.1f}s)  {r['template']}", font=fb, fill="#ffd84a")
            d.text((x + 8, y + th + 26), r["kind"][:60], font=fr, fill="#9fd3ff")
            for j, ln in enumerate(wrap(d, f"“{r['said']}”", fr, tw - 16)[:2]):
                d.text((x + 8, y + th + 46 + j * 18), ln, font=fr, fill="#eee")
            for j, ln in enumerate(wrap(d, r["logic"], fr, tw - 16)[:1]):
                d.text((x + 8, y + th + 84 + j * 18), ln, font=fr, fill="#aaa")
        out = os.path.join(pdir, "storyboard.jpg" if p == 0 else f"storyboard_{p // per + 1}.jpg")
        page.save(out, quality=85)
        pages.append(out)
    # HTML (images inline as files next to it).
    sheet_dir = os.path.join(pdir, "storyboard")
    os.makedirs(sheet_dir, exist_ok=True)
    trs = []
    for r in rows:
        if r["img"]:
            dst = os.path.join(sheet_dir, f"{r['i']:03d}.jpg")
            os.replace(r["img"], dst)
            img = f'<img src="storyboard/{r["i"]:03d}.jpg" width="320">'
        else:
            img = ""
        trs.append(f"<tr><td>{r['i']}</td><td>{r['t']}</td><td>{img}</td><td>{html.escape(r['said'])}</td><td><b>{html.escape(r['template'])}</b><br>{html.escape(r['kind'])}</td><td>{html.escape(r['logic'])}</td></tr>")
    page = f"""<!doctype html><meta charset="utf-8"><title>Storyboard · {html.escape(sb.get('title', slug))}</title>
<style>body{{font:14px system-ui,sans-serif;background:#111;color:#eee;margin:16px}}table{{border-collapse:collapse;width:100%}}td{{border-bottom:1px solid #333;padding:6px;vertical-align:top}}b{{color:#ffd84a}}</style>
<h1>{html.escape(sb.get('title', slug))} — storyboard ({len(rows)} shots, {sb['duration']:.1f} s)</h1>
<table><tr><th>#</th><th>time</th><th>frame</th><th>said</th><th>template · kind</th><th>logic</th></tr>{''.join(trs)}</table>"""
    open(os.path.join(pdir, "storyboard.html"), "w", encoding="utf-8").write(page)
    print(f"{len(rows)} shots → {', '.join(pages)} and {os.path.join(pdir, 'storyboard.html')}")


if __name__ == "__main__":
    main()
