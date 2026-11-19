# yt_storyboard.py <out_dir> <url> [<url> ...] — audition YouTube videos without downloading them: fetches each
# video's storyboard thumbnails (YouTube's sb0 grid, ~135x90 per tile) and writes <out_dir>/<id>.jpg, one labelled
# tile per sample with its timestamp, so receipt windows can be picked before asking for approval.
import json, os, subprocess, sys, urllib.request, io
from PIL import Image, ImageDraw

out_dir, urls = sys.argv[1], sys.argv[2:]
os.makedirs(out_dir, exist_ok=True)
for url in urls:
    info = json.loads(subprocess.run(["yt-dlp", "-J", "--no-warnings", url], capture_output=True, text=True, encoding="utf-8").stdout)
    sb = [f for f in info.get("formats", []) if f.get("format_id") == "sb0"]
    if not sb:
        print(info.get("id"), "no storyboard"); continue
    f = sb[0]
    cols, rows = f.get("columns", 5), f.get("rows", 5)
    tw, th = f["width"], f["height"]
    tiles, t = [], 0.0
    for frag in f["fragments"]:
        img = Image.open(io.BytesIO(urllib.request.urlopen(frag["url"]).read())).convert("RGB")
        n = cols * rows
        step = frag["duration"] / n
        for k in range(n):
            if t >= info["duration"]:
                break
            x, y = (k % cols) * tw, (k // cols) * th
            tiles.append((t, img.crop((x, y, x + tw, y + th))))
            t += step
    C = 12
    R = (len(tiles) + C - 1) // C
    sheet = Image.new("RGB", (C * tw, R * (th + 12)), (0, 0, 0))
    d = ImageDraw.Draw(sheet)
    for i, (ts, im) in enumerate(tiles):
        x, y = (i % C) * tw, (i // C) * (th + 12)
        sheet.paste(im, (x, y + 12))
        d.text((x + 2, y), f"{int(ts // 60)}:{ts % 60:04.1f}", fill=(255, 220, 0))
    path = os.path.join(out_dir, f"{info['id']}.jpg")
    sheet.save(path, quality=80)
    print(info["id"], f"{info['duration']}s", len(tiles), "tiles", path, "|", str(info.get("channel")).encode("ascii", "replace").decode(), "|", info.get("title", "")[:80].encode("ascii", "replace").decode())
