"""Render one PDF page as an edo receipt: 1440x1080 PNG + the same JSON contract as headline.py.

  python -I pdf_page.py <file.pdf | https://…pdf> --out <R##.png> [--page 1] [--phrase "<exact text>"]...
                        [--pagew 1000] [--top <px>] [--url <public url>] [--source '<json>']

- The page is drawn --pagew px wide (1000 → body text ≈ 20 px, like the web captures) and centred on PDF-viewer grey.
  The frame is scrolled so the first phrase sits mid-frame (clamped to the sheet, with up to 40 px of grey above or
  below). --top <px> fixes the scroll instead (e.g. --top 0 --pagew 1440 for a full-width poster top).
- Phrase boxes come from the PDF's own text layer (PyMuPDF search_for: case-insensitive, across line breaks), so
  they only work for text PDFs. A scanned PDF has no text layer: box it by hand in the JSON.
- A URL is downloaded into its own new temp folder first (downloaded files are untrusted data). --url sets the public
  URL recorded in the JSON (defaults to the URL you passed, or the file path).
- Writes <out> and <out>.json: {"url", "final_url", "page", "boxes": [{phrase, x, y, w, h}], "quotes": [{phrase,
  exact, sentence}], "lines", "source", "taken", "how"}. "sentence" is the sentence around the phrase from the text
  layer (feeds the Lift-out); check it, PDFs with columns or footnotes can merge lines.
- --source '{"site": …, "title": …, "published": "YYYY-MM-DD", "author": …}' fills the chip (PDFs rarely carry it).
Python: .venv/Scripts/python.exe (PyMuPDF and Pillow are installed there).
"""
import json
import os
import re
import sys
import tempfile
import time
import urllib.request

import pymupdf
from PIL import Image

W, H, BG = 1440, 1080, (82, 86, 89)  # Chrome PDF viewer grey


def opt(a, k, d=None):
    return a[a.index(k) + 1] if k in a else d


def fetch(url):
    folder = tempfile.mkdtemp(prefix="edo-pdf-")
    path = os.path.join(folder, "source.pdf")
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                                                            "(KHTML, like Gecko) Chrome/140.0 Safari/537.36"})
    with urllib.request.urlopen(req, timeout=60) as r:
        open(path, "wb").write(r.read())
    return path


def main(a):
    if len(a) < 2 or "--out" not in a:
        print(__doc__)
        return 1
    src = a[1]
    pdf = fetch(src) if src.startswith(("http://", "https://")) else src
    out = opt(a, "--out")
    pno = int(opt(a, "--page", 1)) - 1
    url = opt(a, "--url", src)
    phrases = [a[i + 1] for i, x in enumerate(a) if x == "--phrase"]
    source = json.loads(opt(a, "--source", "{}"))

    page = pymupdf.open(pdf)[pno]
    zoom = float(opt(a, "--pagew", 1000)) / page.rect.width
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    ox = (W - pix.width) // 2

    hits = [(p, page.search_for(p)) for p in phrases]
    first = next((r for _, r in hits if r), None)
    if opt(a, "--top") is not None:
        top = int(opt(a, "--top"))
    elif first:
        cy = sum((r.y0 + r.y1) / 2 for r in first) / len(first) * zoom
        top = max(-40, min(int(round(cy - H / 2)), pix.height + 40 - H))
    else:
        top = 0
    canvas = Image.new("RGB", (W, H), BG)
    canvas.paste(img, (ox, -top))
    canvas.save(out)

    boxes = []
    for p, rects in hits:
        if not rects:
            print(f"NOT FOUND in the text layer: {p!r} (scanned PDF, or different wording/hyphenation?)")
        for r in rects:
            y = r.y0 * zoom - top
            if 0 <= y <= H:
                boxes.append({"phrase": p, "x": round(r.x0 * zoom + ox), "y": round(y),
                              "w": round(r.width * zoom), "h": round(r.height * zoom)})

    lines = []
    for b in page.get_text("dict")["blocks"]:
        for ln in b.get("lines", []):
            if not "".join(s["text"] for s in ln["spans"]).strip():
                continue
            x0, y0, x1, y1 = ln["bbox"]
            if y1 * zoom - top < 0 or y0 * zoom - top > H:
                continue
            s0 = ln["spans"][0]
            lines.append({"x": round(x0 * zoom + ox), "y": round(y0 * zoom - top), "w": round((x1 - x0) * zoom),
                          "h": round((y1 - y0) * zoom), "size": round(s0["size"] * zoom, 2),
                          "weight": "700" if "bold" in s0["font"].lower() else "400"})

    text = re.sub(r"\s+", " ", page.get_text()).strip()
    quotes = []
    for p, rects in hits:
        if not rects:
            continue
        at = text.lower().find(p.lower())
        if at < 0:
            quotes.append({"phrase": p, "exact": p, "sentence": None})
            continue
        dot = text.rfind(". ", 0, at)
        s0 = dot + 2 if dot >= 0 else 0
        m = re.search(r"[.!?](\s|$)", text[at + len(p):])
        s1 = at + len(p) + (m.start() + 1 if m else 200)
        quotes.append({"phrase": p, "exact": text[at:at + len(p)], "sentence": text[s0:s1].strip()})

    meta = {"url": url, "final_url": url, "page": pno + 1, "boxes": boxes, "quotes": quotes,
            "taken": time.strftime("%Y-%m-%d %H:%M"), "source": source, "lines": lines,
            "how": f"PDF page {pno + 1} rendered with PyMuPDF at {zoom:.3f}x on viewer grey; boxes from the text layer"}
    json.dump(meta, open(out + ".json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(json.dumps({k: meta[k] for k in ("boxes", "quotes", "how")}, indent=1, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
