# Motion packs

A pack is one complete look for a reel: type, captions, big type, footage treatment, receipts, graphics pages and
the finish. Each lives in its own folder, and the build copies it into the Kino mount (`<mount>/<pack>/…`). The reel
picks its pack, so every video can choose from a growing menu. Packs share the same data contracts:
- `04-visuals/shotlist.json`
- `07-captions/captions.kino.json`
- `07-captions/type-events.json`
- page receipts from `headline.py`
- `03-voice/words.json`

Switching packs is therefore a rebuild, not a re-edit.

| Pack | Folder | Look | Status |
|---|---|---|---|
| `metro` | `styles/metro/` (menu: `metro/MENU.md`, sheet `metro/metro_preview.jpg`) | The Metromedia House caption system from the docu-reel engine. Helvetica Neue Bold look ("TeX Gyre Heros" when installed, else Arimo Bold), one weight, emphasis by SIZE. White with a soft shadow; charcoal on light pages; acid green for money; ONE red enemy name; serif italic for questions; no blue. Words land on their onset and phrases re-centre and drift. Matte colour footage, grain. | **Default** (2026-11-06, the user's pick) |
| `editorial` | `styles/editorial/` (menu: `editorial/MENU.md`) | The AGI money reel's layout grammar and kinetic timing, dressed by a **theme**. `humbl` (the theme's default): the HUMBL Liquid Chrome system. Hanken captions sit on a dark liquid-glass strip with the key word in DM Serif Display italic and the iridescent gradient; white pages, hairline r22 cards, a dark-slab pivot. `agi`: the AGI reel's own look. COLOUR footage under grain. | Selectable (`"style": "editorial"`) |
| `edo` | `../tokens.ts`, `../edo/`, `../captions/` | The first kit. Small Inter subtitles in a 42 % column with a key box, white Inter money counts over a dimmed plate, colour low-key grade, black pivot slate. | Kept for comparison and old reels |

## Choosing a pack for a reel

Pick the pack in `06-cut/kino.json`:

```json
{ "style": "metro", "metro": { "enemy": ["North Korea"] }, "look": "color" }
```
or `{ "style": "editorial", "theme": "humbl", "look": "color", "dots": 0 }`.

- **`theme`** (editorial only) is `humbl` (default) or `agi`. The build writes the mount's one-line `style.ts`, so
  a theme change needs no `--kit`.
- **`style`** is `metro` (default), `editorial` or `edo`. Metro reel settings go under `"metro"`: `enemy`,
  `reflect`, `title`, `logos` (see `metro/MENU.md`). You can also pass `--style=edo` to `build_kino.mjs`, or set the `STYLE`
  environment variable.
- **`look`** is a grade name from the pack's `style.ts` `GRADES` (`color` by default, or `lowkey`), `none`, or
  `mono` (the AGI reel's black and white, only if asked for).
- **`dots`** above 0 turns the AGI dot screen on.

The pack also changes the captions. `phrases.py` reads the same `style`:
- metro makes phrases of up to 5 words;
- editorial makes phrases of up to 6 words;
- both mark `serif` and `red`;
- edo makes phrases of up to 9 words with a key box.

Re-run it after switching.

**Fonts in Kino:** Google Fonts, fonts installed on this machine, or a URL. Kino refuses `.otf` media and embedded
base64 font data. That is why metro's TeX Gyre Heros is an install (`kit/fonts/texgyreheros-bold.otf`, Install for
me) with Arimo as the fallback.

## Receipts

The chosen receipt look stays **B · Lift-out** in every pack. Each pack carries its own `receipts.tsx` restyled to
its type:
- **editorial / humbl:** DM Serif Display sentence, an iridescent wipe on the key phrase, a glass source pill.
- **editorial / agi:** Newsreader, the yellow marker, a typed mono stamp.
- **metro:** the sentence in the caption face (white, tight), a yellow highlighter on the key phrase, a black
  source bar.

## Adding a theme (the quick way to a new look)
A theme is one file, `styles/editorial/theme.<name>.ts`, with the same exports as `theme.humbl.ts`:
- **Tokens:** `C`, `GRAD`, `ROLE` (font families by role), `EASE`, `T`, `R`, `CAPTION`, `CAPTION_FONTS`,
  `CAPTION_STYLE`, `KEYWORD`, `PUNCH_STYLE`, `ACCENT`, `GRADES`, `LOOK`, `MONO`.
- **Helpers:** `glass()`, `solidGlass()`, `strip()`, `hairline()`, `cell()`, `iriText()`, `iriGlow()`.

If you add a new font family, also add a loader to `kit.tsx` (`LOADERS`).

Proof it locally without Kino: copy the pack into `<motion-studio>/src/edopack/editorial/` (the separate motion-studio workspace) and run
`node scripts_edopack_stills.mjs caption:M2:60 punch:x:40 pivot:x:50 count:M2:40 logo:x:40 chart:x:40 liftout:x:90`.
Stubs stand in for `kino` and `@remotion/effects`. Stills land in `out/edopack/`.

## Adding a pack

1. Copy `editorial/` to `styles/<name>/` and change `style.ts` (palette, fonts, timings, grades), then the
   components.
2. Keep the exports the build calls with the same props:
   - `kit.tsx`: `Count`, `Finish`, `FreeLine`, `NameTag`, `Pivot`, `Punch`, `SerifWord`, `StrikeWord`
   - `shot.tsx`: `Shot`, `Still`
   - `receipts.tsx`: `LiftOut`
   - `captions.tsx`: `EditorialCaptions`
   - `gfx.tsx`: `LogoRow` plus any pages
3. Add the name to `build_kino.mjs` (`STYLE` check and `PACK` file list) and a row here. Write its `MENU.md`.
4. Test on `reels/_smoke-test` (Kino `Z5TGonhMIs`): the shotlist there has a pivot slate (S005), a quote with a name
   tag (S007), a graphics page (S009), a Lift-out (S013–S019) and a count (S021). Use one `projectScreenshot` with
   these times: 0.9, 2.2, 2.85, 3.95, 7.6, 11.2.
