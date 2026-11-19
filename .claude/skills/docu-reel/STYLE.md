# docu-reel STYLE — the measured house spec

Distilled from 8 top @metromedia.house reels (Oct 2026 study: `.\study\REPORT.md`, beat sheets in
`study\beats\`). Numbers are measurements, not taste. Where the reference reels genuinely differ, both options are listed:
pick per story, don't average them.

## Format
- 16:9, 1920×1080, 25 fps, 60–100 s (sweet spot 70–90 s). H.264, AAC 48 kHz.
- One reel = one person or one idea, told as an insider story with a lesson.

## Voice
- ~3.1 words/s (2.8–3.6), ≈187 wpm. **No gap > 0.4 s anywhere**: breaths and pauses are removed.
- Length budget: 60 s ≈ 185 words · 75 s ≈ 230 · 90 s ≈ 280 (minus 2–3 source-audio inserts of 1.5–5 s each).
- VO ends 1.5–6 s before the last frame (median ~3 s): end-card / last-image hold.

## Pacing
- A new picture every 0.4–1.0 s. Median shot 0.4–1.3 s; 45–85 % of shots under 1 s.
- Long holds (2–7 s) only on: a real person delivering a source-audio line, a slow "breather" CG shot under a reflective
  sentence, or a canvas camera tour.
- Montage bursts: 1–3 per reel, 4–20 cuts in 0.8–3.3 s (2–6 frames each) on lists, "every/everyone", money and scale.
- Calm/sponsored/educational pieces run slower (median ~1.3 s, no bursts).
- 85–95 % of cuts are hard cuts; they follow the VO (not music beats), but measured with precise word timings only
  61–87 % land within 0.1 s of a word onset and the median offset is ~2 frames: cut on the clause, not exactly on the
  onset (picture leads by 1–3 f).
- **Machine-measured baseline (2026-10-22, `study/critic/BASELINE.md`):** shot-length CV 0.89–1.07 (the cut swings
  between flash runs and holds), longest hold 5.5–7.0 s, 3.5–8.9 holds ≥ 2 s per minute, zoom-rate p90 ≈ 0.13 (≤ ×1.15
  pushes), brightness ≈ 83 (Y) with median cut-to-cut jump ≈ 31, 3.0–3.7 words/s. Rules built on these:
  `references/craft-rules.md`.

## Captions (the main graphic layer)
- One word appears on its spoken onset (±1 frame). Entrance 3 frames: opacity 0→1, blur 10→0 px, rise 6–8 px,
  scale 105→100 %. No exit animation: the phrase is replaced by the next phrase or at a cut.
- Phrases of 2–7 words. The block drifts 0.5–2 px/frame with the shot.
- Sizes (font-size at 1080p): S 42 (default, ~75 % of words) · M 72 · L 124 · XL 184. One L/XL moment every ~4 s
  (15–25 per reel). A giant XL (≥40 % of frame width) at most every ~12 s.
- Emphasis goes to: the subject's name, the place/world noun, numbers and money, the charged word (weapons, fraud,
  terrorists), or the whole punchline clause as an XL stack. Function words stay S and tuck above/below big words.
- Layouts: **row** (S words spread across the width), **flank** (left/right of a head, object or card — leave the gap
  wider than the object), **stack** (one word per line, aligned toward the subject, leading 0.85–0.9), **center**
  (re-centres as it grows), **free**.
- Colour: white with soft shadow on footage · charcoal #3a3a3a on paper / white pages · red #d8141c with glow for one
  icon/enemy name · acid green for money · yellow condensed caps for a pop-culture title.
- Fonts (presets): `helvetica` = Helvetica Neue Bold look (free: TeX Gyre Heros Bold) — most reels; `sf` = SF Pro
  Medium look (Inter 600). Tracking −0.025 em. Serif italic with glow (Instrument Serif) only for reflective words or
  questions, in some reels; condensed caps (Anton) only for a film-title callout.
- Logos may replace a company name inside the line. Lines may be left uncaptioned when a sign, cover, UI or list
  already carries the words (~10 % of time is fine).

## Structure (timings for a 75–90 s reel)
| Beat | When | What |
|---|---|---|
| Hook | 0–6 s | One sentence: identity + pop-culture twin, hidden owner/origin, famous move + paradox, or supercut → "what does it mean?" |
| Source line 1 | 5–9 s | Optional: the film/news line that proves the hook |
| Name reveal | 8–11 s | "His name's …" / "Meet …" on its own beat |
| Story | 10–45 s | Chronology with years, money, durations; a receipt for every number |
| Turn / twist | ~40–55 % | "But …" — impact + slate or step-zoom |
| Key quote + music drop | ~60–70 % | The real person's line with the music cut to silence, then the music slams back |
| Payoff | last 25 % | What it means; roll call of faces |
| Close | last line | Mirrored one-liner (chiasmus) or reframe; optional brand CTA |
| End card | 1.5–3.3 s | Bars slash in and collapse into the logo; background follows the last shot's tone |

## Footage mix (average of 7 horizontal reels)
Receipts (real people, news, film/TV, company footage) **~46 %** · stock (live, CG, paintings) **~21 %** · built in
code (paper canvases, UI recreations, slates, splits, walls, cut-outs, end card) **~33 %**. Shift toward built + CG
when the subject has little footage.

## Word → visual (447 shots)
LITERAL 43 % · METAPHOR 15 % · BRIDGE 15 % · RECEIPT 10 % · EMOTION 10 % · POP-CULTURE 6.5 % (few shots, long, at
hook/twist/close). See `references/word-to-visual.md`.

## Finish
- Grade: saturation ≈ 0.6 of source (avg SAT 4–12 on ffmpeg signalstats), blacks lifted (10th-pct luma 36–68),
  highlights roll off (90th-pct 120–163). Graphic pages (paper, slates, cards, end card) stay ungraded.
- Fine animated grain (~0.1 overlay), vignette 0.35–0.4, halftone on cut-outs and B&W escalation shots.
- Loudness **−14 LUFS integrated, LRA 2–5 LU**, true peak ≤ −1.5 dBTP.

## Sound
- Continuous music bed under the VO; impacts on turns ("But…") and 3D fly-throughs; whooshes on whips; glitch static.
- 1–2 **music drops**: bed cut to silence under the key real-person quote, slammed back in on the next VO word.
- 2–3 source-audio inserts (1.3–5.3 s), captioned with the same kinetic sans, or as one glowing subtitle line for a film
  quote. Music stays under film lines, drops under the key quote.

## Variation to keep (don't flatten)
Two caption fonts across reels; serif italic in only 3 of 8; one 4:3 reel; one reel ends on a loop with no end card;
caption coverage ranges 50–100 %; footage-led (65 % one film) vs built-led (52 % graphics) reels both perform.
