"""Fetch the real logo of every named company: Wikidata P154 (logo image) → Commons file → 1440-px PNG render.

  python -I logos.py <reel_dir> "Samsung Electronics" "SK Hynix" "Micron Technology" [--width 1440]

Writes 04-visuals/logos/<Name>.png (transparent PNG rendered by Commons from the SVG), <Name>.json (source file,
licence) and logos/sheet.jpg (all logos on grey, to check them at a glance). A company without P154 falls back to a
Commons search "<name> logo" filemime:svg (check the sheet: the fallback can pick a sub-brand or an old logo).
Trademark use is editorial: show the logo to identify the company; don't alter it or imply sponsorship.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

UA = {"User-Agent": "edo-reel-tool/1.0 (personal research script)"}


def get(url, tries=5):
    import time
    import urllib.error
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
            time.sleep(0.6)  # Wikimedia rate-limits bursts from scripts (429 seen on the first run)
            return data
        except urllib.error.HTTPError as e:
            if e.code != 429 or k == tries - 1:
                raise
            time.sleep(int(e.headers.get("Retry-After") or 0) or 4 * (k + 1))


def api(base, **p):
    p["format"] = "json"
    return json.loads(get(base + "?" + urllib.parse.urlencode(p)))


def wikidata_logo(name):
    s = api("https://www.wikidata.org/w/api.php", action="wbsearchentities", search=name, language="en", type="item", limit=5)
    for hit in s.get("search", []):
        e = api("https://www.wikidata.org/w/api.php", action="wbgetclaims", entity=hit["id"], property="P154")
        claims = e.get("claims", {}).get("P154", [])
        # prefer the current logo: a claim without an end time (P582), preferred rank first
        claims.sort(key=lambda c: (c.get("rank") != "preferred", "P582" in c.get("qualifiers", {})))
        for c in claims:
            v = c["mainsnak"].get("datavalue", {}).get("value")
            if v:
                return "File:" + v, hit.get("label", ""), hit.get("description", "")
    return None, "", ""


def commons_search(name):
    r = api("https://commons.wikimedia.org/w/api.php", action="query", list="search", srnamespace=6, srlimit=5,
            srsearch=f"{name} logo filemime:svg")
    hits = r.get("query", {}).get("search", [])
    return hits[0]["title"] if hits else None


def render(title, width):
    r = api("https://commons.wikimedia.org/w/api.php", action="query", titles=title, prop="imageinfo",
            iiprop="url|mime|extmetadata", iiurlwidth=width,
            iiextmetadatafilter="LicenseShortName|Artist|AttributionRequired")
    page = next(iter(r["query"]["pages"].values()))
    ii = (page.get("imageinfo") or [None])[0]
    if not ii:
        return None, {}
    meta = {k: v.get("value") for k, v in (ii.get("extmetadata") or {}).items()}
    return ii.get("thumburl") or ii["url"], {"file": title, "url": ii["url"], "mime": ii.get("mime"), **meta}


def main(a):
    if len(a) < 3:
        print(__doc__)
        return 1
    reel = a[1]
    width = int(a[a.index("--width") + 1]) if "--width" in a else 1440
    names = [x for i, x in enumerate(a[2:], 2) if not x.startswith("--") and a[i - 1] != "--width"]
    out = os.path.join(reel, "04-visuals", "logos")
    os.makedirs(out, exist_ok=True)
    made = []
    for n in names:
        title, label, desc = wikidata_logo(n)
        how = f"Wikidata P154 ({label}: {desc})"
        if not title:
            title, how = commons_search(n), "Commons search (check it)"
        if not title:
            print(f"{n}: no logo found; try the company's brand/press page")
            continue
        url, meta = render(title, width)
        if not url:
            print(f"{n}: {title} has no image info")
            continue
        safe = "".join(ch if ch.isalnum() or ch in " -_" else "_" for ch in n).strip()
        png = os.path.join(out, safe + ".png")
        open(png, "wb").write(get(url))
        json.dump({"name": n, "how": how, **meta}, open(os.path.join(out, safe + ".json"), "w", encoding="utf-8"), indent=1)
        made.append(png)
        print(f"{n}: {title} via {how} · {meta.get('LicenseShortName', '?')} → {png}")
    if made:
        import cv2
        import numpy as np
        tiles = []
        for p in made:
            im = cv2.imread(p, cv2.IMREAD_UNCHANGED)
            if im is None:
                continue
            if im.ndim == 3 and im.shape[2] == 4:  # composite on mid grey so black and white logos both show
                al = im[:, :, 3:4] / 255.0
                im = (im[:, :, :3] * al + 128 * (1 - al)).astype(np.uint8)
            elif im.ndim == 2:
                im = cv2.cvtColor(im, cv2.COLOR_GRAY2BGR)
            h, w = im.shape[:2]
            k = min(560 / w, 200 / h)
            im = cv2.resize(im, (max(1, int(w * k)), max(1, int(h * k))))
            tile = np.full((240, 600, 3), 128, np.uint8)
            y, x = (240 - im.shape[0]) // 2, (600 - im.shape[1]) // 2
            tile[y:y + im.shape[0], x:x + im.shape[1]] = im
            cv2.putText(tile, os.path.basename(p)[:40], (8, 232), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
            tiles.append(tile)
        rows = [np.hstack(tiles[i:i + 3] + [np.full((240, 600, 3), 60, np.uint8)] * (3 - len(tiles[i:i + 3])))
                for i in range(0, len(tiles), 3)]
        cv2.imwrite(os.path.join(out, "sheet.jpg"), np.vstack(rows))
        print("sheet →", os.path.join(out, "sheet.jpg"))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
