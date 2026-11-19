# docu-reel STYLE — `edo` pack (the @edo.growth "case file" look)

Measured from the 5 @edo.growth 4:3 reels of Oct 2026 (study: `.\study\edo\` — REPORT.md, beat
sheets in `beats\`, baseline `critic\BASELINE.md`). Numbers are measurements, not taste. The account's other two eras
(9:16 "Dots Studio" brand histories, talking-head AI tips) were studied too but are NOT this pack (REPORT.md §1).

Reels: PayPal Mafia (DeTT3xFk3LA, 627k views — 13× the next), coordinated hype on X (DetrQZDRxxu, 36.7k), Palantir /
Karp (DegzVlvE05r, 24.2k), US–China AI race (DemBfAYzjVW, 15.5k), Theranos / Holmes (DewQHvWR9h-, 3.7k).

## Format
- 4:3, 1440×1080, 30 fps, 64–92 s. Faceless VO; one person or one pattern told as a case file with a CTA close.

## Voice
- 2.7–3.1 words/s (median 2.88). The 627k reel: 3.12 w/s, no gap over 0.42 s — tighter performed best.
- Short breathers allowed (longest VO gap median 2.4 s), mostly at the pivot slate or before the CTA; hook gap-free.
- Script: `references/edo-script.md`.

## Pacing (p10 / median / p90 of the 5 reels)
- 61 / 92 / 96 cuts a minute; median shot 0.47 / 0.57 / 0.85 s; 61–90 % of shots under 1 s.
- Rhythm evener than Metromedia: CV 0.59 / 0.70 / 0.99 (the 627k reel 0.99). Longest hold 2.8 / 3.7 / 5.1 s (the
  CTA, up to ~6 s); 1.8–5.6 holds ≥ 2 s a minute.
- Cuts sit near words but not on them: 54 % within 0.1 s of an onset, 22 % inside a word.
- Gentle camera: zoom-rate p90 0.06–0.14 (slow pushes ≤ ×1.06 a shot); hard cuts almost everywhere.

## Captions = subtitles (the opposite of Metromedia's kinetic type)
- SF Pro Text Medium (stand-in Inter 500), ~44 px (PayPal) to ~52–54 px (the others) at 1080 tall — pack: 52 px —,
  white, a faint 1 px shadow, no blur/rise: each word fades up in 3 frames (30 fps) in its final place.
- Mid-frame (y ≈ 0.5; 9:16 builds use 0.6), centred, wrapped at ~42 % of the width (9:16: 74 %) into 1–2 balanced
  lines, ≤ 9 words a phrase; the phrase survives cuts. The 627k reel moves the block per cut into empty space.
- Key box: square (#F2F2F2, radius ≤ 1 px), black ink, wiping on left → right in ~5 frames; names ("Alex Karp") and
  payoff words ("out loud", "doodled", "scare"). Palantir/Theranos use ~1 per clause; **the 627k reel uses none** —
  choose with `edoKit({keys: 'auto' | 'names' | 'none'})`.
- Over a bright receipt the subtitle sits lower (y ≈ 0.7) on a dark rounded pill.
- On a black slate the subtitle stands alone, no box ("And this is where it gets crazy.").

## Big type (Helvetica Neue Medium weight — stand-in TeX Gyre Heros 400 thickened by a hairline stroke — never bold)
- **Money count**: the plate dims to ~50–65 %, the figure counts up from 75–95 % of its value (144–173 px at 1080
  tall; lands in 0.25–0.5 s, ease-out), the unit in small italic ("billion", 0.27 × the number) follows 0.2–0.35 s
  later. It stays through 1–5 cuts and jumps to clear space on each new shot (4:3: side to side; 9:16: up/down).
- **Year stamp**: the year centred on period footage; a time jump ticks it ("2004" → "2008").
- **Coined title**: caps, two lines, centred, word by word, no punctuation ("THE PAYPAL MAFIA", "COORDINATED HYPE",
  "NEW CHAMPION?") over the anchor picture, dimmed ~45 %.
- **Struck word**: the claim word big, then a line through it ("profit").
- **Logo**: the company's white wordmark centred on its dimmed footage or on black; lists → one logo slate per name.

## Receipts
- Headlines, posts and filings fill the frame (no floating card): slow push to ~×1.07, heavy vignette, edges out of
  focus (a phone camera over a screen), the key phrase in a black box with white text, wiped on in ~3 frames.
- Screen recordings of X / sites: zoom into the tiny proof ("Paid partnership"), timestamps become big numbers.

## Footage mix
- Real people (interviews, news, press photos) + famous-film scenes as metaphors (Wolf of Wall Street for money,
  Godfather/Goodfellas for "mafia", Succession for boardrooms, Lord of the Rings for "Palantir") + headline receipts
  + logo / number / black slates. One iconic anchor picture recurs (the Fortune PayPal Mafia photo: hook-adjacent,
  title, CTA).

## Finish
- Low-key grade: luma p10 / p50 / p90 ≈ 7–16 / 36–64 / 100–130 (Metromedia 19 / 82 / 180); chroma ≈ 7.4; crushed
  blacks. Pack: gain 0.82, lift 6, ceiling 222, saturation 0.7, vignette 0.32, grain 0.06. Receipts stay bright.
- Audio RMS ≈ −15.6 dBFS median (master to −14 LUFS, LRA ~2); music bed ~5.6 dB under the voice (word-gap estimate).
- Music: a dark minor bed (~80 BPM in PayPal) that builds in layers and never drops out in the 627k reel; Palantir and
  China cut it to silence under the black pivot slate and slam it back with more bass. Soft low hits on big type and
  headlines; whooshes sparingly.

## Close
- Always a CTA over the anchor picture or the subject's face, held to the last frame — no end card, no logo:
  a share prompt ("Send this to the people you'd start your own mafia with.") or a binary question for comments.
