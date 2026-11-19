# Receipt looks: our own treatment for proof on screen

The user does **not** want edo's article treatment (screenshot full frame, slow push, vignette, black box wiping on).

## CHOSEN (2026-11-06): B · Lift-out, the default for every reel
Built as `<LiftOut>` + `<SourceChip>` in `kit/kino-template/edo/receipts.tsx`. All type, colour and timing tokens
are in `tokens.ts`: the roles `liftout`, `liftoutKey`, `chip` and the `LIFTOUT` and `CHIP` blocks. It was verified
in Kino across the whole move; the contact sheet is `kit/receipt-looks/liftout_in_kino.jpg`.

| Frames (30 fps) | What happens |
|---|---|
| 0–6 | The real page, sharp: proof that it exists. The camera already drifts toward the phrase box. |
| 6–14 | The page falls back: blur 0 → 16 px, brightness 1 → 0.26, zoom 1 → 1.06 toward the phrase. |
| from 12 | The page's own sentence is re-set in Newsreader (66 px max, fitted to ≤ 5 lines in a 72 % column, 40 px min). Words appear every 2 f, each fading and rising 10 px over 5 f. |
| at the VO onset of the phrase (else just after its last word appears) | A yellow marker (#FFD21F) sweeps across the phrase at 5 f a word, as one continuous stroke. The phrase is set in italic 500 with dark ink. |
| from 18 | Source chip (outlet · date, optional author) slides in under the text over 6 f. |
| to the end | Slow creep 1.06 → 1.10. |

How it plugs in:
- `headline.py` captures the page, the phrase box and the **sentence** around it (`quotes[0].sentence`).
- `build_kino.mjs` uses LiftOut by default (`kino.json` `"receiptLook": "plain"` opts a reel out). It merges
  consecutive shots of the same page into one Lift-out and syncs the marker to the moment the VO says the phrase.
  Pages without a captured sentence fall back to the plain look with a message.
- `phrases.py` makes subtitles step aside for exactly the Lift-out's span, because the article's sentence is the
  text on screen.
- Give a Lift-out at least ~3 s: page 0.5 s, then about 2 frames a word. A 30-word sentence needs about 2.5 s
  before the marker. When the beat is shorter, pass a shorter `sentence` (the phrase plus a few words around it)
  through `asset.sentence` in shotlist.json.

## The candidates (kept for reference)
Mock stills, all made from the same capture (The Atlantic, "empty and devoid of people"), are in
`kit/receipt-looks/mock/` (`board.jpg` compares all four). The generator is `kit/receipt-looks/mock_looks.py`. Look B
was picked; the others stay here in case a reel ever needs a second register (for example D · Scanner for a
bots/surveillance story).

Every look shares the same contract from `headline.py`: page PNG + `boxes` (phrase) + `lines` (all text lines) +
`source` (site, date, author). Every look shows a **source chip** (outlet · date) so the proof is attributed.

| Look | Idea | Motion (30 fps) | Reads best for | Risk |
|---|---|---|---|---|
| **A · Redacted** | The page as a declassified file: every line blacks out except the phrase, which survives with a thin red rule | Page in (cut) → 0–8 f black bars sweep across all other lines left→right, staggered 1 f per line from the phrase outward → 10 f red rule draws under the phrase → hold → optional 2–3 % push | investigations, leaks, "what they don't want you to read", filings | heavy black can feel like censorship of the source; keep the headline visible |
| **B · Lift-out** | The page falls back into a dark blur; the sentence is re-set big in our serif, the phrase highlighted yellow and set in italic | Page sharp 6 f → blur + darken 8 f → sentence fades up word by word in sync with the VO, highlight sweeps on the phrase as it is spoken → chip slides in 6 f | mobile legibility, quotes from articles, one-sentence claims | loses the "it's a real page" texture; keep 4–6 f of the real page first |
| **C · On the desk** | The page as a printed sheet on a dark desk, tilted ~2.5°, real shadow, a marker stroke across the phrase | Sheet drops in with a 6 f settle (slight scale 1.04→1, shadow tightens) → marker stroke draws left→right over 8–10 f with a soft pen sound → slow 3 % push → hold | tactile, documentary, "someone found this", paper documents | screen-print realism must be good (paper tone, grain) or it looks fake |
| **D · Scanner** | Monochrome inverted page, OCR boxes on every line, a scan bar, the phrase locked in a bracket with "MATCH 1/1" | Scan bar travels top→phrase over 10 f; line boxes flicker on as it passes → bracket snaps to the phrase (2 f overshoot) → others dim | data, bots, AI, surveillance, platform stories (dead internet) | can feel techy/gimmicky; use only for tech topics |

Mixing rule: pick one look per reel for article/document receipts so it reads as a system, not a template sampler.
Posts (X, Instagram) can keep their native UI card on near-black with the same chip (they are already designed to be
read). Video receipts (someone saying it) are footage, not a look: full frame, their audio, a lower-third chip with
name · where · year.

Open questions for the user: which look (or which two to test in motion), highlight colour (yellow marker, red rule,
mint scan), serif for lift-outs (Georgia stand-in now; a licensed or Google serif such as Source Serif 4 or Newsreader
for the build), and whether the chip should carry the author name.
