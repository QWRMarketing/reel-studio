
## 2026-11-06 · receipts · DECISION
User chose receipt look B · Lift-out. Built as `kit/kino-template/edo/receipts.tsx` (LiftOut + SourceChip), tokens in tokens.ts (Newsreader serif, LIFTOUT, CHIP). Verified in Kino (smoke project Z5TGonhMIs) across the whole move.

## 2026-11-06 · receipts · PROBLEM
The Atlantic's CSS uses smooth scrolling: the capture measured the phrase mid-frame but the screenshot caught the page still gliding (proof didn't match its box).
FIX: headline.py forces instant scrolling and re-measures after the screenshot, re-shooting if anything moved. Recaptured as atl2.png.

## 2026-11-06 · captions · FIX
Subtitles overlapped the start of the lift-out and one reappeared inside it. phrases.py now ends a phrase at a lift-out's first frame, starts a straddling one at its last frame, hides those fully inside; only pages that really render as a lift-out (have a captured sentence) count.

## 2026-11-06 · publish · PROBLEM
final_qa: export 12.87 s vs cut 12.00 s, 0.83 s black at the end. A caption segment (and the VO clip) ran past the cut's END; Kino sizes the composition to its longest clip.
FIX: build_kino.mjs clamps caption segments, type events and the VO clip to END. Master passed (-14.0 LUFS, TP -2.0). look_check correctly flagged the bright Google test clip (S003/S007/S011).

## 2026-11-06 · style · DECISION
The user disliked the edo kit's fonts and its single motion style and asked for the AGI money reel's caption/motion look
(Kino t_w4l968bN). Ported as motion pack `editorial` (kit/kino-template/styles/editorial/, menu MENU.md, packs README),
now the default in build_kino.mjs and phrases.py (`"style": "edo"` in kino.json keeps the old kit). Second user call
mid-port: NO black-and-white footage → footage defaults to a colour grade (`look` "color"; "lowkey"; "mono" opt-in only),
grain always, dot screen opt-in (`dots`).
Smoke test shotlist gained test shots for the pack: S005 → pivot slate (S006 merged), S007 → quote with name tag
(label "TEST CLIP", not a real person), S009 → gfx LogoRow page (S010/S011 merged). Original shotlist kept in the
session scratchpad only.

## 2026-11-06 · style · PROBLEM
First sheet (editorial_1_first.jpg): white captions vanished on bright colour plates (the AGI reel's B&W footage was
dark); the name tag's detail line was invisible; the logo page's words repeated in a caption under it; the count's own
caption repeated "$14,810".
FIX: FilmLine draws a soft elliptical scrim (CAPTION.scrim 0.42) + firmer shadow on footage; NameTag detail on a dark
chip; build_kino reflows captions around "quiet" ranges (pivot page, quote words, gfx pages with `words`) and counts
(the line ends where the count lands and drops the unsaid words; it starts again after a range with the words still to
come); other big type pushes an overlapping mid line to 82 %. Verified on editorial_2_fixed.jpg and
editorial_3_final.jpg.
Kino calls: 3 × projectScreenshot (Z5TGonhMIs).

## 2026-11-06 · style · DECISION (HUMBL theme)
The editorial pack now has themes. `theme.humbl.ts` is the DEFAULT: the HUMBL Liquid Chrome system (humbl-design-system.html plus the qwr-humbl-design skill, HUMBL only). `theme.agi.ts` is the AGI reel's own look. The build writes the mount's `editorial/style.ts` from kino.json `"theme"`.

The AGI reel keeps layout, sizes, spacing and build-on-the-syllable timing. HUMBL supplies colours, fonts (Hanken Grotesk, DM Serif Display, Archivo), liquid glass, hairline r22, and the easings (.22,1,.36,1) and (.7,0,.2,1).

Signature: the key word in DM Serif Display italic with the iridescent gradient (#8FA6C4→#6E8BFF→#9B8CFF) and the blue glow.

Captions use variant A: a dark liquid-glass strip, Hanken body in #F2F5FA with the AGI shadow. Punch is iridescent serif (Archivo 800 Azure stays an option). The pivot sits on the dark slab.

Proof sheets:
- `kit/kino-template/styles/editorial/humbl_preview.jpg` (PIL design proposal)
- `kit/kino-template/styles/editorial/humbl_render.jpg` (the real components rendered locally in motion-studio, harness `src/edopack` + `scripts_edopack_stills.mjs`, stubs for kino and @remotion/effects)

Smoke mount rebuilt with the HUMBL theme. No Kino screenshot of the HUMBL build: the 3-call budget was spent on the first editorial checks.

## 2026-11-06 · style · DECISION (metro pack = default)
The user rejected the HUMBL captions in Kino ("this humbl style is not working at all"). They asked for the Metromedia captions ("works every time") and do not want the GTA build's blue key words.

New pack `kit/kino-template/styles/metro/`, ported from docu-reel engine/src/Captions.tsx and following metromedia-study REPORT §4 and STYLE.md:
- Helvetica Neue Bold look, one weight, emphasis by size
- white, charcoal on light pages, acid-green money, one red enemy name, serif-italic questions
- 3-frame word entrance, phrases that re-centre and drift
- matte colour footage and grain

It is now the DEFAULT in build_kino.mjs and phrases.py (≤ 5-word phrases). editorial/HUMBL and edo stay selectable.

## 2026-11-06 · style · PROBLEM
Kino refused `metro/heros.ts`: "Large base64 data: URIs are not allowed in project code". Kino also rejects .otf as media.

FIX: the font stack is "TeX Gyre Heros" (used once kit/fonts/texgyreheros-bold.otf is installed on this PC, Install for me, no admin) → Arimo Bold (Google) → Helvetica. The font was not installed automatically, because that changes the user's system.

Kino check (2 calls, the first failed on the base64): metro renders. The single word "pay" in white over a bright plain article page was unreadable. FIX: plain page receipts count as paper, so captions there go charcoal.

Sheets: metro/metro_preview.jpg (rows 1–3 Heros, row 4 Arimo = Kino today).

## 2026-11-06 · style · DECISION (metro palette + options)
The user rejected the acid green and both Pantone mappings.

- metro/style.ts PALETTE "white" is the new default: all white, emphasis by size, serif glow for questions only.
- ACCENT_MODE none | yellow | red | underline | knockout | label covers the money / enemy moment (default none).
- Layout presets per phrase: center | row | lower | stack-right/left | flank | split | label | space.
- build_kino picks the preset automatically: punch → center slam; long calm line on a quiet shot → lower, row or stack, rotating. A shot's `cap` overrides; a hand-set layout is never touched.
- Sheets: metro/options_preview.jpg (= accent_preview.jpg) and palette_preview.jpg (the Pantone study).
