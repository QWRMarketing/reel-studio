"""Screenshot a web page as an edo receipt: 1440x1080, the key phrase centred, with its pixel boxes for the black-box highlight.

  python -I headline.py <url> --phrase "<exact text>" [--phrase "<second>"] --out <file.png>
                        [--scale 1] [--wait 2.5] [--wayback] [--nojs] [--hide "<css selector>"]...

Writes <out> (1440x1080 PNG) and <out>.json: {"url", "final_url", "boxes": [{"phrase", "x", "y", "w", "h"}],
"quotes": [{"phrase", "exact", "sentence"}], "lines", "source": {site, title, published, author}, "taken"}.
"sentence" is the whole sentence around the phrase in the page's own wording (≤ ~40 words): the Lift-out look sets it.
Box coordinates are in the PNG's pixels and feed the kit's <Receipt boxes={[...]}/> (mode "light" for dark text on a
light page, "dark" for light text on a dark page).

- Finds each phrase in the rendered DOM text (case-insensitive, whitespace-normalised, can span inline tags) and scrolls
  so the first phrase sits mid-frame (scrollIntoView, works with any scroll container).
- Hides fixed/sticky overlays (cookie walls, sign-up bars, chat bubbles) with CSS; it never clicks "accept".
- --wayback: load the newest Wayback Machine snapshot (automatic when the page 404s or the phrase is missing, e.g. a
  metered paywall); page scripts are off there so the archive cannot bounce back to the live site. --nojs: same for
  live pages whose scripts hide the text. The snapshot's
  toolbar is hidden.
- Multi-line phrases return one box per line fragment.
- --hide "<css selector>" (repeatable): hide page parts the automatic overlay rule misses, before measuring. Examples:
  a site header that is position:absolute inside a zero-height fixed slot (TRM: --hide ".chrome-nav_header"), or an
  empty lead video player that renders as a black block headless (BNN: --hide ".b-lead-art-custom"). Hide only
  chrome/ads/empty players, never article text. Note what you hid in RECEIPTS.md.
Python: .venv/Scripts/python.exe (Playwright + Chromium are installed there).
"""
import json
import os
import tempfile
import urllib.error
import sys
import time
import urllib.parse
import urllib.request

from playwright.sync_api import sync_playwright

HIDE_CSS = """
#wm-ipp-base, #wm-ipp, #donato { display: none !important; }
[id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], [id*="gdpr" i], [class*="gdpr" i],
[class*="paywall" i], [id*="paywall" i], [class*="newsletter" i][class*="modal" i], iframe[src*="intercom"],
[aria-modal="true"] { display: none !important; }
html { overflow-y: auto !important; } body { overflow: visible !important; }
html, body, * { scroll-behavior: auto !important; }
"""

FIND_JS = r"""
({ phrases, scroll }) => {
  // hide anything fixed/sticky that covers content (headers stay out of the receipt)
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if ((s.position === 'fixed' || s.position === 'sticky') && el.offsetHeight > 0) el.style.setProperty('display', 'none', 'important');
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  // Collapse whitespace for matching, but keep an exact map from every collapsed character back to (node, raw offset):
  // pages with newlines/double spaces inside paragraphs otherwise shift the box by a few characters.
  const nodes = [], map = []; let text = '', prevSpace = true;
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (!n.textContent.trim() || !n.parentElement || n.parentElement.closest('script,style,noscript')) continue;
    const r = n.parentElement.getBoundingClientRect(); if (r.width === 0 && r.height === 0) continue;
    const ni = nodes.push(n) - 1, raw = n.textContent;
    for (let i = 0; i < raw.length; i++) {
      const ws = /\s/.test(raw[i]);
      if (ws && prevSpace) continue;
      text += ws ? ' ' : raw[i]; map.push([ni, i]); prevSpace = ws;
    }
    if (!prevSpace) { text += ' '; map.push([ni, raw.length]); prevSpace = true; }
  }
  const norm = text.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
  const out = [];
  for (const p of phrases) {
    const q = p.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
    const at = norm.indexOf(q);
    if (at < 0) { out.push({ phrase: p, found: false }); continue; }
    const [sn, so] = map[at], [en, eo] = map[at + q.length - 1];
    const range = document.createRange();
    range.setStart(nodes[sn], so);
    range.setEnd(nodes[en], Math.min(nodes[en].textContent.length, eo + 1));
    // the whole sentence around the phrase, in the page's own wording and case (for looks that re-set the text,
    // e.g. the Lift-out); capped at ~40 words around the phrase with ellipses
    let s0 = 0, mm; const reB = /[.!?]["”’)\]]*\s/g; const before = text.slice(0, at);
    while ((mm = reB.exec(before))) s0 = mm.index + mm[0].length;
    const after = text.slice(at + q.length); const mA = after.match(/[.!?]["”’)\]]*/);
    const s1 = at + q.length + (mA ? mA.index + mA[0].length : Math.min(after.length, 200));
    let sentence = text.slice(s0, s1).trim();
    const ws = sentence.split(' ');
    if (ws.length > 42) {
      const pre = text.slice(s0, at).trim().split(' ').filter(Boolean), post = text.slice(at + q.length, s1).trim().split(' ').filter(Boolean);
      sentence = (pre.length > 16 ? '…' + pre.slice(-16).join(' ') : pre.join(' ')) + ' ' + text.slice(at, at + q.length) + ' ' +
                 (post.length > 16 ? post.slice(0, 16).join(' ') + '…' : post.join(' '));
      sentence = sentence.replace(/\s+/g, ' ').trim();
    }
    out.push({ phrase: p, found: true, range, sentence, exact: text.slice(at, at + q.length) });
  }
  const first = out.find(o => o.found && [...o.range.getClientRects()].some(r => r.width > 2));
  if (first && scroll) first.range.startContainer.parentElement.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
  return out.map(o => o.found
    ? { phrase: o.phrase, found: true, sentence: o.sentence, exact: o.exact,
        rects: [...o.range.getClientRects()].filter(r => r.width > 2).map(r => ({ x: r.x, y: r.y, w: r.width, h: r.height })) }
    : o);
}
"""


LINES_JS = r"""
() => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (!n.textContent.trim() || !n.parentElement || n.parentElement.closest('script,style,noscript')) continue;
    const cs = getComputedStyle(n.parentElement);
    if (cs.visibility === 'hidden' || cs.opacity === '0') continue;
    const r = document.createRange(); r.selectNodeContents(n);
    for (const q of r.getClientRects()) {
      if (q.width < 3 || q.bottom < 0 || q.top > innerHeight || q.right < 0 || q.left > innerWidth) continue;
      out.push({ x: Math.round(q.x), y: Math.round(q.y), w: Math.round(q.width), h: Math.round(q.height),
                 size: parseFloat(cs.fontSize), weight: cs.fontWeight });
    }
  }
  return out;
}
"""

META_JS = r"""
() => {
  const m = (k) => (document.querySelector(`meta[property="${k}"],meta[name="${k}"]`) || {}).content || '';
  return { site: m('og:site_name') || location.hostname.replace(/^www\./, ''), title: m('og:title') || document.title,
           published: m('article:published_time') || m('date') || m('pubdate') || '', author: m('author') || m('article:author') };
}
"""


SNAP_CACHE = os.path.join(tempfile.gettempdir(), "edo-wayback-cache.json")


def newest_snapshot(url):
    """Newest Wayback snapshot URL (if_ mode: no toolbar). Cached per URL; backs off on HTTP 429 (archive.org
    rate-limits bursts of lookups, which looks like a hang)."""
    try:
        cache = json.load(open(SNAP_CACHE, encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        cache = {}
    if url in cache:
        return cache[url]
    api = "https://archive.org/wayback/available?" + urllib.parse.urlencode({"url": url})
    snap = None
    for wait in (0, 15, 45):
        time.sleep(wait)
        try:
            with urllib.request.urlopen(urllib.request.Request(api, headers={"User-Agent": "edo-receipts/1.0"}), timeout=30) as r:
                snap = json.loads(r.read()).get("archived_snapshots", {}).get("closest")
            break
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            print(f"Wayback rate limit (429); waiting {wait or 15} s before retrying")
    if not snap:
        raise SystemExit("no Wayback snapshot for this URL (or still rate-limited: try again in a few minutes)")
    ts = snap["timestamp"]
    out = snap["url"].replace(f"/web/{ts}/", f"/web/{ts}if_/")
    cache[url] = out
    json.dump(cache, open(SNAP_CACHE, "w", encoding="utf-8"), indent=0)
    return out


def main(a):
    if len(a) < 2 or "--out" not in a:
        print(__doc__)
        return 1
    url = a[1]
    phrases = [a[i + 1] for i, x in enumerate(a) if x == "--phrase"]
    hide = [a[i + 1] for i, x in enumerate(a) if x == "--hide"]
    css = HIDE_CSS + "".join(f"\n{sel} {{ display: none !important; }}" for sel in hide)
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    out = opt("--out")
    scale = float(opt("--scale", 1))
    wait = float(opt("--wait", 2.5))
    target = newest_snapshot(url) if "--wayback" in a else url
    with sync_playwright() as p:
        br = p.chromium.launch()
        # archived pages run their original paywall/redirect scripts and bounce to the live site: load them (and
        # --nojs live pages) with page scripts off; server-rendered article text survives, our measuring JS still runs
        ctx = br.new_context(viewport={"width": 1440, "height": 1080}, device_scale_factor=scale,
                             java_script_enabled=not ("--wayback" in a or "--nojs" in a),
                             user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36")
        pg = ctx.new_page()
        resp = pg.goto(target, wait_until="domcontentloaded", timeout=60000)
        time.sleep(wait)
        title = (pg.title() or "").lower()
        if (resp and resp.status >= 400) or any(k in title for k in ("not found", "404", "access denied", "just a moment")):
            br.close()
            if "--wayback" not in a:
                print(f"page failed (HTTP {resp.status if resp else '?'}, title {title!r}); retrying the newest Wayback snapshot")
                return main(a + ["--wayback"])
            raise SystemExit(f"Wayback snapshot also failed (HTTP {resp.status if resp else '?'}, title {title!r})")
        # inject CSS through evaluate: add_style_tag waits for a load event that never fires with page scripts off
        pg.evaluate("(css) => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }", css)
        found = pg.evaluate(FIND_JS, {"phrases": phrases, "scroll": True}) if phrases else []
        if phrases and not any(f.get("found") for f in found) and "--wayback" not in a:
            # metered paywalls truncate the body on repeat visits; the archived copy usually has the full text
            br.close()
            print("phrase not on the live page (paywall or edit?); retrying the newest Wayback snapshot")
            return main(a + ["--wayback"])
        time.sleep(0.8)  # lazy images and late overlays (subscribe bars, chat bubbles) arrive after the scroll
        # Anything that changes layout must happen BEFORE the final measurement: hiding a sticky header shifts the page
        # up by its height (a 240 px box offset in testing). Order: hide → settle → scroll+measure → lines → screenshot.
        pg.evaluate("""() => { for (const el of document.querySelectorAll('body *')) { const s = getComputedStyle(el);
          if ((s.position === 'fixed' || s.position === 'sticky') && el.offsetHeight > 0) el.style.setProperty('display','none','important'); } }""")
        time.sleep(0.4)
        if phrases:
            found = pg.evaluate(FIND_JS, {"phrases": phrases, "scroll": True})
            time.sleep(0.3)
        scroll = 0
        # every visible text line in the frame (for looks that redact, dim or re-typeset the page around the phrase)
        lines = pg.evaluate(LINES_JS)
        meta_page = pg.evaluate(META_JS)
        pg.screenshot(path=out)  # the viewport is exactly 1440x1080 (clip would be page-relative and ignore the scroll)
        for attempt in range(3):
            # proof must match its boxes: re-measure with no scroll; if anything moved (late layout, smooth scroll
            # the CSS missed), wait, re-measure and re-shoot
            if not phrases:
                break
            check = pg.evaluate(FIND_JS, {"phrases": phrases, "scroll": False})
            moved = any(abs(a["y"] - b["y"]) > 3 or abs(a["x"] - b["x"]) > 3
                        for fa, fb in zip(found, check) if fa.get("rects") and fb.get("rects")
                        for a, b in zip(fa["rects"], fb["rects"]))
            if not moved:
                break
            print(f"page moved after measuring (attempt {attempt + 1}); settling and re-shooting")
            time.sleep(1.0)
            found = pg.evaluate(FIND_JS, {"phrases": phrases, "scroll": False})
            lines = pg.evaluate(LINES_JS)
            pg.screenshot(path=out)
        final_url = pg.url
        br.close()
    boxes = []
    for f in found:
        if not f.get("found"):
            print(f"NOT FOUND on the page: {f['phrase']!r} (check exact wording, or try --wayback)")
            continue
        if not f["rects"]:
            print(f"found only in hidden text (menu, collapsed section): {f['phrase']!r}; pick another occurrence or open that section")
            continue
        for r in f["rects"]:
            y = r["y"] - scroll
            if 0 <= y <= 1080:
                boxes.append({"phrase": f["phrase"], "x": round(r["x"]), "y": round(y), "w": round(r["w"]), "h": round(r["h"])})
    quotes = [{"phrase": f["phrase"], "exact": f.get("exact"), "sentence": f.get("sentence")} for f in found if f.get("found")]
    meta = {"url": url, "final_url": final_url, "boxes": boxes, "quotes": quotes, "taken": time.strftime("%Y-%m-%d %H:%M"),
            "source": meta_page, "lines": lines}
    json.dump(meta, open(out + ".json", "w", encoding="utf-8"), indent=1)
    print(json.dumps(meta, indent=1))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
