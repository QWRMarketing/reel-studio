---
name: edo-captions
description: Stage 7 of the edo reel machine. Writes the on-screen type layer as code for the Kino cut, instead of Kino's basic caption preset. The default motion pack "metro" is the Metromedia caption system. It uses a Helvetica Neue Bold look (TeX Gyre Heros, else Arimo Bold) in one weight, with emphasis by SIZE: key nouns, names and numbers are XL, connective words tiny. Each word lands on its onset over 3 frames (blur, rise), and the phrase accumulates, re-centres and drifts. All text is white with a soft shadow (the money and enemy moment is a chosen accent mode), charcoal on light pages, and serif italic for questions; there is no blue. Layout presets per phrase (row, lower third, stack, flank, split, label, space) mix calm small type with slams. Big numbers count up, name tags sit bottom-left, and receipts get a highlighter. The "editorial" pack (AGI layout in the HUMBL theme) and the old "edo" pack stay selectable. Placement keeps type off faces and receipt text, and every font, colour and timing lives in one style file per pack. Use after the first cut exists, or when the user says the captions look wrong, are too big, cover a face, need a different font or spacing, or a number should count up.
---

# edo captions and type

Reads `03-voice/words.json`, `beats-timed.json`, `04-visuals/shotlist.json`, `06-cut/kino.json`. Writes
`07-captions/captions.kino.json`, `type-events.json`, `phrases.txt`; the components live in the Kino mount (copied from
`kit/kino-template/`). Rebuild the cut after any change: `build_kino.mjs` places both layers.

**Motion pack.** The look comes from a pack (`kit/kino-template/styles/README.md`), and the reel picks one with
`"style"` in `06-cut/kino.json`.
- **`metro`** (DEFAULT since 2026-11-06, the user's pick: "that style works every time"). The Metromedia caption
  system. Menu: `kit/kino-template/styles/metro/MENU.md`; sheet: `metro_preview.jpg`. Reel settings:
  `"metro": {"enemy": ["North Korea"], "reflect": [...], "title": [...], "logos": {"Binance": "<asset path>"}}`.
  Hand overrides per segment: `metro: {sizes, colors, fonts, layout, scrim, preset, x, y, gap, split, slam}` or
  `"layout": "<preset>"`.
  - **Palette:** `white` (default). The money and enemy moment comes from `ACCENT_MODE` in `metro/style.ts`: none,
    yellow, red, underline, knockout or label.
  - **Layouts:** the build picks presets per phrase (punch → centre slam; calm long lines on quiet shots → lower, row
    or stack). A shot's `cap` overrides.
  - **Sheets:** `metro/options_preview.jpg` (A1–A6, L1–L8).
- **`editorial`** (default since 2026-11-06, chosen by the user). The AGI money reel's layout and timing in the
  theme `humbl` (default; `"theme": "agi"` gives the AGI reel's own look). Menu:
  `kit/kino-template/styles/editorial/MENU.md`; tokens: `styles/editorial/theme.humbl.ts`; proof sheets:
  `humbl_preview.jpg` and `humbl_render.jpg`.
- **`edo`**: the first kit (`tokens.ts`, `MinimalCaptions`, `edo/kit.tsx`).
`phrases.py` and `build_kino.mjs` read the same setting, so switching packs means re-running both.

Who does what (`edo-shared/roles.md`):
- **phrases.py** splits and times the phrases from the word timings and drafts the type events.
- **Claude** picks key words and the type's values and lines, places phrases in empty space by looking at stills,
  and edits tokens and components (code).
- **Kino** renders and screenshots. Do not use `addCaptions` or Kino caption templates for the look: they can't do
  edo's per-word fade, key box, pill, or per-cut placement.
- **The user** approves the look on 3–4 stills.

## 1. Phrases
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-captions/scripts/phrases.py" "<reel>" [--style editorial|edo] [--keys auto|names|none] [--max-words N]
```
**Metro defaults:** phrases of ≤ 5 words (2–5 that accumulate). `serif` / `red` mark the words set XL; money, the
enemy name and questions are found at render time.

**Editorial defaults (the AGI reel's rhythm):**
- **Phrase length:** ≤ 6 words, so a line is big and readable.
- **`serif`:** every phrase gets one italic-serif emphasis: a number or name, the `keys.json` payoff word, or else
  the last content word ("for personal *satisfaction*", "Because a *machine*"). In HUMBL this is the iridescent word.
- **`red`:** each beat gets ONE accent word: its `keys.json` payoff phrase, else its last visible phrase. Never on
  the pivot, whose page has its own punch. In HUMBL it is iridescent too; in AGI it is red.
- **The build reflows captions so text never doubles:**
  - A count IS the caption for its number. The line ends where the count lands and drops the unsaid words.
  - Other big type (logo, year, strike, title) pushes an overlapping mid-frame line to 82 %.
  - The pivot page, a quote's own words and a graphics page that sets `words` silence the VO captions under them. A
    caption that started inside one of those resumes after it with the words still to come.

**Defaults for both packs** follow the measured reels (edo pack: ≤ 9 words, a key box in investigations only):
- **Phrase length (edo):** ≤ 9 words (median ~7), split at sentence ends, then into balanced chunks snapped to commas.
- **Timing:** a phrase appears 1 frame before its first word and holds until the next phrase, across cuts.
- **Key box:** one key word per phrase in investigation mode; none in case-file mode (the 853K PayPal reel had none).
- **Placement:** mid-frame (top 50 %). During a Lift-out receipt, subtitles step aside for exactly its span,
  because the article's sentence is the text on screen. Phrases that overlap a big count move below it (82 %), and so
  do phrases over a shot marked `capLow: true` in the shotlist (a face fills the middle). With the plain receipt look,
  they sit at 80 % on the dark pill over bright pages.

Read `phrases.txt`, where boxed words are in [brackets], and fix by hand in `captions.kino.json`:
- **Key words:** the payoff word, a name, or a number. Never a filler ("supposed", "everybody"). Adjacent words can
  share one box: `"key": [i, j]`.
- **Faces and receipts:** move a phrase off a face or off receipt text with `style` (`top`, `left`, `width`). For one
  that must move on a cut, use `jumps: [[relFrame, {top: "…"}]]`.
- **Hiding:** turn a phrase off (`style: {display: "none"}`) only when the picture already says the exact words, such
  as a quote clip with its own audio and burned-in text.

## 2. Big type (`type-events.json`)
The draft has one event per beat whose `type.kind` is set. The data is the same for both packs; only the component
differs.

Editorial components (HUMBL theme; `at` is frames into the event, default 2):
| kind | look |
|---|---|
| money / count | `Count`: DM Serif italic figure with the iridescent gradient and glow, counting from `from` over a dimmed plate (`dim` 0.35). A unit that starts with %, × or ¢ joins the number; a long unit sits on its own line under it in Hanken. One count per beat, never a strip of counters. |
| year | `SerifWord`: a big iridescent serif year |
| logo | `LogoRow`: a dark liquid-glass cell with the name in DM Serif; `src` (a logo image path in kino.json media) shows the real logo |
| strike | `StrikeWord`: an Archivo 800 word with a glowing accent strike, then `to` (the replacement) in iridescent italic |
| title | `Punch`: the theme punch (iridescent serif by default; `PUNCH_STYLE` `archivo` = Archivo 800 Azure on glass) |

Edo components (fill or fix these fields):
| kind | fields | look (kit component) |
|---|---|---|
| money / count | `value`, `prefix` ($), `unit` (million, billion, per customer…), `from` (≈ 85 % of value), `dim` 0.5–0.65, `side` center/left/right | plate dims, figure counts up and lands in ~0.35 s, the italic unit follows (`Stat`) |
| year | `value` | big year centred on period footage; a time jump ticks it (`YearStamp`) |
| title | `lines` (caps, 1–3 words each, no punctuation): "UP OR OUT", "FINDING", "THE PAYPAL / MAFIA" | word by word over the dimmed anchor (`CoinedTitle`) |
| logo | `value` (company name) | white wordmark centred on its dimmed footage (`WhiteMark`) |
| strike | `value` → the word, then its replacement ("PUSHED OUT" → "ALUMNI") | add as two title events; the strike line is a kit TODO (see below) |
`start`/`end` are reel seconds; the number lands on its spoken word. Keep ≥ 1.2 s on screen and end at a cut.

## 3. Font, spacing, template (one file per pack)
**Metro pack:** tokens are in `styles/metro/style.ts`.
- **Sizes:** `SIZE_PX` is S 42 / M 72 / L 124 / XL 184 / XXL 420 at 1080 tall.
- **Colour, shadow, marker:** `COLOR`, `SHADOW`, `MARK`.
- **Tracking and leading:** `TYPE` (−0.025 em, 0.88).
- **Motion:** `MOTION` (3 frames, blur 10, rise 7, drift 0.6).
- **Face:** `"TeX Gyre Heros"` → Arimo Bold → Helvetica. Install `kit/fonts/texgyreheros-bold.otf` on this PC for the
  exact Helvetica "a" spur. Kino refuses embedded font data.
- **Instrument Serif italic** is for questions and reflective words; **Anton yellow caps** for a film title.

**Editorial pack, HUMBL theme:** all tokens are in `styles/editorial/theme.humbl.ts`.
- **Layout (AGI):** 96 px at 1080 tall, word gap .26 em. One line up to 86 % of the width, then two balanced lines,
  then it shrinks.
- **Body:** Hanken Grotesk 400, −0.02 em, `#F2F5FA`, with the AGI text shadow `0 2px 18px rgba(0,0,0,.5)`.
- **Key words:** DM Serif Display italic at ×1.15. That matches the AGI ×1.24 emphasis measured on x-heights. One
  iridescent gradient runs across a run of key words (`#AEB9C8 → #8FA6FF → #9B8CFF` on footage,
  `#8FA6C4 → #6E8BFF → #9B8CFF` on white), with a drop-shadow glow.
- **Readability over footage:** the dark liquid-glass strip (`#06070B` at 62 %, blur 17, saturate 165 %, 1px rim,
  top highlight). `CAPTION_STYLE` `lightstrip` puts ink on white glass instead; `scrim` is the shadow only and fails
  on bright plates.
- **On a page:** ink body.
- **Motion:** words rise 30 px out of a 6 px blur in 5 frames on `cubic-bezier(.22,1,.36,1)`, and the line creeps
  ×1.04 while it holds.
- **Fonts:** `kit.tsx` loads only the families the theme uses, with a top-level await.
- **After changing the pack:** run `build_kino.mjs --kit`. A theme change needs only a rebuild.

**Edo pack:** all type comes from `tokens.ts` in the mount (source: `kit/kino-template/tokens.ts`).
- Subtitles: Inter 500, 52 px at 1080 tall, tracking −0.005 em, line height 1.22, white with a soft shadow, a 0.42
  column, ≤ 2 lines (`SUBTITLE_MAX_LINES`).
- Key box: #F2F2F2 fill, black ink, radius 1, wiping left to right in 5 frames.
- Pill: rgba(10,10,10,0.72), padding 26/10/14, radius 18.
- Big type: Inter 500, tight (stat 160 px, year 250, coined 150, wordmark 170), fitted to 84 % width so a wider face
  shrinks instead of overflowing.
To restyle the whole reel, swap `tokens.ts` and keep every role name (the Fei-Fei Metromedia fork did exactly this).
After changing tokens, run `build_kino.mjs --kit` to copy the kit into the mount.

## 4. Check
One `projectScreenshot` with ~8 times. Pick from:
- **editorial:** a caption on a bright shot, a quote name tag, a graphics page, the pivot page, a count, the CTA
- **edo:** a plain phrase, a key box, a pill on a receipt, each big-type kind, the pivot slate and the CTA
Look for:
- type on a face, two lines that are unbalanced, a box that clips a descender;
- the count landing before its word;
- white type on a white plate (it should be on the pill or dimmed).
Fix the data, rebuild, and re-shoot only what changed.

## Kit TODOs (build when a reel needs them, then add them to the kit)
- `Strike`: big word, a 2 px rule drawn through it left to right over 6 frames, then the replacement fades up below.
- A fade to black over the last ~0.4 s (the Fei-Fei cut held the CTA with no fade; edo PayPal fades 63.9–64.3 s).
- (done 2026-11-06) The chosen receipt look, B · Lift-out, is `edo/receipts.tsx`; its type tokens (`liftout`,
  `liftoutKey`, `chip`, `LIFTOUT`, `CHIP`) live in tokens.ts with everything else.

## Roadblocks
| Problem | Fix |
|---|---|
| Captions blank in Kino | the caption JSON's `ownerId` must match the VO clip's `data-kino-caption-owner`. `build_kino.mjs` sets both; don't hand-edit them. |
| Text measured before the font loads (wrong wraps) | components use `useTypeReady()` from tokens.ts; new components must too |
| A name is misspelled | words.json uses the script's spelling: fix SCRIPT.md, re-run align, then phrases |
| Too many key boxes | `--keys names`, or remove `key` from phrases that don't need one |
