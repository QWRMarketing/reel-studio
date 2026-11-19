---
name: edo-receipts
description: Stage 5 of the edo reel machine. Collects the proof: headline/filing/web-page captures with the key phrase located to the pixel, posts and tweets, and real footage with its audio (podcast, interview, hearing, keynote, company video, film lines). It pins the exact seconds from subtitles before downloading, then pulls only those seconds. Every real clip needs the user's OK. Use when a beat says "receipt", when the user wants "the clip where he says X", a podcast or interview line as proof, company footage, a news headline on screen, or when a page is paywalled, deleted or changed. How a receipt LOOKS on screen is a separate choice (references/receipt-looks.md), not edo's screenshot-push-vignette style.
---

# edo receipts

Reads `04-visuals/shotlist.json` (shots with `status: "to-receipts"` or `kind` receipt/ui), `beats-timed.json`,
`01-topic/FACTS.md`, `RESEARCH.md` (receipt leads). Writes `05-receipts/RECEIPTS.md`, `clips/`, `pages/` (PNG + JSON),
and fills those shots' `asset` in shotlist.json.

Who does what (`edo-shared/roles.md`):
- **Claude** finds the exact line or headline, judges whether it proves the fact, and writes the why.
- **Local tools** (yt-dlp subtitles, `find_quote.py`, `headline.py`, Playwright, Wayback) pin and fetch only what is
  needed. They are free and don't touch the Kino budget.
- **Kino** comes in only when one long source feeds many moments: `downloadYouTubeVideo` (the whole video, then Kino's
  transcript and faces let `transcriptSemanticSearch` / `lookAtFrames` find each moment), or `youtubeResearch` when
  local search finds nothing.
- **The user** approves every real clip before it is downloaded.

## A. Pages: headlines, filings, posts, company websites
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-receipts/scripts/headline.py" "<url>" --phrase "<exact words>" [--phrase "<second>"] --out "<reel>/05-receipts/pages/R03.png"
```
- Output: a 1440×1080 PNG with the phrase centred, and `R03.png.json` holding `boxes` (the phrase in pixels, one box per
  line fragment), `lines` (every visible text line, for looks that redact or dim the rest) and `source` (site, title,
  published date, author).
- Fallbacks are built in. A 404, or a phrase that is missing (metered paywall, edited page), automatically retries the
  newest **Wayback** snapshot with page scripts off, so the archive can't bounce back to the live site. Use `--nojs`
  for live pages whose scripts hide text. Overlays (cookie walls, subscribe bars) are hidden with CSS; nothing is
  clicked or accepted.
- The phrase must be the page's exact wording. It is matched case-insensitively and across line breaks and links.
- X/Twitter posts: use the post's embed (publish.twitter.com) or a Wayback copy. Instagram/TikTok posts need the
  user's own screen recording or screenshot (login walls). Never bypass a login.
- Filings and PDFs: open the PDF in the browser (`headline.py` works on Chrome's PDF viewer for text PDFs), or render
  the page with `pdftoppm` and locate the phrase with the PDF's text layer.

## B. Real footage with audio (the person saying it)
1. Find candidates: `find_quote.py search "<person> <topic> interview" --n 8` (title, channel, length, views). Prefer
   the original source (the company's channel, the podcast's own upload, C-SPAN, the conference) over re-uploads.
2. Pin the line without downloading: `find_quote.py find <url> "<words they say>"` returns start/end from the
   subtitles (word-timed auto-captions or line-timed uploaded subs) plus context. Use `words <url> --from --to` to read
   around it. Check the meaning in context: a quote must not be cut to say something they didn't mean.
3. Write the row in `RECEIPTS.md` as **PROPOSED**:
   `| R# | proves F# | person, where, when | url | in–out | audio yes/no | why it is fair | PROPOSED |`
   Show the user every proposed clip as one line with the quote text. **Stop for approval.**
4. On approval: `find_quote.py get <url> <in> <out> "<reel>/05-receipts/clips/R4.mp4"` downloads only those seconds
   (video + audio, about 3 s per clip), conformed to 30 fps H.264/AAC. Pad 0.3–0.5 s each side; the cut trims later.
   Mark the row APPROVED and fill the shot's `asset` (`path`, `in`/`out` relative to the clip, `source`, `licence:
   "editorial/fair-use commentary"`, `audio: true`).
5. If the cut must land between two words, run WhisperX on the clip (`edo-voiceover/scripts/align.py` logic, or
   `whisperx clip.mp4 --model large-v3`) and trim on word boundaries.
- Film/TV lines: `clip.cafe/s/<query>/` finds scenes by quote; Movieclips (YouTube) has many in 4K. Keep them ≤ 2 s
  unless the line itself is the point, and never the climax of a film.
- Company footage (launch videos, ads, factory b-roll): the company's own YouTube/newsroom. Treat as editorial use.
- Many moments from one long source (a 2-hour podcast, a hearing): one Kino `downloadYouTubeVideo`, wait for analysis,
  then `transcriptSemanticSearch` / `findMedia {text}` / `lookAtFrames` per moment. That costs about 4–6 calls but
  saves hours.

## C. How receipts look (decided separately)
The capture is look-agnostic: page PNG + phrase boxes + all line boxes + source, or a clip + in/out. The on-screen
treatment is **B · Lift-out** (chosen 2026-11-06; spec in `references/receipt-looks.md`), built by
edo-first-cut / edo-captions. **Do not default to edo's screenshot + slow push + vignette + black box**: the user
wants our own look for this section.

## Roadblocks
| Problem | Fix |
|---|---|
| Video has no subtitles | download a 60–90 s window around the moment (`get`) and transcribe it with WhisperX |
| Subtitles are line-timed (uploaded) | widen the pad to 0.6 s and trim by ear or with WhisperX |
| YouTube asks "confirm you're not a bot" | wait and retry later; don't use cookies unless the user offers their own session |
| Best source is 320p | look for the same moment from a news re-broadcast in HD; low-res old clips are acceptable for archive moments only, and the look should own the low resolution (frame it, don't stretch it) |
| Headline changed since publication | Wayback snapshot from the publication week; note the date in RECEIPTS.md |
| Getty/AP/Reuters video | not free; use the subject's own channel, C-SPAN, government sources or Commons |
| Quote out of context | don't use it; find the line that says what they meant |
| PDF receipts (advisories, filings, wanted posters) | `scripts/pdf_page.py <pdf or url> --page N --phrase "<words>" --out R##.png --source '{…}'`: PyMuPDF render on viewer grey, boxes from the text layer, same JSON as headline.py (no pdftoppm needed). Posters: `--pagew 1440 --top 0` |
| Hide overlays the auto rule misses (absolute headers in a 0-height fixed slot, empty black video players) | `headline.py … --hide "<css selector>"` (repeatable); find the selector with `document.elementFromPoint`. Hide chrome/ads only, never article text, and note it in RECEIPTS.md |
