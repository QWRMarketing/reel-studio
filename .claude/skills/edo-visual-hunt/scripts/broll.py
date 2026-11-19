"""Real footage of named companies, products and places: find official/news uploads, look at them, cut the moments.

  python -I broll.py search "<query>" [--n 12] [--official "Samsung|SK hynix|Micron"]   ranked uploads (official first)
  python -I broll.py sheet <url> <out.jpg> [--every 2] [--from 0 --to 300]            timestamped frame sheet (360p proxy)
  python -I broll.py get <url> <start> <end> <out.mp4> [--audio]                       HD section, conformed 30 fps

search  yt-dlp "ytsearchN:" without downloading. Prints title, channel, length, views, url; channels matching --official
        (regex, case-insensitive) or a news list (Reuters, AP, Bloomberg, CNBC, BBC, Arirang, Yonhap, KBS, Nikkei, WSJ,
        FT, Financial Times, CNA, DW, Al Jazeera) are marked ★ and sorted first. Query ideas: "<company> b-roll",
        "<company> fab", "<company> cleanroom", "<company> HBM", "<company> headquarters", "<exec> keynote 2026",
        "<event> <company> booth", "<topic> news <month year>".
sheet   downloads a ≤360p proxy once (cached in %TEMP%/edo-broll), grabs a frame every --every seconds and tiles them
        with their timestamps, so Claude picks exact in/out points by looking (no Kino calls).
get     downloads only that section at ≤1080p (yt-dlp --download-sections), then conforms to 1920x1080 30 fps H.264
        (-an unless --audio). Real clips need the user's approval: show them the sheet + source before cutting it in.
Licence: official company channels and press b-roll = editorial use; news = short editorial excerpts with the outlet
credited on screen or in the caption. No movies/TV here (that is edo-receipts, per-clip approval).
"""
import glob
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile

CACHE = os.path.join(tempfile.gettempdir(), "edo-broll")
NEWS = (r"reuters|associated press|\bap\b|bloomberg|cnbc|bbc|arirang|yonhap|kbs|nikkei|wsj|wall street journal|"
        r"financial times|\bft\b|cna|dw news|al jazeera|yahoo finance|cnn|itv news|sky news|abc news|nbc news|cbs news|"
        r"pbs|nhk|wion|france 24|the economist|guardian|channel 4 news|60 minutes|fox business|euronews|trt world")


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", **kw)


def search(q, n, official):
    r = run(["yt-dlp", f"ytsearch{n}:{q}", "--flat-playlist", "-J", "--no-warnings"])
    if r.returncode:
        print(r.stderr[-800:])
        return 1
    rows = []
    for e in json.loads(r.stdout).get("entries", []):
        ch = e.get("channel") or e.get("uploader") or ""
        star = bool(re.search(official, ch, re.I)) if official else False
        star = star or bool(re.search(NEWS, ch, re.I))
        rows.append((not star, -(e.get("view_count") or 0), star, e))
    rows.sort(key=lambda r: (r[0], r[1]))
    for _, _, star, e in rows:
        d = int(e.get("duration") or 0)
        print(f"{'★' if star else ' '} {d // 60:>3}:{d % 60:02d}  {(e.get('view_count') or 0):>10,}  "
              f"{(e.get('channel') or '')[:26]:26}  {(e.get('title') or '')[:70]}\n      https://www.youtube.com/watch?v={e['id']}")
    return 0


def proxy(url):
    os.makedirs(CACHE, exist_ok=True)
    key = hashlib.md5(url.encode()).hexdigest()[:12]
    hits = glob.glob(os.path.join(CACHE, key + ".*"))
    if hits:
        return hits[0]
    r = run(["yt-dlp", "-f", "bv*[height<=360][ext=mp4]/bv*[height<=360]/b[height<=360]/worst", "-o",
             os.path.join(CACHE, key + ".%(ext)s"), "--no-playlist", "--no-warnings", url])
    hits = glob.glob(os.path.join(CACHE, key + ".*"))
    if not hits:
        raise SystemExit(r.stderr[-800:])
    return hits[0]


def sheet(url, out, every, t_from, t_to):
    import cv2
    import numpy as np
    src = proxy(url)
    cap = cv2.VideoCapture(src)
    fps = cap.get(cv2.CAP_PROP_FPS) or 25
    dur = cap.get(cv2.CAP_PROP_FRAME_COUNT) / fps
    t_to = min(t_to, dur)
    tiles, t = [], t_from
    while t < t_to and len(tiles) < 60:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
        ok, fr = cap.read()
        if ok:
            fr = cv2.resize(fr, (320, int(320 * fr.shape[0] / fr.shape[1])))
            cv2.rectangle(fr, (0, 0), (76, 20), (0, 0, 0), -1)
            cv2.putText(fr, f"{int(t // 60)}:{t % 60:04.1f}", (4, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
            tiles.append(fr)
        t += every
    if not tiles:
        raise SystemExit("no frames")
    h = max(x.shape[0] for x in tiles)
    tiles = [cv2.copyMakeBorder(x, 0, h - x.shape[0], 0, 0, cv2.BORDER_CONSTANT) for x in tiles]
    cols = 6
    tiles += [np.zeros_like(tiles[0])] * (-len(tiles) % cols)
    grid = np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)])
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    cv2.imwrite(out, grid)
    print(f"{len(tiles)} frames {t_from:.0f}–{t_to:.0f} s of {dur:.0f} s → {out}")


def get(url, a, b, out, audio):
    tmp = os.path.join(CACHE, "sec_" + hashlib.md5(f"{url}{a}{b}".encode()).hexdigest()[:10] + ".%(ext)s")
    os.makedirs(CACHE, exist_ok=True)
    r = run(["yt-dlp", "-f", "bv*[height<=1080]+ba/b[height<=1080]", "--download-sections", f"*{a}-{b}",
             "--force-keyframes-at-cuts", "--merge-output-format", "mp4", "-o", tmp, "--no-playlist", "--no-warnings", url])
    got = glob.glob(tmp.replace("%(ext)s", "*"))
    if not got:
        raise SystemExit(r.stderr[-800:])
    vf = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,format=yuv420p"
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", got[0], "-vf", vf, "-c:v", "libx264", "-crf", "17", "-preset", "fast"]
    cmd += ["-c:a", "aac", "-ar", "48000"] if audio else ["-an"]
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    subprocess.run(cmd + ["-movflags", "+faststart", out], check=True)
    meta = run(["yt-dlp", "-J", "--no-warnings", "--skip-download", url])
    info = json.loads(meta.stdout) if meta.returncode == 0 else {}
    json.dump({"source": url, "title": info.get("title"), "channel": info.get("channel"), "upload_date": info.get("upload_date"),
               "in": float(a), "out": float(b)}, open(os.path.splitext(out)[0] + ".json", "w", encoding="utf-8"), indent=1)
    print(f"→ {out}  ({info.get('channel')}: {info.get('title')})")


def main(a):
    if len(a) < 3:
        print(__doc__)
        return 1
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    if a[1] == "search":
        return search(a[2], int(opt("--n", 12)), opt("--official", ""))
    if a[1] == "sheet":
        sheet(a[2], a[3], float(opt("--every", 2)), float(opt("--from", 0)), float(opt("--to", 1e9)))
    elif a[1] == "get":
        get(a[2], a[3], a[4], a[5], "--audio" in a)
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
