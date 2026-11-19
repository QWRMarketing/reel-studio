"""Find the exact seconds where a line is said in a YouTube video (from its subtitles, no video download), then fetch
only those seconds with audio.

  python -I find_quote.py search "<person> <topic> interview" [--n 8]          candidates: title, channel, length, views, subs?
  python -I find_quote.py find <url> "<words they say>" [--pad 0.35] [--top 3]  timestamps of the best matches
  python -I find_quote.py words <url> [--from 60 --to 120]                      the timed transcript of a window (to read context)
  python -I find_quote.py get <url> <start> <end> <out.mp4> [--height 1080]     section download (video+audio), then conform

How it works: yt-dlp writes the uploader's English subtitles or YouTube's auto-captions as json3, which carries a time
per word (auto-captions) or per line (uploaded subs). The phrase is matched fuzzily (word sequence ratio), so small
transcription differences still hit. Line-level subs are less exact: widen --pad and check by ear.
After `get`, run edo-voiceover's WhisperX on the clip if the cut must land between two words.
Python: .venv/Scripts/python.exe; yt-dlp and ffmpeg on PATH.
"""
import difflib
import glob
import json
import os
import re
import subprocess
import sys
import tempfile

CACHE = os.path.join(tempfile.gettempdir(), "edo-subs")


def norm(w):
    return re.sub(r"[^a-z0-9']", "", w.lower().replace("’", "'"))


def run(cmd, timeout=180):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=timeout, encoding="utf-8", errors="replace")


def subs(url):
    os.makedirs(CACHE, exist_ok=True)
    vid = re.search(r"(?:v=|youtu\.be/|shorts/)([\w-]{11})", url)
    key = vid.group(1) if vid else re.sub(r"\W+", "_", url)[-40:]
    have = glob.glob(os.path.join(CACHE, key + "*.json3"))
    if not have:
        run(["yt-dlp", "--skip-download", "--write-subs", "--write-auto-subs", "--sub-langs", "en.*,en",
             "--sub-format", "json3", "-o", os.path.join(CACHE, key + ".%(ext)s"), url])
        have = glob.glob(os.path.join(CACHE, key + "*.json3"))
    if not have:
        raise SystemExit("no English subtitles or auto-captions for this video (try another upload, or download a "
                         "short window and transcribe it with WhisperX)")
    # prefer uploaded subs (en.json3) over auto (en-orig / en.* auto)
    path = sorted(have, key=lambda p: ("orig" in p, len(p)))[0]
    data = json.load(open(path, encoding="utf-8"))
    words = []
    for ev in data.get("events", []):
        t0 = ev.get("tStartMs", 0)
        segs = ev.get("segs") or []
        dur = ev.get("dDurationMs", 0)
        toks = [(s.get("utf8", ""), s.get("tOffsetMs")) for s in segs]
        line_level = all(o is None for _, o in toks[1:]) and len(" ".join(t for t, _ in toks).split()) > 1
        if line_level:  # one time for the whole line: spread its words evenly over the line's duration
            ws = " ".join(t for t, _ in toks).split()
            for i, w in enumerate(ws):
                words.append({"w": w, "t": (t0 + dur * i / max(1, len(ws))) / 1000})
        else:
            for txt, off in toks:
                for w in txt.split():
                    words.append({"w": w, "t": (t0 + (off or 0)) / 1000})
    words = [w for w in words if norm(w["w"])]
    return words, os.path.basename(path), "auto" if ("orig" in path or "auto" in path) else "uploaded/auto"


def find(url, phrase, pad=0.35, top=3):
    words, src, kind = subs(url)
    toks = [norm(w["w"]) for w in words]
    q = [norm(x) for x in phrase.split() if norm(x)]
    n = len(q)
    hits = []
    for i in range(0, max(1, len(toks) - n + 1)):
        win = toks[i:i + n + 2]
        r = difflib.SequenceMatcher(None, q, win[:n]).ratio()
        r2 = difflib.SequenceMatcher(None, q, win).ratio()
        hits.append((max(r, r2), i))
    hits.sort(reverse=True)
    out, used = [], set()
    for score, i in hits:
        if any(abs(i - u) < n for u in used):
            continue
        used.add(i)
        j = min(len(words) - 1, i + n)
        start = max(0, words[i]["t"] - pad)
        end = (words[j]["t"] if j > i + n - 1 else words[i + n - 1]["t"] + 0.6) + pad
        ctx = " ".join(w["w"] for w in words[max(0, i - 6): j + 6])
        out.append({"score": round(score, 2), "start": round(start, 2), "end": round(end, 2), "said": " ".join(w["w"] for w in words[i:i + n]), "context": ctx})
        if len(out) >= top:
            break
    return {"url": url, "subs": src, "kind": kind, "matches": out}


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    c = a[1]
    if c == "search":
        r = run(["yt-dlp", "--flat-playlist", "--dump-json", "--no-warnings", f"ytsearch{opt('--n', 8)}:{a[2]}"])
        for line in r.stdout.splitlines():
            d = json.loads(line)
            print(f"{(d.get('duration') or 0) / 60:5.1f} min  {d.get('view_count') or 0:>10,} views  {d.get('channel') or d.get('uploader')} — "
                  f"{d.get('title')}\n        {d.get('url') or d.get('webpage_url')}")
    elif c == "find":
        print(json.dumps(find(a[2], a[3], float(opt("--pad", 0.35)), int(opt("--top", 3))), indent=1, ensure_ascii=False))
    elif c == "words":
        words, src, kind = subs(a[2])
        lo, hi = float(opt("--from", 0)), float(opt("--to", 1e9))
        sel = [w for w in words if lo <= w["t"] <= hi]
        line, t_line = [], None
        for w in sel:
            if t_line is None:
                t_line = w["t"]
            line.append(w["w"])
            if len(line) >= 14:
                print(f"{t_line:8.2f}  {' '.join(line)}")
                line, t_line = [], None
        if line:
            print(f"{t_line:8.2f}  {' '.join(line)}")
    elif c == "get":
        url, s, e, out = a[2], float(a[3]), float(a[4]), a[5]
        h = int(opt("--height", 1080))
        tmp = out + ".part.mp4"
        r = run(["yt-dlp", "-f", f"bv*[height<={h}]+ba/b[height<={h}]", "--download-sections", f"*{s}-{e}",
                 "--force-keyframes-at-cuts", "--merge-output-format", "mp4", "-o", tmp, "--no-warnings", url], timeout=900)
        if not os.path.exists(tmp):
            print(r.stdout[-1500:], r.stderr[-1500:])
            return 3
        # conform: 30 fps CFR, H.264, AAC 48 kHz; keep the source's aspect (the cut fits it to 4:3 later)
        r2 = run(["ffmpeg", "-y", "-v", "error", "-i", tmp, "-vf", "fps=30", "-c:v", "libx264", "-crf", "17", "-preset", "medium",
                  "-c:a", "aac", "-b:a", "192k", "-ar", "48000", out])
        os.remove(tmp)
        print(f"wrote {out}" if os.path.exists(out) else r2.stderr[-800:])
    else:
        print(__doc__)
        return 1
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
