"""Topic signals for the edo topic scout. Free public endpoints only, no keys.

  python -I scout.py discover [--n 25]                 today's raw candidates: Google News business + tech, HN front page
  python -I scout.py signals "<query>" [--wiki "<Wikipedia title>"] [--yt "<youtube query>"]
                                                       why-now + receipts signals for one topic, as JSON
  python -I scout.py batch topics.txt > signals.jsonl  signals for one query per line ("query | wiki title | yt query")

Signals (all cheap, all explainable):
  news_7d      Google News RSS items in the last 7 days for the query (cap 100) + top headlines with outlet
  wiki_spike   mean daily pageviews last 7 days / mean of the 60 days before (1.0 = flat, 2+ = people are looking)
  hn_30d       Hacker News stories in 30 days and their total points (tech-crowd heat)
  yt_receipts  top YouTube results (title, channel, views, duration) = how much real footage exists to show
These measure *heat* and *receipt supply*. They do not measure fit with the edo topic DNA; Claude scores that.

Python: .venv/Scripts/python.exe. yt-dlp must be on PATH for yt_receipts.
"""
import datetime as dt
import json
import subprocess
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

UA = {"User-Agent": "edo-topic-scout/1.0 (research script; contact: local user)"}


def get(url, timeout=20):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def gnews(url, n=30):
    try:
        root = ET.fromstring(get(url))
    except Exception as e:  # network or parse problem: report, don't crash the batch
        return {"error": str(e)[:200], "items": []}
    items = []
    for it in root.iter("item"):
        src = it.find("source")
        items.append({"title": (it.findtext("title") or "").strip(), "outlet": src.text if src is not None else "",
                      "date": it.findtext("pubDate") or "", "link": it.findtext("link") or ""})
    return {"count": len(items), "items": items[:n]}


def news_search(q, days=7):
    u = "https://news.google.com/rss/search?" + urllib.parse.urlencode(
        {"q": f"{q} when:{days}d", "hl": "en-US", "gl": "US", "ceid": "US:en"})
    return gnews(u, n=8)


def wiki_title(q):
    u = "https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(
        {"action": "query", "list": "search", "srsearch": q, "format": "json", "srlimit": 1})
    try:
        hits = json.loads(get(u))["query"]["search"]
        return hits[0]["title"] if hits else None
    except Exception:
        return None


def wiki_spike(title):
    end = dt.date.today() - dt.timedelta(days=1)
    start = end - dt.timedelta(days=67)
    t = urllib.parse.quote(title.replace(" ", "_"), safe="")
    u = (f"https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/{t}/daily/"
         f"{start:%Y%m%d}/{end:%Y%m%d}")
    try:
        items = json.loads(get(u))["items"]
    except Exception as e:
        return {"title": title, "error": str(e)[:120]}
    views = [i["views"] for i in items]
    if len(views) < 14:
        return {"title": title, "error": "too little data"}
    last7, prev = views[-7:], views[:-7]
    base = sum(prev) / max(1, len(prev))
    return {"title": title, "last7_avg": round(sum(last7) / 7), "base60_avg": round(base),
            "spike": round((sum(last7) / 7) / max(1.0, base), 2), "peak_day": max(views)}


def hn(q, days=30):
    since = int(time.time()) - days * 86400
    u = "https://hn.algolia.com/api/v1/search?" + urllib.parse.urlencode(
        {"query": q, "tags": "story", "numericFilters": f"created_at_i>{since}", "hitsPerPage": 50})
    try:
        hits = json.loads(get(u))["hits"]
    except Exception as e:
        return {"error": str(e)[:120]}
    top = sorted(hits, key=lambda h: -(h.get("points") or 0))[:3]
    return {"stories": len(hits), "points": sum(h.get("points") or 0 for h in hits),
            "top": [{"title": h.get("title"), "points": h.get("points"), "url": h.get("url")} for h in top]}


def yt(q, n=8):
    try:
        out = subprocess.run(["yt-dlp", "--flat-playlist", "--dump-json", "--no-warnings", f"ytsearch{n}:{q}"],
                             capture_output=True, text=True, timeout=90, encoding="utf-8", errors="replace").stdout
    except Exception as e:
        return {"error": str(e)[:120]}
    rows = []
    for line in out.splitlines():
        try:
            d = json.loads(line)
        except json.JSONDecodeError:
            continue
        rows.append({"title": d.get("title"), "channel": d.get("channel") or d.get("uploader"),
                     "views": d.get("view_count"), "dur": d.get("duration"), "url": d.get("url") or d.get("webpage_url")})
    return {"results": len(rows), "top": rows}


def signals(q, wiki=None, ytq=None):
    w = wiki or wiki_title(q)
    ws = wiki_spike(w) if w else None
    if ws is not None and not wiki:
        # free-text search often resolves to the wrong article ("McKinsey layoffs AI" -> Meta Platforms):
        # pass --wiki "<exact subject article>" for a trustworthy spike
        ws["warning"] = "title auto-resolved from the query; check it or pass --wiki"
    return {"query": q, "news_7d": news_search(q), "wiki": ws,
            "hn_30d": hn(q), "yt_receipts": yt(ytq or q)}


def discover(n=25):
    base = "https://news.google.com/rss/headlines/section/topic/{}?hl=en-US&gl=US&ceid=US:en"
    out = {"business": gnews(base.format("BUSINESS"), n)["items"], "technology": gnews(base.format("TECHNOLOGY"), n)["items"]}
    try:
        ids = json.loads(get("https://hacker-news.firebaseio.com/v0/topstories.json"))[:n]
        hn_items = []
        for i in ids:
            d = json.loads(get(f"https://hacker-news.firebaseio.com/v0/item/{i}.json"))
            hn_items.append({"title": d.get("title"), "points": d.get("score"), "url": d.get("url")})
        out["hackernews"] = hn_items
    except Exception as e:
        out["hackernews"] = {"error": str(e)[:120]}
    return out


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    if a[1] == "discover":
        print(json.dumps(discover(int(opt("--n", 25))), indent=1, ensure_ascii=False))
    elif a[1] == "signals":
        print(json.dumps(signals(a[2], opt("--wiki"), opt("--yt")), indent=1, ensure_ascii=False))
    elif a[1] == "batch":
        for line in open(a[2], encoding="utf-8"):
            parts = [p.strip() for p in line.split("|")]
            if not parts[0] or parts[0].startswith("#"):
                continue
            s = signals(parts[0], parts[1] if len(parts) > 1 and parts[1] else None,
                        parts[2] if len(parts) > 2 and parts[2] else None)
            print(json.dumps(s, ensure_ascii=False), flush=True)
    else:
        print(__doc__)
        return 1
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
