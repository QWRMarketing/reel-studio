# Sources: free visuals for edo-style reels

Where to get each kind of edo shot (real people, press photos, news clips, headlines, film-scene metaphors, period
film, logos, money/boardroom stock) for free or under a public-domain/CC licence, how to fetch it from a script, and
what blocks you. Checked live on **2026-11-06**. "verified" = tested today with curl/yt-dlp or read on the official docs
page. "unverified" = docs could not be read or nothing was tested; check before relying on it.

## 0. Licence classes (decide before downloading)

| Class | Examples | Use in a monetised reel? | Bookkeeping |
|---|---|---|---|
| Public domain / CC0 / PDM / US federal work | NASA, FedFlix/Destockd, Universal Newsreel, White House Flickr (PDM), IA items marked CC0 | Yes | Log the source; credit optional |
| Stock licence, no credit | Pexels, Pixabay, Coverr, Mixkit **Free** License, Unsplash | Yes. No implied endorsement; no brands on merch | Log the source. Identifiable people never in a bad light |
| CC BY 2.0/4.0 | TechCrunch, Web Summit, Collision and Jurvetson Flickr; many Commons files | Yes | Caption credit: "Photo: Author / Source, CC BY 2.0" plus a link (TASL) |
| CC BY-SA | Gage Skidmore, Commons "own work", Open Images newsreels | Caution: prefer a BY twin | Credit plus licence. Whether SA reaches the whole reel is untested (unverified), so flag it in LOG.md |
| NC / ND | World Economic Forum (BY-NC-SA), Fortune Brainstorm (BY-NC-ND), C-SPAN (NC) | **No.** ND also forbids crop/grade | Skip |
| Free with mandatory credit | Vecteezy Free, Videvo/Freepik/Magnific free | Only with credit. Vecteezy caps video budgets at $1,000 | Credit line |
| Editorial / unlicensed ("receipts") | Getty, AP, Reuters, British Pathé, news clips, film scenes, press kits | Only as commentary the user approves clip by clip, with the fair-use reason logged | `RECEIPTS.md` + LOG.md |

## 1. Tools already on this machine (reuse them; don't rewrite)

Run from `.\engine`. Output goes to `public/projects/<slug>/`. Python is
`.venv/Scripts/python.exe -I`.

| Tool | Covers | CLI |
|---|---|---|
| `tools/destockd.mjs` | **Destockd** (the "destocked" the user meant): CLIP visual search over 41k+ shots cut from FedFlix (US-government films on IA) | `find "<what is on screen>" [--n 12] [--color bw\|color]` saves keyframes, `sheet.jpg` and `results.json`. `get "<film>" <shot> <name> [--from s] [--to s]` writes `stock/<name>.mp4` (bars cropped, 1920x1080, 25 fps, no audio) and a CREDITS line |
| `tools/archive.mjs` | Internet Archive movies (Prelinger, FedFlix, newsreels) | `find "<q>" [--collection prelinger] [--n 12]` makes a thumbnail sheet. `get <identifier> <from>-<to> <name>` seeks over HTTP, so only the window downloads |
| `tools/stock.mjs` | Mixkit (scraped), Pexels, Pixabay, Commons, IA, NASA | `search "<q>" [--src mixkit,pexels,pixabay,commons,archive,nasa] [--type video\|image] [--n 8]` writes `stock/candidates.json`. `get <index\|id> <name>` writes the file, `<name>.json` and a CREDITS.md line |
| `tools/stock-rank.py` | CLIP ViT-B/32 ranking of `candidates.json` thumbnails or a folder of clips | `stock-rank.py <candidates.json\|folder> "<need>" ["<alt>"] [--top 8]`. Below 0.20 is off-topic, 0.24+ is on it |
| `tools/receipts.mjs` | yt-dlp receipts. Nothing downloads until the user approves | `find "<q>" [--n 8] [--cc]` appends PROPOSED rows to RECEIPTS.md. `get <url> <from>-<to> <name> [--audio] [--fps 30]` downloads the section (≤1080p), crops letterbox and conforms (portrait stays 1080x1920) |
| `tools/openverse.mjs` | Openverse **audio only** (SFX/music; CC0/PDM/BY) | `search "<q>" [--music]`, `get <#> <name>` |
| `tools/cutout.py` | rembg BiRefNet cut-outs (GPU) | `cutout.py in.jpg out.png [--frame-size]` |
| `tools/yt_storyboard.py`, `scout/sb.mjs`, `lay.mjs` | Audition YouTube videos from storyboard tiles without downloading them | `yt_storyboard.py <out_dir> <url>...` |
| `~/.claude/skills/docu-reel/references/sourcing.md` | Routing rules: receipts need approval, Artlist is manual, licence ledger, conform | (read it) |

Environment (verified): yt-dlp 2026.08.19 and Deno (its YouTube JS runtime) are on PATH. The Python env has opencv 5.0
(`FaceDetectorYN`), torch/torchvision, CLIP, scenedetect, playwright and `shot-scraper.exe`. **Not installed:**
tesseract, rapidocr, easyocr, mediapipe, ultralytics. `PEXELS_API_KEY`/`PIXABAY_API_KEY` are **unset**, so those
searchers silently return `[]`.

**Known issues in the tools (found 2026-11-06):**
1. `stock.mjs` Pexels calls `api.pexels.com/videos/search`, which the docs mark deprecated; use `/v1/videos/search`.
   `size=large` means 4K only, so few hits come back; `size=medium` (Full HD) is enough.
2. Mixkit:
   - Newer clips return **403** on `<id>-1080.mp4`. Their free rendition is 720p (4K is sold through Envato), and
     `stock.mjs` falls back to 720 silently, which fails the HD gate.
   - Some clips carry the **Restricted License** (personal use only; page shows `data-license="videoRestricted"`), but
     `stock.mjs` labels every clip Free.
3. `archive.mjs` credit line: in `licenseurl ?? rights ?? (...).includes('prelinger') ? 'public domain…' : 'see item'`,
   `?:` binds looser than `??`. So **any** item with a licenseurl or rights value is logged "public domain (Prelinger
   Archives)". Fix with parentheses.
4. `archive.mjs` skips `.m4v`/`.mpeg` originals (it only reads mp4/mpeg4/ogv/mov), which often carry 3–4x the bitrate.
5. `stock.mjs` Commons search lacks `filew:>1600`. Its User-Agent also lacks the contact URL/email Wikimedia asks for.
6. `sourcing.md` routes gaps to Coverr, but `stock.mjs` has no Coverr searcher.
7. All tools conform to **1920x1080 at 25 fps**; edo is **1440x1080 at 30 fps**. Pass `--fps 30` to `receipts.mjs`.
   For the other tools, re-conform and check the 4:3 crop (§9).

**Fixed 2026-11-06 (issues 1, 2, 3, 7, and the silent missing-key case; 4, 5, 6 still open).** Each fix was tested
with real searches/downloads (small clips into a scratch folder). Shared helpers are in the new `tools/sourcing-lib.mjs`.
- **Licences (`archive.mjs`, and the `archive` source in `stock.mjs`):** the label now comes only from the item's own
  `licenseurl`, then `rights`. It says public domain only for a CC PD dedication, CC0 or PDM URL, or a rights field
  that just says "Public Domain". CC licences are named, with NC/ND flagged as not for monetised use. Prelinger
  membership is no longer treated as a licence: Prelinger's FAQ says many of its films are **not** public domain, and
  items without a licence now read "NOT confirmed public domain". `get` warns when a clip is not confirmed PD.
  Re-check old CREDITS.md lines: all 8 sample items (CC BY, CC BY-NC-ND, copyright notices) used to come out as
  "public domain (Prelinger)".
- **Pexels (`stock.mjs`):** now calls `/v1/videos/search` with `size=medium`. The parser follows the documented v1
  shape: it skips `hls` files (null width), takes the smallest mp4 at least 1080 tall, else the largest, and errors
  clearly on an unexpected response. This was tested against a stub of the documented shape; no key was set, so the
  live API was not called.
- **Mixkit (`stock.mjs`):** `search` reads each clip's licence from its own page (JSON-LD `copyrightNotice` or
  `data-license`). The JSON-LD `license` URL says Free even on Restricted clips, so it is ignored. `search` also checks
  whether 1080 returns 403. Results show `1080p` or `720p (1080 not free: 403)`, and Free or **RESTRICTED (personal
  use only)**. `get` re-checks live, probes the real WxH into `<name>.json` and CREDITS.md, and warns on Restricted,
  on <1080p and on any 1080→720 fallback. On "money", 3 of the 5 top clips were Restricted and 720-only.
- **Missing keys:** an unset `PEXELS_API_KEY` or `PIXABAY_API_KEY` now prints one line on stderr naming the variable,
  and that source is skipped. Keys are never asked for or stored.
- **`--format edo`** (1440x1080 @30 fps) on `archive.mjs get`, `destockd.mjs get` and `receipts.mjs get`. Without the
  flag the output stays 1920x1080 @25. `receipts.mjs --fps` still overrides the rate, and portrait sources stay
  1080x1920. `stock.mjs` doesn't conform (it saves files as downloaded). `artlist.mjs`/`artlist-lib.mjs` still
  conform to 1920x1080 @25 only.

## 2. Video stock (money, trading floors, boardrooms, offices, cities)

**Pexels** (verified docs): modern trading screens, offices, handshakes, generic people.
- API: `GET https://api.pexels.com/v1/videos/search?query=stock%20trader%20screens&orientation=landscape&size=medium&per_page=80`
  (photos: `/v1/search`), header `Authorization: $PEXELS_API_KEY`.
- Limits: 200 requests/h and 20k/month. `X-Ratelimit-*` headers come only on 2xx responses.
- Download: from `video_files[]`, pick the mp4 with `height>=1080` (up to 4K) and skip `hls` entries (null size).
  Photos: `src.original` (full size).
- Licence: commercial OK, no credit. Don't show identifiable people in a bad light or imply endorsement.

**Pixabay** (docs returned 429 today; partly unverified).
- API: `https://pixabay.com/api/videos/?key=$PIXABAY_API_KEY&q=wall+street&per_page=50` (images: `/api/?…&image_type=photo`).
- Limits: about 100 requests per 60 s per key. Cache for 24 h, don't hotlink, at most 500 hits per query.
- Download: `hits[].videos.{large,medium,small,tiny}.url`. `large` is empty when missing; video goes up to 4K (unverified).
- **Image API `largeImageURL` is capped at 1280 px**, which fails the stills gate. `fullHDURL`/`imageURL` need approved
  full API access.
- Licence: commercial OK, no credit. No trademarks on goods, no standalone resale.

**Coverr** (verified docs).
- API: `GET https://api.coverr.co/videos?query=office&page=0&page_size=20&urls=true`, header `x-api-key: $COVERR_API_KEY`.
  Ask team@coverr.co for a key.
- Download: `urls.mp4_download` is a signed URL with no expiry. `max_width`/`max_height` give the size (e.g. 2048x1152).
  You **must** `PATCH /videos/:id/stats/downloads` for each download.
- Licence: commercial OK, no credit. Demo-tier API apps must credit Coverr. No AI training, no bulk download. Visible
  brands aren't licensed. Vertical and premium items need the Plus plan.

**Mixkit** (verified by testing).
- Search: no API. Scrape `mixkit.co/free-stock-video/discover/<slug>/` (it redirects to `/free-stock-video/<slug>/`).
- Download: `assets.mixkit.co/videos/<id>/<id>-{720,1080}.mp4`. Old ids serve 1080, new ids 720 only;
  `/free-stock-video/download/<id>/` lists the free rendition.
- Licence: **Free License** = commercial OK with no credit; **Restricted** = personal only. Check each clip page.

**Vecteezy Free** (licence page verified): `https://www.vecteezy.com/free-videos/<query>`.
- Attribution is required, video projects are capped at a $1,000 budget, and "Editorial Use Only" items are not for
  promotion.
- The API is enterprise only (unverified). Use it last.

**Videvo** now **301-redirects to freepik.com/videos**. Freepik was rebranded **Magnific** in April 2026; it gives
scripts a 403, and free items need a credit. Manual, last resort. **Dissolve**: `/free` redirects to the paid homepage;
no free tier found.

**Destockd** (verified): period offices, factories, labs, crowds, government, 1940s–90s newsreel B&W. Undocumented API
used by `destockd.mjs`:
- `GET https://www.destockd.com/api/search?q=typewriter%20office&count=24` returns
  `results[{film, shot, keyframe, clip, preview, color_type, score}]`.
- `GET /api/shot/<film>/<shot>` returns `archive_url`, `national_archives_url` and `prev_shot`/`next_shot` (to extend a
  shot).
- Clips are 1920x1080 H.264 at 23.976 fps. The FedFlix source tested was **CC0**.
- The "1080" is nominal; real detail is often SD (sharpness 56 in our test), so gate it as archival. The FAQ is
  JS-rendered, so "no attribution needed" is unverified. Government films can contain third-party material.

## 3. Archival and public-domain film

**Internet Archive** (verified): Prelinger (10,461 items), FedFlix, Universal Newsreel (PD), home movies.
- Search: `https://archive.org/advancedsearch.php?q=(stock%20exchange)%20AND%20mediatype:movies%20AND%20collection:prelinger&fl[]=identifier&fl[]=title&fl[]=year&fl[]=licenseurl&rows=50&output=json`.
  CLI: `ia search …` / `ia download <id> --glob="*.m4v"` (`pip install internetarchive`).
- Item: `https://archive.org/metadata/<id>` lists `files[]` with `{name, format, source, width, height, size}`.
- **Best file:** largest `width`, then `source:"original"` (`MPEG2 .mpeg`, `MPEG4 .mp4/.m4v`, `HiRes MPEG4`), then
  `h.264 IA` (`.ia.mp4`), `h.264`, `512Kb MPEG4`, `Ogg Video`.
  - Most Prelinger files are 640x480 or 854x480; newer uploads of a title are usually the better copy.
  - Fetch `https://archive.org/download/<id>/<file>` with ffmpeg `-ss` before `-i` to pull only the window.
- Many items ship `*.asr.srt` auto-transcripts you can grep for spoken lines.
- Licence: in a 500-item Prelinger sample, 408 had **no licenseurl** and 92 had `licenses/publicdomain/`. IA says to
  reuse per the licence on each item page. Getty sells the same titles with indemnity. Music may not be PD, so strip the
  audio.

**British Pathé, AP Archive, British Movietone** (YouTube `@britishpathe`, `@APArchive`): previews only.
- Reuse needs a paid licence (licensing@britishpathe.com, AP Archive sales). britishpathe.com gives scripts a
  Cloudflare challenge.
- Use them only as approved receipts, or find the PD twin: Universal Newsreel on IA/Destockd, NARA, NASA.

**Library of Congress** (limits verified).
- API: `https://www.loc.gov/photos/?q=stock+exchange&fa=online-format:image&fo=json` (film: `/film-and-videos/`; full
  item: `<item>?fo=json&at=item,resources`).
- No key. JSON is limited to 20/min (1 h block), `tile.loc.gov` media to 150/min.
- **Today www.loc.gov returned 403 `cf-mitigated: challenge` to curl and WebFetch**; `tile.loc.gov` media downloaded
  fine. Search in the Browser pane, then fetch media URLs. Check `rights_advisory`.

**US National Archives** (key requirement verified).
- API: `GET https://catalog.archives.gov/api/v2/records/search?q=computer&typeOfMaterials=Moving%20Images&availableOnline=true&limit=20`,
  header `x-api-key: $NARA_API_KEY`. Get a key by emailing Catalog_API@nara.gov.
- Limit: 10k queries/month, then the key is blocked until the 1st. Without a key you get SPA HTML. Destockd and IA
  FedFlix already mirror NARA films.

**NASA Image and Video Library** (verified, no key): space, mission control, 1960s computing.
- Search: `https://images-api.nasa.gov/search?q=mission%20control&media_type=video&year_start=1960&year_end=1975`.
- Files: `/asset/<nasa_id>` lists `~orig.mp4` (can be GBs), `~large.mp4`, `.vtt` and `~orig.jpg`.
- Generally not copyrighted, but no NASA insignia or implied endorsement. Check `metadata.json` for third-party credits.

**Europeana** (verified).
- API: `https://api.europeana.eu/record/v2/search.json?wskey=$EUROPEANA_API_KEY&query=computer&reusability=open&media=true&qf=TYPE:VIDEO&rows=50`.
- `api2demo` works for tests; a personal key is free with an account.
- `rights[]` is the licence URL and `edmIsShownBy[]` the media. `reusability=open` still admits **BY-SA**, so filter on
  `rights`.

**EYE / Open Images (openbeelden.nl)**: Polygoon newsreels, mostly CC BY-SA, OAI-PMH at `/feeds/oai/`. **Unreachable
from this machine and WebFetch today**, which also breaks its media links in Europeana. Look for the same newsreel on
Commons.

**Public Domain Review** (`publicdomainreview.org/collections/`): a curated index that links out to IA, LoC and Commons.
No API. Use it for ideas; download from the linked source under that source's rights label.

**Commons video** (verified): search with `list=search&srnamespace=6&srsearch=steve%20wozniak%20filetype:video`.
`prop=videoinfo&viprop=url|size|derivatives` gives the original plus transcodes (`…webm.1080p.vp9.webm`).

## 4. Real people, founders, press photos

**Wikidata, then Commons** (verified): the first stop for any named person or company.
1. `https://www.wikidata.org/w/api.php?action=wbgetentities&sites=enwiki&titles=Jensen_Huang&props=claims&format=json`
   gives `P18` (portrait file), `P373` (Commons category) and, for companies, `P154` (logo).
2. `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=20&gsrsearch=Jensen%20Huang%20filetype:bitmap%20filew:%3E1600&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1920&iiextmetadatafilter=Artist|LicenseShortName|LicenseUrl|AttributionRequired|Restrictions|DateTimeOriginal`.
   You can also search `incategory:"<P373>"`.
3. Fields:
   - `imageinfo[0].url` is the **original**; `thumburl` (host `thumb.wikimedia.org`) is resized. Strip the
     `?utm_source=…` suffix.
   - Credit = `Artist` (HTML stripped) + `LicenseShortName`. Read `AttributionRequired`; licences such as `GODL-India`
     exist.
   - `Restrictions: personality` means editorial use only, never an endorsement.
4. No key. Send `User-Agent: edo-sourcing/1.0 (<url or email>)` (enforced since late 2025) and make requests one at a
   time. Thumbnails come only in steps 20/40/60/120/250/330/500/960/1280/1920/3840; off-step widths are rate-limited
   hard since early 2026.

**Flickr CC accounts** (licences verified through Openverse's index today).

| Account | Licence | Use |
|---|---|---|
| TechCrunch, Web Summit, Collision Conf, Steve Jurvetson, Heisenberg Media, JD Lasica, Kevin Krejci; LeWeb (mostly) | CC BY 2.0 | Yes, with credit |
| Gage Skidmore / The White House | CC BY-SA 2.0 / PDM 1.0 | Caution / Yes |
| World Economic Forum / Fortune Brainstorm TECH | **BY-NC-SA / BY-NC-ND** | No |
| NASA HQ PHOTO | Mostly NC-ND on Flickr | Use the images.nasa.gov copy |

- API keys: **new Flickr API keys need a Pro account** (official help page). With a key:
  `flickr.photos.search&license=4,7,8,9,10,11&extras=url_o,license,owner_name`.
  License ids: 4=BY 2.0, 5=BY-SA, 7=no known restrictions, 8=US Gov, 9=CC0, 10=PDM, 11=BY 4.0.
- Without a key: find the photo via Openverse, then open `https://www.flickr.com/photos/<owner>/<id>/sizes/o/` and read
  the `live.staticflickr.com/..._o.jpg` URL (worked today when downloads are allowed). Many are on Commons at full size.

**Openverse images** (verified).
- API: `https://api.openverse.org/v1/images/?q=steve%20jobs&license_type=commercial,modification&page_size=20`
  (`&creator=TechCrunch&source=flickr` to narrow).
- Anonymous limits: 20/min, **200/day**, `page_size` ≤ 20, about 240 results per query. Register at
  `/v1/auth_tokens/register/` for more (unverified).
- `url` is often Flickr `_b` (1024 px) or `_m` (240 px), so fetch the original as above. `attribution` is a ready-made
  credit.

**Company newsrooms / press kits** (`/newsroom`, `/press`, `/media-kit`, e.g. `nvidianews.nvidia.com`): HD executive
portraits, products, HQ. Terms are usually editorial/news use, sometimes with a "Courtesy of X" credit (varies by site,
unverified). Treat them as receipts, never in ads; save the page URL and its terms.

**US government**: hearing videos the Senate/House committees publish (their sites or YouTube) are federal works,
public domain under 17 U.S.C. §105 (not checked per video). C-SPAN's copy of the same hearing is **non-commercial**.

**Unsplash** (verified docs): generic people, offices, cities.
- API: `GET https://api.unsplash.com/search/photos?query=boardroom&orientation=landscape&per_page=30`, header
  `Authorization: Client-ID $UNSPLASH_ACCESS_KEY`. Limits: 50/h demo, 1,000/h production.
- Size it from `urls.raw` + `&w=2400`. You **must** GET `links.download_location` for each download. Commercial OK.

## 5. Logos (trademark use stays editorial: identify the company; don't alter it or imply sponsorship)

1. **Commons SVG via Wikidata `P154`** (e.g. `NVIDIA logo.svg`; search `filemime:svg`, verified). Fetch `url`, or a
   PNG via `iiurlwidth=1920`. Many corporate marks are only non-free files on en.wikipedia.
2. **Company brand or press pages**: official SVG/PNG plus usage rules.
3. **Simple Icons** (verified): `https://cdn.simpleicons.org/<slug>[/<hex|white>]`. Monochrome single-path icons, not
   colour wordmarks. The project is CC0, but check each icon's own licence and guidelines.
4. **Brandfetch Logo Link** (`cdn.brandfetch.io/domain/<domain>?c=$BRANDFETCH_CLIENT_ID`): free to 1M requests/month,
   but **programmatic image access is forbidden** (`<img>` embedding only). Not for this pipeline.

## 6. Headlines and post receipts

- **Screenshot**:
  `shot-scraper.exe "<url>" -s "h1" -p 40 -w 1440 --retina --wait 1500 -j "document.querySelectorAll('[id*=consent],[class*=cookie],[class*=paywall]').forEach(e=>e.remove())" -o headline.png`.
  `--selector-all` captures several elements, `-i` lets you close popups by hand, `--user-agent` helps if blocked.
- **Wayback** (verified; paywalled, changed or deleted pages):
  - Closest copy: `https://archive.org/wayback/available?url=<url>&timestamp=20120410`.
  - All captures: `https://web.archive.org/cdx/search/cdx?url=<url>&output=json&filter=statuscode:200&limit=20`.
  - Shoot `https://web.archive.org/web/<ts>/<url>` with `-j "document.getElementById('wm-ipp-base')?.remove()"`. The
    timestamp also proves the date.
- **X posts** (verified): `curl -L "https://publish.twitter.com/oembed?url=https://x.com/<user>/status/<id>"` returns
  `author_name` and the `html` blockquote. Render it locally and screenshot it, or rebuild it as a `card`.
- Log the outlet, date and URL in FACTS.md. The headline must say what the voiceover says.

## 7. Film/TV scenes as metaphors

- **Legal reality**: copyrighted. US fair use is a case-by-case, 4-factor test. A 1–2 s clip under commentary is more
  defensible; a pure metaphor (not about the film) is the weakest case. Not legal advice.
- Expect Meta Rights Manager / Content ID matches (mute or block). **Mute the film audio** unless the line is the point,
  keep it ≤2 s, crop/grade it and cover it with our subtitle. The user approves every clip.
- **Where**: YouTube `@MOVIECLIPS` is active and uploads in 4K (verified), plus studio channels and trailers. Use
  `receipts.mjs find "<movie> <scene>"`.
- **Find a scene by its quote:**

| Site | Status today | Notes |
|---|---|---|
| clip.cafe | Works with curl | `https://clip.cafe/s/<query-with-dashes>/` lists `<movie-year>/<line>/` pages. HD downloads are PRO |
| yarn (`getyarn.io`, `yarn.co`) | Cloudflare challenge for scripts | Browser pane only |
| playphrase.me / quodb.com | Reachable, JS apps | Movie + timestamp display unverified |
| OpenSubtitles REST | Needs an `Api-Key` header (403 without) | `api.opensubtitles.com/api/v1/subtitles?query=…`. Grep the .srt to find the film timestamp |

- **Cut only the seconds**: `yt-dlp -f "bv*[height<=2160]+ba/b" --download-sections "*1:02:13.5-1:02:15.5" --force-keyframes-at-cuts --merge-output-format mp4 -o scene.mp4 <url>`.
  `receipts.mjs get` does the same, capped at 1080p. A 4.5 s section took 3.4 s in our test.

## 8. Podcast/interview clips of the person saying the line

1. **Timestamp from subtitles**:
   `yt-dlp --skip-download --write-auto-subs --write-subs --sub-langs "en.*,en" --sub-format vtt -o X <url>`, then
   `grep -n -i -B2 "stay hungry" X*.vtt`. Auto-subs repeat rolling lines, so take the **first** cue start. Verified:
   the Jobs Stanford line is at 14:13.47.
2. **Find which video has the line**:
   - **Filmot** (filmot.com): YouTube subtitle full-text search; quote the phrase. Captcha for scripts, so use the browser.
   - **podscripts.co**: 1M+ episodes with timestamps (reachable).
   - **Listen Notes**: API key needed; Cloudflare for scripts; transcript coverage unverified.
   - IA `*.asr.srt` files; YouTube's CC filter via `receipts.mjs find "<q>" --cc`.
3. **Download only the window** ±0.5 s with `--download-sections`, keeping `--audio`. Check the max size with `yt-dlp -F`
   first: old famous uploads can be tiny (Stanford talk: **320x240**). Look for a remaster, or use it as a soft receipt.
4. **Interview channels** (all live; copyrighted, so approved receipts): `@ycombinator`, `@StanfordGSB`, `@lexfridman`, `@CNBC`, `@BloombergOriginals`, `@TED`.

## 9. Quality gates (automatable; run on every candidate before it reaches the contact sheet)

| Gate | Rule | Tool |
|---|---|---|
| Resolution, video | Stock: short side ≥1080. Archival: ≥480, labelled "soft". Reject 720p stock | `ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 f.mp4` |
| Resolution, still | The 4:3 crop must hold 1440x1080: `min(w, h*4/3) >= 1440 and min(h, w*3/4) >= 1080`. Ken Burns needs ×1.25 (1800x1350). A collage tile or cut-out needs a long side ≥1000 | PIL |
| Real detail | Variance of Laplacian at 1080 short side: ≥100 live action, ≥40 archival. Upscaled "1080" Destockd scored 56. Flat or dark graphics score low (a Mixkit chart scored 3.4), so rank those relative to each other, not by threshold | cv2 |
| Watermark / stock preview | OCR 3 frames. Reject text containing shutterstock/getty/istock/alamy/pond5/storyblocks/dreamstime/adobe stock/123rf/depositphotos | rapidocr (pip, CPU, Windows; verified) |
| Burned captions | Text in the lower 40 % on every sampled frame: reject or punch in. Keep news lower-thirds on a *receipt*; they are the proof | rapidocr |
| Exactly one person | torchvision `fasterrcnn_mobilenet_v3_large_fpn` (BSD, CPU, installed): COCO class 1, score >0.6, box >2 % of frame, count == 1 on all frames. Faces: OpenCV YuNet (`models/face_detection_yunet_2023mar.onnx`, present). Also CPU-capable: mediapipe 1.2.2 (Windows wheels, Tasks API) and ultralytics YOLO (**AGPL-3.0**). Tesseract needs a separate Windows installer | cv2, torchvision |
| 4:3 crop safety | For sources wider than 4:3, face boxes must lie in x ∈ [(w−4h/3)/2, w−(w−4h/3)/2] (240–1680 on 1920x1080); otherwise set a pan offset. Eyes above y≈0.45: edo subtitles sit at y=0.5, ~42 % wide (`templates-edo.mjs` SUB) | YuNet boxes |
| Letterbox / interlace / black / cuts | `cropdetect` (in the tools). `-vf idet -f null -`: if TFF+BFF > progressive, `bwdif`. `blackdetect=d=0.2`. Cuts inside a stock clip: `scenedetect -i f.mp4 detect-adaptive list-scenes` | ffmpeg, scenedetect |
| Relevance | `stock-rank.py` CLIP score ≥0.24 | existing |

Tested starting point for `scripts/asset_gate.py`, run today on a portrait, a synthetic caption+watermark frame, a
Mixkit 720p clip and a Destockd clip. Use the docu-reel Python for the person count, or a venv with
`rapidocr onnxruntime` for OCR; each block is skipped if its import fails.

```python
# asset_gate.py <file> [--archival] -> one JSON line
import json, sys, os, cv2, numpy as np
sys.stdout.reconfigure(encoding="utf-8")
f = sys.argv[1]; arch = "--archival" in sys.argv; img = f.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))
YUNET = os.environ.get("YUNET", os.path.join(os.path.dirname(__file__), "..", "models", "face_detection_yunet_2023mar.onnx"))
def frames(p, n=3):
    if img: return [cv2.imread(p)]
    cap = cv2.VideoCapture(p); t = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); out = []
    for k in range(n):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(t * (k + 1) / (n + 1))); ok, fr = cap.read()
        if ok: out.append(fr)
    return out
fs = frames(f); h, w = fs[0].shape[:2]; r = {"file": f, "w": w, "h": h}
r["res_ok"] = (min(w, h * 4 / 3) >= 1440 and min(h, w * 3 / 4) >= 1080) if img else min(w, h) >= (480 if arch else 1080)
def lap(x):
    s = 1080 / min(x.shape[:2]); g = cv2.cvtColor(cv2.resize(x, None, fx=s, fy=s), cv2.COLOR_BGR2GRAY)
    return float(cv2.Laplacian(g, cv2.CV_64F).var())
r["sharpness"] = round(float(np.median([lap(x) for x in fs])), 1); r["sharp_ok"] = r["sharpness"] >= (40 if arch else 100)
det = cv2.FaceDetectorYN.create(YUNET, "", (w, h), 0.8)
boxes = [[] if b is None else b[:, :4].tolist() for b in (det.detect(x)[1] for x in fs)]
r["faces"] = [len(b) for b in boxes]; x0 = (w - h * 4 / 3) / 2
r["crop43_ok"] = all(x0 <= bx and bx + bw <= w - x0 for b in boxes for bx, by, bw, bh in b) if w / h > 4 / 3 else True
try:
    import torch, torchvision
    m = torchvision.models.detection.fasterrcnn_mobilenet_v3_large_fpn(weights="DEFAULT").eval()
    with torch.no_grad():
        outs = m([torch.from_numpy(cv2.cvtColor(x, cv2.COLOR_BGR2RGB)).permute(2, 0, 1).float() / 255 for x in fs])
    area = lambda b: (b[:, 2] - b[:, 0]) * (b[:, 3] - b[:, 1])
    r["persons"] = [int(((o["labels"] == 1) & (o["scores"] > 0.6) & (area(o["boxes"]) > 0.02 * w * h)).sum()) for o in outs]
except ImportError: pass
try:
    from rapidocr import RapidOCR
    ocr = RapidOCR(); hits = []
    for x in fs:
        res = ocr(x)
        for box, txt in zip(res.boxes if res.boxes is not None else [], res.txts or []):
            if sum(c.isalnum() for c in txt) >= 3: hits.append({"txt": txt, "y": round(float(np.mean([p[1] for p in box])) / h, 2)})
    bad = ("shutterstock", "getty", "istock", "alamy", "pond5", "storyblocks", "dreamstime", "adobe stock", "123rf", "depositphotos")
    r["text"] = hits[:12]; r["watermark"] = any(b in t["txt"].lower() for t in hits for b in bad)
    r["burned_caption"] = sum(1 for t in hits if t["y"] > 0.6) >= len(fs)
except ImportError: pass
print(json.dumps(r, ensure_ascii=False))
```
The first torchvision run downloads 78 MB of weights to `%TORCH_HOME%`.

## 10. Roadblocks and fixes

| Roadblock | Symptom | Fix |
|---|---|---|
| YouTube bot checks | Missing formats, n-challenge warnings, 403 | Keep yt-dlp current (`winget upgrade yt-dlp`); Deno is present. Use `--remote-components ejs:github` if the solver is missing, a PO-token provider plugin for persistent 403s, and `--sleep-requests 1 --sleep-interval 2`. Download sections, never whole videos. Age-gated videos need `--cookies-from-browser` **only with the user's OK** |
| Instagram | Login wall and 429s for yt-dlp/scrapers (common; not tested today) | Don't automate the user's account. Get the original from YouTube, a press page or Wayback, or rebuild the post as a card |
| Getty / AP / Reuters / Pathé | Watermarked comps, paid licences | Don't use them. Look for a free twin in this order: Wikidata P18 → Commons category + `filew:>1600` → Flickr CC accounts → Openverse → newsroom (editorial) → US gov (White House PDM, committee video). Otherwise an approved receipt or a built card |
| Cloudflare / captcha (seen today) | 403 `cf-mitigated: challenge` from www.loc.gov, yarn, listennotes, opensubtitles, britishpathe, subslikescript; filmot sends a captcha | Search in the Browser pane like a person, download media from the plain host (`tile.loc.gov`). **Never solve a CAPTCHA**; ask the user |
| Hotlink protection | 403 on image URLs | Send the page as `Referer` with a browser UA, or use the API's URL field. Pixabay: download, don't hotlink. Unsplash `download_location` and Coverr `PATCH …/stats/downloads` are required. Brandfetch is embed-only |
| Commons thumbnails vs originals | Small or blurry files, 429 on odd widths | Use `imageinfo.url` (original) or `iiurlwidth` at 1920/3840 only. Strip `?utm_source`. Send a UA with contact info |
| Internet Archive slow or flaky | Long downloads, timeouts | ffmpeg `-ss` before `-i` over HTTP (as `archive.mjs` does). Scout on `.ia.mp4`, finish on the original. `ia download --glob`. Retry after outages |
| Regional blocks | Timeouts (openbeelden.nl today; egress near Tel Aviv per the CloudFront POP), geo-locked YouTube videos | `--geo-bypass` doesn't help on YouTube. Find another upload or mirror (Commons/Europeana), or ask the user about a VPN |
| Rate limits | 429 | Openverse 200/day anonymous, Pexels 200/h, Pixabay ~100/min, Unsplash 50/h demo, LoC 20/min (1 h block), NARA 10k/month. Cache every search JSON per reel |
| CC-BY bookkeeping | Lost credits | One `CREDITS.md` line per asset: file, title, author, source URL, licence + version + URL, changes ("cropped, graded"), date. Keep the sidecar `.json` (tools write it). Paste BY credits into the IG caption or a pinned comment before posting. Log BY-SA/NC flags in LOG.md |
| AI fallback | Nothing real exists | Openly metaphorical inserts only (a vault cracking, a chessboard). Never a real person, event, document or logo, never presented as a photo. If photoreal, label it "AI illustration" on screen or in the caption. Log the prompt |
