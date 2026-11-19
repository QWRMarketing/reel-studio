# Motion menu: pack `metro` (DEFAULT)

**What it is.** The Metromedia House caption system, ported from the docu-reel engine (`engine/src/Captions.tsx`,
`fonts.ts`, the `metromedia` pack in `style/packs.ts`). It follows the study `docu-reel/metromedia-study/REPORT.md` §4
and `skills/docu-reel/STYLE.md` "Captions". The user's verdict: "that style and the font style works every time". The
GTA build's **blue key words are NOT part of it**.

**Proof sheet:** `metro_preview.jpg`.
- Rows 1–3 show TeX Gyre Heros, rendered locally in motion-studio.
- Row 4 is the Arimo fallback, which is what Kino renders until TeX Gyre Heros is installed.
- The smoke test (Kino `Z5TGonhMIs`) is verified in Kino.

## Rules

| Area | Rule |
|---|---|
| Face | Helvetica Neue Bold look, ONE weight at every size, tracking −0.025em, leading 0.85–0.9. Kino takes only Google, installed or URL fonts, so the stack is `"TeX Gyre Heros"` (install `kit/fonts/texgyreheros-bold.otf` for the exact Helvetica "a" spur) → Arimo Bold (Google) → Helvetica. |
| Emphasis | By **SIZE**, not colour. Key nouns, names, numbers and money are XL (184 px at 1080; L 124 in a long phrase). Connective words are S (42) and tuck above, below or beside like a superscript. A phrase with no key word is M (72). |
| Colour | **Default palette `white`:** ALL text white with the soft dark shadow; emphasis purely by size (the user rejected the acid green and the Pantone options). Charcoal `#3a3a3a` on paper and plain article pages. The money and enemy moment is set by `ACCENT_MODE` (below). The other palettes (`metro` = acid-green money and red enemy, `pantone1`, `pantone2`) stay selectable. No blue. |
| Serif | Instrument Serif italic with a soft white glow, only for reflective words and questions (every phrase ending in "?" sets its key word in serif). |
| Condensed | Anton yellow caps, only for a pop-culture title. |
| Motion | A word lands on its onset over 3 frames: opacity, blur 10→0, 7 px rise, 105→100 %. No exit. The phrase accumulates (≤ 5 words) and re-centres as it grows. The block drifts 0.6 px a frame with the shot. A soft dark scrim (an ellipse, not a box) sits behind it on footage. |
| Layout | Compositional, rotating per phrase: **center**, **stack** right or left (one word a line, aligned toward the edge), **flank** (split around the subject, before the key word), **row** (connective runs spread across the width). Lines sitting low (a count, a face) use **free** at y 0.8. |
| Footage | Colour, muted matte grade (`color`: contrast .94, saturation .72, highlights −.2), fine grain, vignette. |
| Logos | A company logo may replace its name inside the line (`kino.json` `metro.logos`). |

## Accent modes (`style.ts` `ACCENT_MODE`, white palette)

Sheet: `options_preview.jpg`, part A.

| Mode | The money / enemy moment |
|---|---|
| `none` (A1, default) | White, by size only. The money number is ×1.12 and counts up character by character as it's spoken. |
| `yellow` (A2) | Money in warm Metromedia yellow `#F5CF1D` with a soft glow; the enemy stays white. |
| `red` (A3) | The enemy name in muted red `#D8141C` with a soft glow; money stays white. |
| `underline` (A4) | Money and the enemy are white XL; a thin white bar wipes in under them. |
| `knockout` (A5) | Black text on a tight white bar that slides in. |
| `label` (A6) | A tiny tracked caps kicker over the XL word. The kicker text comes from kino.json `metro.labels` (`{"6.3": "STOLEN", "North Korea": "THE THIEF"}`); `Count` takes `kicker`. |

## Layouts (presets per phrase)

Sheet: `options_preview.jpg`, part B. Metromedia mixes calm small type with big slams.

| Preset | What | Options |
|---|---|---|
| `center` (L7) | The default build: emphasis by size, re-centring | `slam` (the key word slams in) |
| `row` (L1) | Small (S) words spread across the frame width | `y` |
| `lower` (L5) | A small sentence low in frame, letter-spacing +0.04 em: the calm documentary line | `x`, `y` |
| `stack-right` / `stack-left` (L3) | One word a line in the negative space (M; key L) | `x`, `y` |
| `flank` (L2) | Small words either side of a subject | `x` = the subject's centre, `gap` = its width, `y`, `split` |
| `split` (L4) | The phrase split to the frame's left and right edges | `gap`, `y` |
| `label` (L6) | The small words become a tiny tracked caps kicker over the XL key word | `y` |
| `space` (L8) | A short phrase placed in the footage's negative space with a slow drift (1.6 px a frame) | `x`, `y` |

**Where a preset comes from (first match wins):**
1. A layout already in `captions.kino.json`: `"layout": "lower"`, or `"metro": {"preset": "flank", "x": 0.52, "y": 0.2, "gap": 0.36, "split": 4}`. Hand edits are never overwritten.
2. The shot's `cap` in `04-visuals/shotlist.json`, for every phrase that starts on that shot: `"cap": "lower"` or `"cap": {"preset": "space", "x": 0.08, "y": 0.2}`. Use it to put words beside a head or in empty sky.
3. **Automatic (build_kino.mjs):**
   - A short punch line (≤ 3 words with a key word, money or the enemy) becomes `center` + `slam`.
   - A long calm line (≥ 5 words, no money or enemy) on a quiet shot (≥ 1.2 s) rotates through `lower`, `row`, `stack-right`, `lower`, `stack-left`. Stacks are used only for ≤ 5 words and rows for ≤ 8.
   - Everything else gets the default rotation: center, stack right, flank, stack left, center, row.

## Palette switch (`style.ts` `PALETTE`, or per reel `"palette"` in kino.json)

All colours go through `PAL`, `ink()` and `shadowFor()` in `style.ts`; nothing is hard-coded in the components.
Proof sheet: `palette_preview.jpg`.

| Palette | Body | Money | Enemy | Fields (pivot, number page, card highlight, Lift-out marker + bar) | Light pages |
|---|---|---|---|---|---|
| `white` (**default**) | white | white (or per `ACCENT_MODE`) | white (or per `ACCENT_MODE`) | near-black, yellow marker, black bar | charcoal |
| `metro` | white | acid green | red with glow | near-black, yellow marker, black bar | charcoal |
| `pantone1` | Ethereal Green cream `#FAF9E5` | Super Sonic `#326EE7` with glow | Super Sonic with glow | Surf the Web `#0C0E84` | Surf the Web ink on cream |
| `pantone2` | cream | Super Sonic with glow | **knockout**: cream on a tight Surf block | Surf the Web | Surf the Web on cream |

## Reel settings (`06-cut/kino.json`)

```json
{ "style": "metro", "palette": "white",
  "metro": { "enemy": ["North Korea"], "reflect": ["first principles"], "title": ["The Wolf of Wall Street"],
             "logos": { "Binance": "04-visuals/logos/binance.png" },
             "labels": { "6.3": "STOLEN", "North Korea": "THE THIEF" } } }
```

## Placed automatically by `build_kino.mjs`

| Component | Look | When |
|---|---|---|
| `MetroCaptions` → `MetroPhrase` | The caption system above. Hand overrides per segment in `captions.kino.json`: `metro: {sizes, colors, fonts, layout, scrim}`. | Every caption segment |
| `Shot` / `Still` | Matte colour grade, slow push, crop and focus as in editorial | Every video or image |
| `LiftOut` + `SourceChip` | Page sharp, then a dark blur; the sentence in the caption face (white, tight); a **yellow highlighter** sweeps the key phrase on the VO (ink `#111` on it); the source on a **black bar** | Page receipts |
| `NameTag` | Bottom-left: a white dot and the name in the caption face (title case), the context smaller and dimmer under it ("• Ilya Sutskever / OpenAI co-founder · Dwarkesh Podcast") | `shot.quote.name` |
| `FreeLine` | The quote's own words in M, low in frame | `shot.quote.words` |
| `Pivot` | A hard cut to near-black; the line as a right-aligned stack (S), its last word slammed XL (1.9× → 1 in 4 frames, one decaying shake) | `kind: "slate"` |
| `Count` | The number in the caption face (tracking −0.045), counting up from 85 % over 0.35 s; **acid green for money**, white otherwise; the unit under it after it lands; footage dims | type event `money` / `count` |
| `SerifWord` | A year or big word: XL white in the caption face | type event `year` |
| `LogoRow` | Logo image or XL white name landing like a word | type event `logo` |
| `StrikeWord` | A white XL word struck through in red left to right, the replacement under it | type event `strike` |
| `Punch` | XL white slam; `style="condensed"` gives Anton yellow caps for a film title | type event `title` |
| `Finish` | Fine grain everywhere and a vignette on footage | Always |

## Graphics pages (gfx.tsx), on request

Request one with `{"kind": "gfx", "gfx": {"use": "<Name>", "props": {…}}}`. Props are given in reel seconds.

| Component | Look | Props |
|---|---|---|
| `HeadlineCard` | A white card (r22, soft shadow); outlet and date small and dim; the headline in the caption face, charcoal; a **yellow highlighter** sweeps the key phrase. Over dimmed footage, paper or dark. | `outlet`, `date`, `headline`, `mark`, `markAt`, `logo?`, `bg` |
| `Polaroids` | Photo cards dropping in one by one, rotated ±4°, with a label under each | `items[{src, label, at, pos?}]`, `bg` |
| `LogoRow` | Logos or names landing on their words | `items[{name, at, src?}]`, `words`, `paper` |

## Primitives (kit.tsx)

All of these take ABSOLUTE frames.

| Primitive | What it is |
|---|---|
| `MetroPhrase` | The engine: `words: MWord[]` = {text, at, size S/M/L/XL/XXL, color white/charcoal/red/green/yellow, font sans/serif/condensed, slam?, logo?, build "chars"?}; `layout`; `scrim`; `paper` |
| `toLines` | Splits words into lines by size |
| `moneyIdx` | Finds money words in a phrase |
| `isConnective` | Tells connective words from content words |
| `Count`, `SerifWord`, `StrikeWord`, `Punch`, `Pivot`, `NameTag`, `FreeLine`, `Paper`, `Finish` | The pieces the build places (above) |
