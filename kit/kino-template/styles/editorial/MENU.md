# Motion menu: pack `editorial`, theme `humbl` (default)

The pack has two parts:
- **Layout and timing:** **how** type is placed comes from the AGI money reel (Kino `t_w4l968bN`, render
  `Downloads/AGI_Money_v4.mp4`): the layout grammar, sizes, spacing, build-on-the-syllable timing, punch pages, name
  tags and cards.
- **The look:** a theme supplies every colour, gradient, radius, shadow, easing curve and font.

**The default theme is `humbl`**, the HUMBL "Liquid Chrome" design system (`Downloads/humbl-design-system.html` and
the qwr-humbl-design skill, HUMBL part only). `agi` is the reference theme with the AGI reel's own look. To pick one,
set `"theme"` in `06-cut/kino.json`; the build writes the one-line `style.ts`.

**What the user picked (2026-11-06):**
- **Footage is colour under grain.** Black and white (`look: "mono"`) and the dot screen (`dots`) are opt-in only.
- **The HUMBL signature is the key word:** DM Serif Display italic filled with the iridescent gradient
  (`#8FA6C4 → #6E8BFF → #9B8CFF`, 100deg, background-clip text) plus the blue glow.
- **Proof sheets:**
  - `humbl_preview.jpg`: the design proposal, with three caption variants over two bright and two dark frames, two
    punch styles, the count, and a name tag with a card.
  - `humbl_render.jpg`: the real components rendered locally through motion-studio.
  - `caption_colours.jpg`: the earlier colour study.

## HUMBL rules the theme enforces

| Area | Rule |
|---|---|
| Surfaces | Pure white `#FFFFFF` (raised `#F4F7FB`) or pure black, with the slab at `#06070B`. Never cream, never warm grey. |
| Accent | One blue. Azure `#2E86FF` is current (on footage or dark: `#3D9BFF`); Electric `#3D5AFF` / `#6E8BFF` is the alternative. Teal is reserved for the Challenge register and never used. |
| Type | Three families only. **Hanken Grotesk** for body (400) and labels (600 caps, .13em). **DM Serif Display** for titles, figures and the italic key word. **Archivo 800** for the alternative punch (−.03em, lh .96). Mono is retired. No outline text. |
| Materials | Liquid glass: translucent fill, blur 17, saturate 165 %, a 1px rim, an inset top highlight and a soft shadow. Hairline grids r22 with 1px gaps (no border-in-border). The dark slab carries a radial blue glow. |
| Motion | Reveals use `cubic-bezier(.22,1,.36,1)` with a 30 px rise over 5–6 frames. Snaps use `cubic-bezier(.7,0,.2,1)` over 4 frames. Hard cuts. |
| Banned | Cream, outline text, mono micro-kickers, tickers, counting-stat **strips** (one count on its own beat is fine), emoji. Icons are Lucide at 1.5px stroke only. |

## Placed automatically by `build_kino.mjs` (the reel's data decides)

| Component | HUMBL look | When | Data | AGI ref |
|---|---|---|---|---|
| `EditorialCaptions` → `FilmLine` | The AGI line (96 px, gap .26em, 1–2 balanced lines, builds on the syllable, 30 px rise out of a blur, ×1.04 creep). Body in Hanken 400 `#F2F5FA` with the AGI shadow on a **dark liquid-glass strip** (variant A); key words in DM Serif italic, iridescent across the whole run, with the glow. On a page: ink body, light gradient. | Every caption segment | `captions.kino.json`: `serif` + `red` (both become key words), `style.top` | 0:14 "for *personal satisfaction*" |
| `Shot` / `Still` | Colour grade `color` (or `lowkey` / `none` / `mono`), slow push, optional speaker focus falloff | Every video or image shot | `asset`, `look`, `grade`, `focus`, `pushDir`, `dim` | 0:09 |
| `LiftOut` + `SourceChip` | Page sharp, then a dark blur; the sentence in DM Serif Display; the key phrase wipes from ink to iridescent italic on the VO; the source on a dark glass pill (Hanken caps, gradient dot) | Page receipts | headline.py page + sentence + source | (ours) |
| `NameTag` | Glass pill with a gradient dot and NAME in Hanken 600 caps, typed in. Detail line in caption ink. | `shot.quote.name` or a sidecar `<clip>.json` | `{name, detail}` | 0:09, 0:55, 1:18 |
| `FreeLine` | The quote's own words, AGI quote timing, at y 72 % | `shot.quote.words` | `[[text, sec], …]` | 1:22 |
| `Pivot` | A glitch-in (blue family plus ink blocks) on the **dark slab** with the radial glow; the line in dark-glass pills; the last word (or `shot.punch`) slams in as the iridescent serif | `kind: "slate"` | VO words, `punch` | 1:09, 1:59 |
| `Count` | DM Serif italic iridescent figure with the glow over a dimmed plate; the unit in Hanken under or after it. The caption ends where the count lands. | type event `money` / `count` | `value`, `from`, `prefix`, `unit` | ~0:50 |
| `SerifWord` | A big iridescent serif year | type event `year` | `value` | — |
| `LogoRow` | Dark glass cells over footage, or a hairline r22 grid on a page; a logo or the name in DM Serif, with a Hanken caps label | type event `logo` (`src` = logo image) | `value`, `src` | 0:46 |
| `StrikeWord` | An Archivo 800 word with a glowing accent strike; the replacement in iridescent italic | type event `strike` | `value`, `to` | 0:50 |
| `Punch` | The theme's punch (iridescent serif by default) | type event `title` | `lines` | 1:59 |
| `Finish` | Grain always; soft vignette on footage; dot screen only if `dots` > 0 | Always | `kino.json` `dots` | — |

## Graphics pages (gfx.tsx), on request

Request one with a shot `{"kind": "gfx", "gfx": {"use": "<Name>", "props": {…}}}`.

How the props are read:
- **Times are reel seconds.** The build converts the keys `at`, `start`, `end`, `wordAt`, `subAt`, `split`, `fall`,
  `printEnd`, `replaceAt` and `strikeAt` to frames.
- **`words`** is a list of `[text, seconds]` pairs, or `"vo"` to use the voice-over words inside the shot. A page
  with `words` sets the spoken line itself, so the caption steps aside.
- **Asset paths** (keys of `kino.json` media) become `kino:` ids.
- **`paper: false`** lays the page over the footage instead of on the white page.

| Component | HUMBL look | Fits | Key props |
|---|---|---|---|
| `LogoRow` | A hairline r22 grid, one cell per company (logo, or the name in DM Serif), a caps label, popping on its word | "Samsung, SK hynix and Micron" | `items[{name, at, src?}]`, `words` |
| `LineChart` | A hairline card that draws itself: DM Serif title, caps axis labels, an ink line, an Azure tail with glow, an italic accent label | "record low", "almost doubled" | `title`, `source`, `points`, `yTicks`, `xTicks`, `unit`, `highlightFrom`, `label` |
| `ReceiptPrint` | A receipt printing from a slab-black slot, Hanken tabular, the total in accent, an iridescent word beside it | Itemised money | `rows`, `total`, `word` |
| `SliceCircle` | Footage in a circle, a wedge pulled out (solid-gradient fill, accent outline), an iridescent word | "your slice of" | `src`, `src2?`, `deg`, `word`, `label` |
| `IconCards` | A hairline grid of Lucide 1.5px icons with DM Serif labels; the one that matters in accent and iridescent | Verb or thing lists | `items[{label, at, icon, red?}]` |
| `MontageGrid` | An r22 card swapping every 3 frames with a glass label, beside an iridescent serif word | History runs | `items`, `step`, `word`, `sub` |
| `TilePunch` | Up to 4 r22 corner tiles with the punch word between them | Section punch | `tiles`, `text`, `at` |
| `PortraitQuote` | A portrait tile, the name tag, the quote word by word (ink body, iridescent key words) | A quote with no usable video | `src`, `name`, `detail`, `words`, `serif`, `red` |
| `SplitBar` | Two pills: ink and the solid accent gradient, with Hanken caps labels | "80 cents of every dollar" | `left`, `right`, `startPct`, `endPct`, `start`, `end` |
| `CountPage` | One big iridescent serif count on the white page, with a line above | A count that deserves a page (never a strip) | `value`, `start`, `end`, `prefix`, `suffix`, `unit`, `words` |

Example:

```json
{"shot": "S014", "t0": 6.70, "t1": 9.90, "kind": "gfx",
 "gfx": {"use": "LogoRow", "props": {"words": "vo",
   "items": [{"name": "Samsung", "at": 6.9, "src": "05-receipts/logos/samsung.png"},
             {"name": "SK hynix", "at": 7.7}, {"name": "Micron", "at": 8.8}]}}}
```

## Primitives (kit.tsx), for new pages

All of these take ABSOLUTE frames.

| Primitive | What it is |
|---|---|
| `Paper` | The white page |
| `Slab` | The dark slab with its glow |
| `Spread` | Narration in glass pills, `dark` on the slab |
| `FilmLine` / `FreeLine` | Caption and quote lines |
| `SerifWord` | Figures and titles; `iri` for the gradient |
| `Punch` | `style` `serif` or `archivo` |
| `Pivot` | The pivot page |
| `Count` | `tone` `film` or `page` |
| `NameTag` | The speaker tag |
| `StrikeWord` | Strike-through plus replacement |
| `Stamp` | An accent-bordered glass pill |
| `Glitch` | Slice glitch |
| `Crumble`, `Crack`, `Multiply` | Word effects |
| `BlackLine` | Closing card on the slab |
| `PhotoTile` / `VideoTile` | r22 hairline tiles |
| `Montage` | Swapping framed picture |
| `Drift` | Camera push for a page |
| `Finish`, `Grain`, `DotScreen` | The finish |

Tokens and helpers live in the theme file:
- **Tokens:** `C`, `GRAD`, `ROLE`, `EASE`, `T`, `R`, `CAPTION`, `CAPTION_STYLE`, `KEYWORD`, `PUNCH_STYLE`,
  `GRADES`.
- **Helpers:** `glass()`, `solidGlass()`, `strip()`, `hairline()`, `cell()`, `iriText()`, `iriGlow()`.

## Switches (theme.humbl.ts)

| Switch | Values |
|---|---|
| `CAPTION_STYLE` | **`strip`** (dark liquid-glass, variant A) · `lightstrip` (white glass with ink body, B) · `scrim` (shadow only, C; fails on bright plates) |
| `PUNCH_STYLE` | **`serif`** (iridescent DM Serif italic, PUNCH 1) · `archivo` (Archivo 800 Azure on a glass block, PUNCH 2) |
| `CAPTION_FONTS` | **`humbl`** (Hanken + DM Serif Display) · `agi` (Inter Tight + Instrument Serif; not HUMBL-compliant) |
| `KEYWORD` | **`iri`** · `solid` |
| Caption ink | `C.caption` (`#F2F5FA`) |
| Accent | `C.accent` / `C.accentDark` (Azure) |

## Rules that keep it working

- **Words land on the syllable.** Every word list comes from `03-voice/words.json`.
- **One iridescent word (or run) per screen.** Captions: the phrase's key word. Pages: the page's word.
- **Pages alternate with footage**, about one every 6–10 s, never two in a row.
- **Hard cuts.** Motion lives inside the shot.
