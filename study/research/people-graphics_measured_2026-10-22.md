# People from photos — measured on the 9 approved reference windows

22 Oct 2026. Follow-up to `people-graphics_2026-10-22.md` §6. The user approved **only the pinned windows** (✔): R1, R3,
R4, R5, R7 (both windows), R13, R14, R16 → 9 clips from 8 videos, 234 s, in `study/people-refs/` (internal study only;
unpinned R2, R6, R8–R12, R15 were not downloaded).

**How it was measured**
- `engine/tools/critic/events.py` per clip → `study/people-refs/events/<id>.json`: cuts, per-shot hold, and animation
  events with *visible* duration, `front` (share of motion in the first third: ≈0.33 linear, ≥0.5 ease-out, ≤0.25
  ease-in) and `dup` (repeated frames → stepped motion). Self-check `tools/critic/events_check.py` passes. A visible
  ease-out duration is ≈ 1/1.5 of the nominal one (the tail moves < 2 px).
- 4 fps contact sheets (`study/people-refs/sheets/`) for every clip, and full-rate (30 fps) strips of the key moments
  (`study/people-refs/zoom/`): R14 pop-out, R16 marker circle, R07a icon swap, R01 tile stagger.
- Precision tags: **[ev]** events.py · **[30f]** counted on 30 fps strips (±1 frame) · **[4f]** counted on 4 fps sheets
  (±0.25 s, so rates are ±20 %).
- Metromedia short-form baseline (8 windows already on disk, `people-refs/baseline/`, same detector): events 2–8 frames
  at 25 fps (0.08–0.32 s), front 0.17–0.41, median shot 0.56–2.5 s, no stepped motion.

---

## 1. Per clip

| # | Source (window) | fps | Cuts / shot | What is on screen | Families |
|---|---|---|---|---|---|
| R01 | SunnyV2, YouTubers… (0:00–0:20) | 60 | 0 cuts in 20 s; hold 80 % [ev] | Black void; illustrated (cartoonised) portrait tiles with thin white borders and ±3–5° tilt pop in one per name, wired by curly coloured cables to a 3D YouTube logo; the camera pans down the "lineage board" the whole time; a name label types on; a webcam thumbnail in a frame gets a typewriter title, then pushes through to full screen with "Credit: Jaystation" bottom-left | RC, CO, CB, PX (2D pan), TX, FR |
| R03 | MagnatesMedia, Coca-Cola (0:55–1:20) | 24 | 3 cuts; shots 1.1–17.7 s [ev] | **Does not match §6's description** (no rocking cut-outs or outline logo in this window). Projector intro; archival TV ads projected in a film-gate frame (vignette, gate weave, orange light leaks); "1880's" timeline ruler under hero bottles; "BACKLASH AGAINST DOCTORS" in black bars revealed letter by letter (flicker); white/orange film-burn transitions; a stock actor as a period stand-in | FR, TR, TX, SC |
| R04 | Patrick Cc, Lil Dicky (0:00–0:25) | 30 | 0 hard cuts (all wipes/dissolves); hold 91 % [ev] | Full-bleed photo with slow tilt; name **handwritten on** in thin black marker (~1 s [4f]); photo slides off to a flat grey wall; three cut-outs fade in staggered into a lineup (backdrop drifts grey → lavender); second trio with 😂 emoji popping around them; red radial-gradient wipe with hearts into a tour poster, which pushes into a split | CO, RC, TX, SC, MR |
| R05 | Johnny Harris, European Imperialism (5:55–6:20) | 24 | 2 cuts [ev] | Physical map sheet tilts and settles on a desk; cloud dissolve to a parchment world map; a tiny cut-out Columbus head travels a dotted route (3.8 s and 4.8 s moves, front 0.30 / 0.67 [ev]); on arrival it scales up with a black "COLUMBUS" badge and a speech bubble that types (~30 chars/s [4f]); shrinks back, travels on; paper map inset pops in | PU (bubble, no lip-sync here), ID, CB, CO, TX |
| R07a | LEMMiNO, D. B. Cooper (5:50–6:20) | 60 | 0 cuts; hold 76 % [ev] | Near-black canvas. Left: description fields in small white caps (SEX / RACE / HEIGHT…). Right: flat white icons swap in every ~1.2 s (shirt → tie → shoes → sunglasses). The list scrambles out; the FBI composite sketch grows from a small card with a date tag; motion-blurred horizontal slides between sketch pairs (without / with glasses, then colour versions); a thin white line-art plane shrinks into the distance | ID, FF (comparison pairs), TR, RC |
| R07b | LEMMiNO, D. B. Cooper (22:25–22:55) | 60 | 0 cuts; hold 95 % [ev] | Suspect card: B&W portrait in a square with a thin red border, name in small caps above, dash-bulleted facts typing on line by line as they are said (~30–45 chars/s [4f]); an evidence photo grows from a point to a large white-bordered card over it and back; for a quote the card blurs and dims and the quote types centred; facts type off at the end | ID, TX, MR (focus pull) |
| R13 | Mohit G., Napoleon breakdown (4:17:33–4:18:03) | 60 | first 5.6 s = "OUTRO" title, then 7.3 s black **inside the source**; usable 17 s | Painting puppet: Napoleon's arm moves from pointing to hand on chest, head turns; slow camera pan with parallax between window/city and figure (below the event threshold = very slow); deep-red box labels with cream wide caps type on per letter ("DEC 1799" ≈ 6 chars/s, "LE PREMIER CONSUL" ≈ 14 chars/s [4f]), hold ≈ 2 s, fade | PU, PX, TX |
| R14 | Motion Nations, Image Pop (0:00–0:20) | 60 (30 fps animation) | 8 cuts; beats 2.3 s, letter intros 0.87 s [ev] | **Pop-out recipe**, see §2.1. Flat light-grey or near-black plate; scattered letters assemble; a thick marker loop in one colour per person; the photo rectangle cuts in; the cut-out breaks the top edge; name sandwiched photo < name < cut-out; loop weaves in front of and behind the person | CO, TX, TR (stroke) |
| R16 | AEffecto, Vox-style tutorial (0:00–0:29) | 30 | 0 cuts; long camera moves 2.3–5.0 s [ev] | Grey paper wall with window-blind light stripes; serif title types on; torn-paper photo slides in, red ink blots; flat cut-out ship / iceberg / moon, "1912" written on under a yellow highlighter wipe; top-down desk of newspaper props; investigation board: taped polaroid, "EDWARD SMITH" typewriter + "CAPTAIN" tape tag, red threads to other photos, red marker circle round the face (§2.6) | CB, TX, TR, MR (torn paper), ID, FF |

**Family coverage across the 9:** TX 8 · ID 4 · CO 4 · TR 4 · CB 3 · RC 3 · MR 3 · PX 2 · FR 2 · PU 2 · FF 2 · SC 2.
**Not seen in any pinned clip:** duotone, spotlight on a group photo, freeze-frame intro, stamp slam, eye-aligned
flipbook, silhouette reveal, multi-plane photo parallax with measurable amount, deliberate stepped (12–14 fps) motion
(`dup` ≈ 0 everywhere; R14's 0.48 is 30 fps animation in a 60 fps upload). Their defaults stay estimates.

---

## 2. Recipes with measured numbers

### 2.1 Pop-out portrait with the name sandwiched (R14) — strongest short-form match
1. Plate: flat light grey (~#ececec) or near-black (~#222). One accent colour per person (blue / red / yellow).
2. Name in heavy geometric sans caps, white, letters scattered at random offsets and sizes, assembling into the line.
3. A marker loop (rounded caps, ≈ 1/50 of frame width ≈ 35–40 px at 1080p) draws around the name.
4. The photo rectangle (no border) **cuts in at ≈ 115 % and settles to 100 % in 8 frames @30 = 0.27 s [30f]**, hard
   ease-out (front 0.63–0.65 [ev]); the letters lock into line on the same 0.27 s.
5. The same-size cut-out sits above the rectangle and breaks its top edge (bat / head ≈ 25–35 % of the rectangle's
   height above it). Layer order: plate < loop (back half) < photo < name < cut-out < loop (front half).
6. Hold ≈ 1.2 s with a slow drift (≈ 1–2 %/s), beat ≈ 2.3 s, hard cut to the next person.

### 2.2 Suspect / dossier card (R07b)
- Square B&W portrait ≈ 17 % of frame width, thin red border (≈ 4 px at 1080p), name in small caps above it.
- Facts as dash bullets to the right, **typed on as they are said, ≈ 30–45 chars/s [4f]**, one line per VO clause.
- Mostly still: 95 % of the 30 s is hold [ev]. The life comes from the typing.
- Evidence insert: grows from a point to a large white-bordered card over ≈ 0.5 s [4f], then shrinks back.
- Quote: the card blurs (≈ 8 px) and dims (≈ 50 %), the quote types centred, the blur lifts afterwards.

### 2.3 Description dossier for a person with no photo (R07a)
- Field list in small caps left; one flat white icon per trait right, **every ≈ 1.2 s [4f]**.
- Icon entry: **scale from 0 over ≈ 14 frames @30 = 0.47 s, ease-out [30f]**; exit: **3 frames, slide right with motion
  blur [30f]**. The exit is ≈ 1/5 of the entry, more asymmetric than motion-stack rule 2 (40–50 %).
- Every icon keeps drifting slowly after landing (liveness without moving the text).
- Then the real likeness: a small card grows to a large one (≈ 0.3 s [4f]); comparison pairs side by side; horizontal
  slides with motion blur between pairs.

### 2.4 Lineage / roll-call board (R01)
- Black void; one tile per name, illustrated or photo, thin white border (≈ 4 px), tilt ±3–5°.
- **Entry: fade + scale ≈ 0.9 → 1 over ≈ 5 frames @30 = 0.17 s [30f]; stagger 0.5–0.8 s [30f]** (one per name as the VO
  says it).
- Coloured cables draw between tiles and the hub logo.
- The camera pans continuously and almost linearly (front 0.28 [ev]); 20 s with no cut. Too slow for short-form;
  compress the pan to the beat.
- Exit by pushing through a framed thumbnail to full screen; credit lower-left.

### 2.5 Person as a map icon with a speech bubble (R05)
- Cut-out head ≈ 2–3 % of frame width travels a dotted route on a parchment map (moves of 3.8–4.8 s [ev]).
- On arrival it scales up ≈ 3×, with a black name badge below and a white speech bubble that types (≈ 30 chars/s [4f]),
  then shrinks back to icon size.
- Stylised (no lip-sync in this window), so no disclosure is needed.

### 2.6 Investigation board with a marker circle (R16)
- Grey paper wall plus a window-blind light gobo (diagonal stripes, nearly still over 1.6 s [30f]).
- Taped polaroid, typewriter name, tape tag with the role, red threads (≈ 3 px) to surrounding photos.
- **Marker circle: starts at ≈ 1 o'clock, draws counter-clockwise, closes in 20 frames @30 = 0.67 s, then overshoots
  past the start for ≈ 10 frames (0.33 s) [30f]**; thick red marker (≈ 18–24 px at 1080p). Close to motion-stack
  rule 13 (0.5 s) but slower, and it overshoots.
- A highlighter box wipes behind a date before the date is written on.

### 2.7 Painting puppet with typed labels (R13)
- Rigged painting: one limb plus the head move; the camera pans slowly with background/figure parallax.
- Label: a deep-red box with cream wide caps; **letters type in at 6–14 chars/s [4f]** (slower for short labels), hold
  ≈ 2 s, fade.

### 2.8 Archive projection (R03) and cut-out lineups (R04)
- R03: archival clip inside a film-gate frame (vignette + gate weave), orange light leaks over 0.5–1 s, film-burn
  white-outs as transitions, titles in black bars revealed letter by letter.
- R04: name written on in thin marker over ≈ 1 s; cut-outs fade in staggered (≈ 0.25–0.3 s apart [4f]) on a flat
  backdrop that slowly changes colour; emoji pops of 4–6 frames around the people; radial gradient wipe as the transition.

---

## 3. Against the Metromedia baseline

| | Metromedia short-form (8 windows) | Pinned references (long-form + tutorials) |
|---|---|---|
| Shot length | 0.56–2.5 s median | 2.3 s (R14) to 30 s with no cut (R01, R07, R16) |
| Visible entry | 2–8 frames @25 (0.08–0.32 s) | 0.17–0.47 s (pop-out 0.27 s, tile 0.17 s, icon 0.47 s) |
| Easing (front) | 0.17–0.41 | 0.15–0.35 for camera moves; 0.63–0.65 for pops (R14) |
| Hold share | low (cuts carry the rhythm) | 76–95 % (typing and drift carry it) |
| Stepped motion | none | none deliberate |

**What to take:** the *devices and their entry timings*, not the long-form holds. The pop-out (2.3 s beat) already runs
at short-form pace. Dossier typing, icon swaps and the marker circle fit a 1.5–3 s beat if the hold is cut to the VO line.

---

## 4. What our engine needs (ties to the P1 list in `people-graphics_2026-10-22.md` §5.2)

1. **Pop-out** (P1 #4): `popout` cut-out above an inset, `phrase.behind` between them, entry 115 % → 100 % in 0.27 s
   with expo-out, plus a **marker loop** annotation that can go behind and in front of the cut-out (two halves). The
   motion-stack phase 1 ink kit (scribble-circle / ink-arrow) covers the stroke draw.
2. **Dossier card** (P1 #5): photo + border colour from the pack (`pack.mark`) + bulleted facts, each typed on its VO
   word range at ≈ 35 chars/s; `evidence` overlay that grows from a point (0.5 s); quote mode = blur 8 px + dim 0.5.
3. **Trait icons** for a person with no photo: icon entry scale-from-0 0.47 s ease-out, exit 3 f slide + blur, and drift.
4. **Roll-call board**: the existing `space` / `tilt-wall` kinds plus `links` drawn as cables (P2 in §5.2, promote to
   P1 for roll calls); tiles 0.17 s fade-scale, stagger on the name words.
5. **Map icon**: the `map` card's `route` plus an image marker that travels it, scales ×3 on arrival, badge + bubble.
6. **Marker circle** default: 0.67 s counter-clockwise from 1 o'clock + 0.33 s overshoot, 20 px at 1080p.
7. **Typed labels in boxes** (R13, R03): a label overlay with per-letter type-on at 6–14 chars/s, 2 s hold.
8. Film-gate frame + light leak + burn transitions: `@remotion/effects` `lightLeak()` in the motion-stack plan.

Not supported by these references (keep as estimates, verify before building): duotone, spotlight, freeze intro, stamp,
flipbook, silhouette, measured parallax amounts, stepped motion.
