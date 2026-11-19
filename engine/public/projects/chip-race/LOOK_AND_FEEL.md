# Look & Feel Bible: "The chip race India started first" (Part 1)

This file describes how the video looks, moves and sounds, so you can make new motion graphics that belong in it.

The numbers are not eyeballed. They were read from the code that rendered the video (docu-reel engine, metromedia pack, chip-race storyboard, motionmaxxing beats) or measured on the final master.

**Units**
- Sizes are pixels on a **1920×1080** frame.
- Times are at **25 fps**: 1 frame (f) = 40 ms.
- Scale everything proportionally for other frame sizes.

![Contact sheet: 14 frames from the master](%USERPROFILE%/Downloads/chip-race_look-and-feel/contact_sheet.jpg)

The individual full-size frames are in `C:SERSASUSDOWNLOADSIP-RACE_LOOK-AND-FEELRAMES`:

| file | time in the master | shows |
|---|---|---|
| 01_slam_India | 3.45 s | XXL white slam over a dark metaphor plate |
| 02_label_and_black_bar_1987 | 5.05 s | source label top-left, "In / 1987," black bars |
| 03_yellow_highlighter | 6.30 s | black ink on the yellow highlighter, stacked left |
| 04_red_bar_burned_down | 14.25 s | M black bar over an XL red bar |
| 05_serif_skip | 19.80 s | small sans plus the serif-italic "skip." |
| 06_glitch_rewind | 19.07 s | the glitch transition (red/cyan slices) |
| 07_split_flank | 20.70 s | 1×2 split, captions flanking ("India" / "and Taiwan") |
| 08_slam_1976 | 23.75 s | "In" small above the "1976," XXL slam |
| 09_counter_19 | 32.45 s | count-up tag "19 · ENGINEERS SENT TO RCA" |
| 10_MM1_ruler_gap | 46.60 s | motion beat 1: steel ruler, wafers, red gap |
| 11_MM2_prints_burn | 57.20 s | motion beat 2: two prints, red stamps, bracket |
| 12_MM3_ledger | 66.20 s | motion beat 3: the ₹60 crore ledger in the fire room |
| 13_fire_red_bar_AI_label | 62.95 s | "AI reconstruction" label, "fire" XL red bar |
| 14_slam_destroyed | 67.70 s | the final XXL slam |

---

## 1. The feel, in one breath

**A matte, archival investigation.** It plays like a case file opened on a desk under one warm lamp.

- The footage is old, warm and a little washed out: no true blacks, no clean whites, gentle grain.
- On top of it sits **hard, bold, tightly tracked Helvetica**. It lands exactly on the spoken word, the way a newspaper headline gets set in front of you.
- A calm, low American narrator keeps the tone serious. Percussive sound design (impacts, sub-drops, shutters, stamps) punctuates the reveals.
- **One accent colour, red `#d8141c`, always means the same thing: India's fate.** It marks the turns of India's story: *approved → burned down → fire*, the "two years" gap, and "decade."
- Everything else is black, white, paper and the warm tones of the footage itself.
- The graphics are **physical objects**, not flat UI: a brushed-steel ruler, photo prints with white borders, red ink stamps, a paper ledger. They sit on paper or concrete, catch light, cast soft shadows, and burn.

**Five words:** matte · archival · editorial · percussive · restrained.

**It is NOT:**
- neon, glow, gradient text or chrome/3D type;
- swooping kinetic typography, emoji, or rounded "social" stickers;
- drop shadows on captions;
- more than one accent colour, or saturated or "clean" colour grading.

---

## 2. Format

| | value |
|---|---|
| Frame | 16:9, **1920×1080** |
| Frame rate | **25 fps** |
| Length | 70.03 s; the narration ends at 67.83 s, then a ~2 s tail |
| Safe area | **4%** on every side: 77 px left and right, 43 px top and bottom. No text crosses it. |
| Loudness | integrated **−14 LUFS**, LRA 2–5 |
| Voice | Artlist AI "Gravity": American, low and measured, about **2.57 words/s** (174 words) |
| Music | Gal Lev, "Left Behind" (album *True Crime*, 85 bpm): dark, pulsing, under the voice |

---

## 3. Palette

### Type and marks

| role | hex | notes |
|---|---|---|
| Caption white | `#ffffff` | plain words on dark plates, and text inside bars |
| Caption black ink | `#111111` | plain words on light plates. After the grade it reads as soft charcoal. |
| Bar black | `#0c0c0d` | the black caption bar (the pack's bar colour is `#0b0b0c`) |
| **Red, the only accent** | **`#d8141c`** | red bars, the MM1 gap, MM2 "decade.", stamps, label underlines, the ring on the lead wafer |
| Highlighter yellow | `rgba(247,229,90,0.9)`, about `#f7e55a` | marker behind black ink: "the fact to remember" |
| Off-white bar (unused here) | `#f4f3ef` | available as a white bar |
| Tan marker (unused here) | `rgba(217,196,154,0.9)` | available |

### Surfaces (motion beats and cards)

| role | hex |
|---|---|
| Graphics canvas (newsprint) | `#ece8de` |
| Paper page | `#f2f2f0` |
| Beat paper (with paper texture) | `#efece4` plus `paper001.jpg` tiled at 1100 px |
| Photo-print border | `#f6f3ea` |
| Concrete floor | `#b9b7b2` plus `concrete034.jpg` tiled at 820 px |
| Graphics ink | `#151515` |
| Soft ink (secondary text) | `#5f5b55` |
| Dark canvas | `#0d0d10` |
| Card | `#ffffff`, radius 22, shadow `0 18px 40px rgba(0,0,0,.22)` |
| Steel ruler | vertical gradient `#d9dadc → #a9abaf → #8e9095 → #b5b7bb → #6f7176`; engraving `#2b2c2f` |
| Ember orange | `#ffb347` with glow |
| Warm key light | `rgba(255,243,226,.28)` radial |
| Vignette dark | `rgba(10,10,12,.5)` (in the beats); `rgba(0,0,0,.38)` at the corners (master) |
| Text on fire (MM3) | `#f4f1ea` (big), `#e9dccb` (small) |

**Available in the house system, not used in this video:** green `#3ddc84`, blue `#1f5fd1`, cyan `#45e6d6`, teal `#1fb5a5` and navy `#1d2f6f`. Keep it that way: red is the only colour that carries meaning.

---

## 4. Typography

### Faces
- **Main family, for everything: TeX Gyre Heros**, a free, metric-compatible Helvetica. It reads as Helvetica Neue Bold.
  - **Bold 700**: all captions, slams, labels, numbers and beat titles.
  - **Regular 400**: only the small secondary lines inside the motion beats ("of imported machines,").
- **Accent: Instrument Serif Italic** (Google Fonts). Use it **once per video**, for a reflective or ironic word; here it is "*skip.*" in "Here's what they *skip.*"
- Fallbacks, in order: Helvetica Neue Bold, Arial Bold (wider, so tighten 1–2% more), Inter Bold (rounder).

### Rules
- **Sentence case, always.** Caps appear only in the tiny counter label ("ENGINEERS SENT TO RCA").
- Keep the punctuation as spoken: "1987," "India." "destroyed." The comma and full stop are part of the design.
- Use tabular numerals for anything that counts.

### Tracking and leading

| use | tracking (em) | After Effects tracking | line height |
|---|---|---|---|
| Captions (all sizes) | **−0.025** | −25 | **0.9** |
| Display titles (graphics) | −0.045 | −45 | 0.95 |
| Big numbers | −0.05 | −50 | n/a |
| Beat `.big` (104 px) | −0.035 | −35 | 118 px |
| Beat `.mid` (72 px) | −0.03 | −30 | 84 px |
| Beat `.small` (52 px, 400, soft ink) | −0.015 | −15 | 64 px |
| Source labels (32 px) | **+0.01** | +10 | n/a |
| Counter label (caps) | **+0.12** | +120 | n/a |

The word gap in captions is **0.13 × the font size**. That is a little wider than a normal space, so each word reads as its own block.

---

## 5. The caption system (the heart of the look)

The captions are the video's main graphic: word-by-word, timed to the voice, and set like editorial headlines.

### 5.1 Size scale

| size | px | cap height (about 0.72×) | used for |
|---|---|---|---|
| S | 42 | 30 | **Not used.** M is the floor in this video. |
| **M** | **72** | 52 | connective words ("we were", "with an", "Then,") |
| **L** | **124** | 89 | the key word of a phrase ("world", "without", "Taiwan", "factory.") |
| **XL** | **184** | 132 | years, names and the loss word ("1987,", "TSMC", "burned down.", "fire") |
| **XXL** | **420** | 302 | one-word slams, centred ("India.", "1976,", "SCL.", "destroyed.") |

Each step up is roughly ×1.5–1.7, so the hierarchy is obvious at a glance. **Each phrase has exactly one hero word**, sometimes two; everything else is M.

### 5.2 The seven treatments

| # | treatment | how it looks | meaning / when | examples |
|---|---|---|---|---|
| 1 | **Plain white** | white Heros 700, no bar, **no shadow** | text on dark or busy-dark plates | "could have been", "Nobody" |
| 2 | **Plain black ink** | `#111` Heros 700, no bar | text on light plates (paper, sky, blur) | "Everyone says Taiwan", "started it together." |
| 3 | **Black bar** | white text on `#0c0c0d` | the default for facts: dates, names, places | "In 1987,", "TSMC", "India and Taiwan", "America" |
| 4 | **Red bar** | white text on `#d8141c` | **India's turning points only** | "approved", "burned down.", "fire" |
| 5 | **Yellow highlighter** | black ink, low yellow marker behind it | the fact the viewer should remember | "two years behind", "started.", "technology." |
| 6 | **Serif italic** | Instrument Serif Italic, black ink, under small sans | one reflective or ironic word per video | "skip." |
| 7 | **XXL slam** | white 420 px, centred, no bar | the single-word punch of a section | "India.", "1989,", "1976,", "SCL.", "1989.", "destroyed." |

**Bar geometry**
- Padding is **0.10 em top, 0.19 em left and right, 0.06 em bottom**, so the bar hugs the cap height and sits slightly low.
- **The bars of neighbouring words on one line join into one strip.**
- Each line is its own strip. Left edges are flush and right edges step, as in frames 02 and 04.
- Corners are square: **no radius, no shadow, no outline**.
- When a word appears, its bar fill **wipes left to right over 6 f**.

**Highlighter geometry**
- The yellow is **72% of the line height**, centred **70% of the way down**.
- It sits low, like a real marker stroke: it covers the x-height and baseline and leaves the ascenders clean.

**Mixing treatments in one phrase is normal and expected.** For example: "India's chip factory" in an M black bar, with "burned down." in an XL red bar under it.

### 5.3 Building the lines
- Phrases run **2–7 words**. Only one phrase is on screen at a time.
- **A size jump starts a new line.** Small words stack above the big word ("In" / "1987,") and never sit beside it.
- Each line holds **at most 2 big words** (L, XL or XXL).
- **Alignment follows position:** left-aligned in left corners, right-aligned in right corners, centred in the middle.
- Line height 0.9; word gap 0.13× the size.

### 5.4 Timing (this video's caption feel)
- **Each word appears on its spoken onset**, using forced-aligned word times.
- **The entrance is a 2-frame fade (80 ms):** no rise, no blur, no scale. Words click on.
- **Words never move once placed** (no reflow, no drift).
- **The phrase exits with a 3 f fade (120 ms)** if the next pause is longer than 0.25 s; otherwise the next cut replaces it.
- **Rhythm of emphasis:** an L or XL word about every 4 s, and an XXL slam about every 11 s (6 in 70 s).
- **Flicker:** when a cut lands under a phrase that stays up, the text gets **3 f of red/cyan fringe plus blur**, so the cut registers on the type too.

> The house default is softer: a 6 f cubic ease-out with a 7 px rise and 1.05→1 scale. Use it only for a gentler piece. This video deliberately uses the 2 f click.

### 5.5 The slam (XXL), frame by frame

| frame | state |
|---|---|
| 0 | appears at **1.9× scale** with a **4 px blur** |
| 0 → 4 | scales to 1.0 and sharpens, on the *arrive* ease (expo-out) |
| 4 → ~8 | **one decaying shake**: offset `10 × e^(−14·(t−4f)/25)` px, flipping direction every frame |
| 8 onward | **dead still** |

Every slam pairs with an **impact (+ sub-drop) SFX**. A white **flash** cut usually comes just before it (12.36, 40.08, 67.12).

### 5.6 Colour by plate (choosing the treatment)

| plate behind the words | use |
|---|---|
| dark, quiet (night, match in the dark, embers) | plain white, or an XXL slam |
| busy or mid-tone (crowds, archive, fire) | **black bar**; **red bar** if it is India's turning point |
| light, soft (blurred desk, paper, sky) | plain **black ink**, or serif |
| warm mid with a clear empty area | **yellow highlighter** under black ink |
| split screen | bars on both halves (flank layout) |

**Never** put plain text over a busy area. **Never** use a drop shadow to rescue legibility; use a bar.

---

## 6. Placement

### 6.1 Anchor rules
- **x** is the left edge of a left-aligned block and the right edge of a right-aligned block. For a centred block it is the centre.
- **y** is always the **vertical centre** of the text block.
- Every block is clamped inside the 4% safe area.

### 6.2 The map

```
x:   96 115            960                    1805   (px)
y  ┌─────────────────────────────────────────────────────┐ 0
108│ ▸label 32px (106,108)                               │
162│ TOP-LEFT  x115         TOP-CENTRE     TOP-RIGHT x1805│  ← 24% of phrases
216│ y162–324               x960 y194      y162–216      │    (y .15–.30)
324│                                                     │
540│ STACK-LEFT x96         ┌ CENTRE ┐        counter "19"│  ← 21% (mostly slams)
   │ (yellow, y324/540)     │XXL slam│        x1574 y216  │
810│                        └────────┘                   │
842│ BOTTOM-LEFT x115       BOTTOM-CENTRE   BOTTOM-RIGHT  │  ← 55% of phrases
886│ y810–886 ◀ most used   x960 y886       x1805 y864–886│    (y .75–.85)
   └─────────────────────────────────────────────────────┘ 1080
```

### 6.3 Where the 42 phrases sat

| zone | count | positions |
|---|---|---|
| Bottom-left | 12 | x .06 (115), y .75/.78/.80/.82 |
| Bottom-centre | 5 | x .5, y .82 |
| Bottom-right | 5 | x .94 (1805), y .80/.82, or .75 |
| Bottom flank (split) | 1 | split 1, gap .12, y .85 |
| Top-left | 7 | x .06, y .15/.20/.25/.30; stack x .05, y .3 |
| Top-right | 2 | x .94, y .15/.20 |
| Top-centre | 1 | x .5, y .18 |
| Centre (slams, "skip.") | 7 | centred |
| Middle-left stack, middle flank | 2 | x .05, y .5; split 2, gap .42 |

### 6.4 Placement habits
- **The bottom-left corner is home base.** The eye returns there.
- **Move the caption when the shot changes.** Consecutive phrases usually jump across the frame (top-left → bottom-right → centre). That jump is part of the rhythm.
- **Place text where the plate is empty:** floor, sky, a dark wall, a blurred area. Never over a face, and never over the detail the receipt is proving.
- **Slams are always dead centre.**
- **The top-left corner belongs to the source label** when there is one. Captions then use the bottom or the right.

---

## 7. Labels and counters

### 7.1 Source label (the "receipt tag")
Every archive or AI shot says what it is.

**Spec**
- Heros 700, **32 px**, white, tracking +0.01 em.
- Position: left-aligned at **(106, 108)**, i.e. x .055, y .10.
- Shadow `0 2px 12px rgba(0,0,0,.6)`. This is the **only** text shadow in the video.
- A thin **red `#d8141c` underline** (0.08 × size, about 2.5 px) **wipes in left to right from frame 5 to 14**.
- The text **rises 10 px and fades in over 8 f**.
- On light pages, use dark ink and no shadow ("ITRI–RCA technology transfer agreement · 1976").

**Wording formula:** `What · who or where · date · source`, joined with middots ( · ).

| time | label |
|---|---|
| 4.39 | Chinese Television System · Feb 1987 |
| 9.18 | TSMC under construction · 1987 · ITRI archive |
| 12.36 | AI reconstruction · SCL Mohali, 7 Feb 1989 |
| 25.31 | RCA · ITRI archive |
| 26.30 | ITRI–RCA technology transfer agreement · 1976 *(dark ink)* |
| 27.46 | Indira Gandhi · Prime Minister · 1976 |
| 34.27 | Taiwan's first IC demonstration fab · 1977 · ITRI |
| 37.42 | Semiconductor Complex Ltd · Mohali, Punjab |
| 51.10 | Robert Tsao · RCA trainee, UMC president |
| 51.79 | UMC · Taiwan's first chip company |
| 61.43 | AI reconstruction |
| 62.65 | AI reconstruction |

### 7.2 Count-up tag
"**19**": Heros 700, **150 px**, white, anchored at **(1574, 216)** (x .82, y .2).
- It appears **on the spoken number**, about 1 s into the shot.
- It **counts 0 → 19 over 0.5 s** (12.5 f) and **lands from 1.3× scale in 3 f**.
- Below it: **"ENGINEERS SENT TO RCA"**, caps, 0.22 × 150 = **33 px**, tracking **+0.12 em**.

---

## 8. Motion language

### 8.1 Easing: one curve per role, never one curve for everything

| role | cubic-bezier | common name | use it for |
|---|---|---|---|
| **arrive** | `(0.16, 1, 0.3, 1)` | easeOutExpo | anything landing: words, cards, prints, tags |
| **exit** | `(0.5, 0, 0.75, 0)` | easeInQuart | anything leaving or zooming through |
| **move** | `(0.65, 0, 0.35, 1)` | easeInOutCubic | camera moves, splits shifting, colour floods |
| **draw** | `(0.645, 0.045, 0.355, 1)` | easeInOutCubic (Penner) | lines, brackets, underlines, rulers drawing on |

**Camera eases**
- `out` = cubic out (decelerating reveal).
- `inOut` = cubic in-out, **the default**.
- `in` = cubic in (accelerating toward dread or a cut; used into the fire).
- `snap` = power-6 out (≈ expo.out).

**Motion-beat eases** (GSAP runtime):

| name | character |
|---|---|
| **softLand** | expo-out (power ≈ 3.4). **The workhorse**: words, cards, slides. |
| **snapSettle** | 54% of the travel in the first 10% of the time, then a long settle. For objects dropping onto a surface. |
| **crashIn** | overshoots its mark, then returns. For stamps. |
| **whip** | power-out ≈ 2.5. For camera whips along a track. |
| **glide** | power-out ≈ 1.7. For slow drifts. |
| **gentleIn** | power-in ≈ 2.1. For burns and things giving way. |
| **softInOut** | for camera drifts. |
| **cruise** | linear. For continuous motion (glints, embers). |

> **After Effects:** paste the beziers into Flow or Motion. Without plugins, *arrive* ≈ 10–15% outgoing influence on the first key and 85–95% incoming influence on the landing key.

### 8.2 Timing cheat sheet (25 fps)

| element | frames | ms |
|---|---|---|
| Caption word in (fade) | **2** | 80 |
| Caption phrase out (fade) | **3** | 120 |
| Bar or marker fill wipe | 6 | 240 |
| XXL slam land, then shake | 4 + ~4 | 160 + 160 |
| Label rise / underline wipe | 8 / frames 5–14 | 320 / 200–560 |
| Counter count / land | ~12 / 3 | 500 / 120 |
| House default element in, stagger | 6, 4 | 240, 160 |
| Beat text rise (40–56 px) | 10–11, starting 1 f **before** the voice onset | 400–440 |
| Flash (white frame fading) | 2 | 80 |
| Dip (brightness −42% out / −25% in) | last 4 / first 2 | 160 / 80 |
| Glitch (1 inverted frame, then slice shift with red/cyan bars) | 1 + 3 | 160 |
| Light leak (warm orange radial) | 6 | 240 |
| Dissolve (only at the very end) | 10 | 400 |

### 8.3 The camera: every shot moves

**Slow push-in on every plate.** The scale grows about **×1.06–1.15** over the shot (for example 1.06 → 1.18, or 1.2 → 1.3). It is never static and never faster than that.

**Archive is over-scaled to 1.2–1.45×.** This crops watermarks, letterboxing and soft 4:3 edges, makes old footage fill 16:9, and gives it a close, investigative feel.

**Small offsets of 3–6 px** in x or y reframe a subject. There is no Ken Burns travel across the frame.

**Step zooms** are instant punch-ins on a beat word, with no tween:

| shot | steps |
|---|---|
| RCA trainees | 1.12 → **1.35** at 1.04 s |
| SCL print | 1.15 → **1.35** → **1.6** |
| RCA photo | 1.3 → **1.6** at 0.5 s |
| Clock before "February 7, 1989" | 1.05 → **1.3** at 1.08 s |
| Match on "India." | holds at 1.25 |

**Camera shake** is used only on the fire shots: **amplitude 8–9 px, about 0.4 s**, timed to an impact (12.36 + 1.24 s, 61.43 + 0.94 s).

**The motion beats move too.** Camera scale stays within **0.98–1.22**, with tiny rotations of **−0.6° → +0.4°**.

### 8.4 Transitions

| type | count | where |
|---|---|---|
| **Hard cut** | **49 of 57** | everywhere |
| Flash (white) | 3 | into the fire (12.36), into "SCL." (40.08), into "destroyed." (67.12) |
| Dip (darken) | 2 | into the clock / "one night" (10.45), into "February 7, 1989" (58.28) |
| Glitch | 1 | the "rewind" turn (19.03) |
| Light leak | 1 | into the 1976 archive (23.18) |
| Dissolve | 1 | the final embers (68.73) |

Every non-cut transition marks a **story event**: fire, punch, night, rewind, archive, end. Never use one decoratively.

---

## 9. Rhythm and pacing

| metric | value |
|---|---|
| Shots | **57** in 70 s |
| Median shot | **1.11 s** (about 28 f) |
| Shortest / longest | 0.43 s / 3.69 s (the longest is motion beat 1) |
| Shots under 1 s / 2 s or longer | 22 / 5 |
| Shot-length variation (CV) | 0.49: steady, not frantic |
| Narration | 2.57 words/s |

**The house target** is 0.4–1 s per shot, phrases of 2–7 words, and an L/XL moment every ~4 s.

**How cuts are placed**
- **Cut on the clause.** The picture changes where the sentence turns, usually on a stressed word, and the caption phrase changes with it.
- **The motion beats are the breathers.** They are the only holds of 2.5–3.7 s, spread about 10 s apart (44.6, 55.0, 64.6).

**The energy curve**
1. The cold open is fast (0.4–1 s shots).
2. The 1976 archive section settles to about 1–1.4 s shots.
3. The "ERA" montage (40–44 s) speeds up again.
4. Beat, Taiwan section, beat.
5. The fire section is fast.
6. It ends on two longer holds (1.6 s and 1.3 s) and a dissolve.

---

## 10. Footage and visual logic

### 10.1 Mix (by screen time)

| type | share | what |
|---|---|---|
| **Receipts** (real archive) | 45% | 1987 TV news, ITRI archive, RCA photos, Indira Gandhi 1976, SCL Mohali, 1983 Bell Labs film |
| **Stock metaphor** | 33% | match, clock, red-thread board, runners in blocks, ink stamp, burning money, embers |
| **Built** (motion beats) | 13% | MM1, MM2, MM3 |
| **AI reconstruction** | 7% | two 4 s fire clips, **always labelled** |
| Split | 2% | India 1976 / Taiwan 1970 |

### 10.2 Every shot answers one question: why this picture under these words?

| tag | rule | examples |
|---|---|---|
| **RECEIPT** | show the actual document, photo or footage behind a claim | TSMC 1987 CTS news; RCA contract pages |
| **ERA** | footage of the period when there is no exact receipt | 1983 Bell Labs: chip on a fingertip, furnace, die |
| **METAPHOR** | a physical image for an abstract line | match = "could have been" and ignition; clock = "one night"; red-thread board = "nobody knows how"; runners = "together"; ink stamp = "approved"; burning money = "destroyed." |
| **LITERAL / PLACE / WORLD** | the thing itself | globe, Taipei at night, a modern fab |
| **PUNCH** | the strongest image under a slam | the match igniting on "India."; SCL under "SCL." |
| **AI RECONSTRUCTION** | only for events that have no footage, **with a label** | the 1989 fire |
| **COMPOSITE** | archive plus overlay | SCL photo in black and white with fire screen-blended over it (63.73) |
| **BUILT** | when the idea is a comparison or a number | the gap, the same start, ₹60 crore |

### 10.3 Treatments
- **Archive:** over-scaled 1.2–1.45×, with extra grain (0.25).
- **AI fire:** grain 0.3 to match the archive texture.
- **Black-and-white composite:** desaturated, brightness 0.7, grain 0.3, with an Artlist fire VFX plate **screen-blended** on top.
- **VHS texture** on the "rewind" shot:
  - warm screen tint;
  - 1 px scanlines every 3 px;
  - a bright tracking band moving down the frame.
- **Brightness 0.5** on the "SCL." punch shot, so the white slam pops.
- **Split screen:** 1×2, hard centre line, captions flanking each half.

---

## 11. Finish and grade

### Settings

| control | value |
|---|---|
| Saturation | **0.92** (archive footage is already low, so the overall result is very muted) |
| Contrast | **0.93** (flattened) |
| Gain | **0.92** (highlights pulled down) |
| Lift / ceiling | **8 / 238** (8-bit); no pure black, no pure white |
| Grain | **0.12** (0.06 on paper pages); fractal noise, frequency 0.85, 2 octaves, **new seed every frame**, overlay blend |
| Vignette | **0.38**: `radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.38) 100%)` |

### Measured on the master (8-bit luma, 140 sampled frames)

| measure | value |
|---|---|
| 10th percentile | **46** |
| Average | **100** |
| 90th percentile | **162** |
| Average saturation | **12.1** (very low) |

That is matte: the shadows are lifted and the highlights rolled off. It is flatter than the Metromedia references the style came from (≈ 19 / 82 / 180).

### After Effects recipe
1. Levels: output black 8, output white 238.
2. Curves: flatten by about 7%.
3. Hue/Saturation: master saturation −8.
4. Animated grain on an overlay solid at about 12%.
5. An elliptical vignette that starts at 55% of the radius and reaches 38% black at the corners.
6. Optionally, a warm cast from the footage. Do not add teal-and-orange.

---

## 12. The motion beats in detail

### 12.1 Shared design rules
- **One face** (Heros 400/700). **One accent with one meaning**: red = India's loss, the gap.
- **Physical materials:**
  - paper and newsprint (`#efece4` + Paper001);
  - concrete (`#b9b7b2` + Concrete034);
  - brushed steel;
  - photo prints with fat white borders;
  - red ink stamps;
  - a paper ledger.
  - Textures are ambientCG CC0.
- **One warm lamp.** Each beat has a light layer: a warm radial key `rgba(255,243,226,.28)` at a key position (`--kx`, `--ky`), plus a vignette to `rgba(10,10,12,.5)`. Objects cast soft, deep shadows (`0 26px 30px rgba(0,0,0,.38)` up to `0 30px 40px rgba(0,0,0,.55)`).
- **Text rises in word by word** on the voice: 40–56 px, 10–11 f, softLand, starting 1 f before the spoken onset.

  | class | size / line height | weight | tracking | colour |
  |---|---|---|---|---|
  | `.big` | 104 / 118 px | 700 | −0.035 em | ink |
  | `.mid` | 72 / 84 px | 700 | −0.03 em | ink |
  | `.small` | 52 / 64 px | 400 | −0.015 em | soft `#5f5b55` |

- **Objects arrive by dropping from above the camera:** they start at 2.6–3.2× scale and land with **snapSettle**. Stamps use **crashIn**.
- **Lines draw on** (brackets, rules) on the *draw* ease.
- **Fire is the antagonist.** Things char from a corner (an orange-to-brown burn mask on gentleIn), with glowing embers (`#ffb347`) and flickering light.
- **The camera never stops.** It whips along tracks and drifts slowly in scale (0.98–1.22) and rotation (±0.6°).

### 12.2 MM1, "the gap" (3.68 s; 44.61–48.30 in the video): on concrete

| frame | event |
|---|---|
| 0 | Concrete floor. A **brushed-steel ruler** runs across: 150 px tall, top at y 700. Years are engraved at 74 px in `#2b2c2f`, **520 px apart**, with ticks every quarter-year. |
| 0– | "By 1987, India was" (`.mid`, top 96) rises in word by word. |
| 9 | The **lead wafer** (300 px circle, wafer texture, **red 6 px ring**) **drops onto 1987** with snapSettle from 3.2×. The camera **whips** along the ruler. |
| ~ | "two years behind the cutting edge." (`.big`, top 186) rises in; **the first three words are tinted red**. |
| 33 | **India's wafer** (greyscale) **slides in from −900 px** and stops on 1985 (softLand). |
| 47–64 | A **red 7 px bracket** draws from 1985 to 1987. |
| 54 | "**2 years**" in red (`.mid`) rises in. |
| 76–90 | A light **glint** sweeps across the lead wafer. |
| camera | scale 1.18 → 1.22 → 1.0 → 1.04 (push, whip, settle, drift) |

### 12.3 MM2, "same start" (3.24 s; 55.03–58.28): on paper

| frame (from the beat's start) | event |
|---|---|
| 0 | Paper canvas. Title: "Two countries. Same start. Same **decade.**" (90 px, "decade." in red) rises in. |
| 0– | **Two photo prints** slam onto the paper with snapSettle from 2.6× and ±8–9° rotation. They settle at **−3°** (Indira Gandhi) and **+2.5°** (RCA trainees). Each print has a `#f6f3ea` border with **padding 18 px on the top and sides and 64 px at the bottom**, like a Polaroid, and shadow `0 26px 30px rgba(0,0,0,.38)`. The photos are sepia 0.25, contrast 1.05. |
| +21, +24 | **Red "1976" stamps** crash in, one per print: 64 px type, **7 px double border**, multiply blend, opacity .86, rotated **−8°** and **+6°**. |
| +40 → +54 | A **black bracket** draws under both prints; "**1976 — 1987**" appears beneath it. |
| +58 → +81 | **The India print burns** from its corner: an orange-to-brown char mask on gentleIn, **18 embers** (`#ffb347` with glow) and flickering light. |
| camera | scale 1.06 → 0.98 (pull back), rotation −0.6° → +0.4° |

### 12.4 MM3, "sixty crore" (2.52 s; 64.61–67.12): in the fire room

| frame (from the beat's start) | event |
|---|---|
| 0 | Background: the AI fire interior as a still, **blurred 5 px**, brightness **flickering 0.40–0.58**, slow push 1.04 → 1.14. |
| 0– | "**Sixty crore rupees**" (`.big`, `#f4f1ea`) and "of imported machines," (`.small`, `#e9dccb`) rise in. |
| 0– | The **ledger card** (1000×330, paper texture, **two faint red rules**, shadow `0 30px 40px rgba(0,0,0,.55)`) **rises from +120 px y and −4°** with softLand. |
| ~ | The figure **counts ₹ 0 → ₹ 60,00,00,000** over **13 f**, in **Indian digit grouping**, 132 px with tabular numerals. |
| +28 → +63 | **The ledger burns**, with **28 embers**. |

### 12.5 Recipe for a new beat in this style
1. **One idea per beat**, a comparison or a number. The beat lasts 2.5–3.7 s.
2. **Choose a surface** (paper, concrete or dark fire plate) and add the **warm lamp plus vignette**.
3. **Make the objects physical:** prints, rulers, stamps, cards, files. Give them thickness, shadow and slight rotation.
4. **Drop them in** (snapSettle from 2.6–3.2×), **stamp** with crashIn, **draw** connections on the draw ease.
5. **The text is the narration**, rising word by word 1 f ahead of the voice: `.mid` for the setup, `.big` for the claim, `.small` for the aside.
6. **Use red only for India's loss or gap.** Everything else is ink or paper.
7. **End on an action:** a glint, a burn or a count landing. Then hard cut.
8. **Keep the camera alive:** a whip or a slow push, plus a tiny rotation.

---

## 13. Sound design

### Music and voice
**Voice:** about −14 LUFS. It is always on top.

**Music:** Gal Lev, "Left Behind", 85 bpm.

| setting | value |
|---|---|
| Base level | −15 dB, starting 25.82 s into the track |
| Duck under the voice | −5 dB (attack 0.05 s, release 0.4 s) |
| Extra duck under MM2 (55.03–58.23) | −6 dB |
| Lift from 58.28 to the end | +2 dB, for the climax |
| Fade-out | 68.43 → 70.03 |

### SFX map
Each effect sits at about −14 to −20 dB and always lands **on a picture event**.

| time | SFX | picture |
|---|---|---|
| 0.00 | impact | open |
| 1.19 | zoom-whoosh | Taipei → TSMC |
| 2.99 | **impact + sub-drop** | "India." slam |
| 4.33 | camera shutter | first receipt + label |
| 8.19 | metal hit | TSMC |
| 10.10 | tape-stop | dip into "one night" |
| 11.75 | impact | match, "1989," slam |
| 12.36 | housefire | AI fire (flash) |
| 13.63 | impact | "burned down." |
| 18.98 | **VHS rewind + glitch** | "Here's what they skip." turn |
| 20.82 | whoosh | split |
| 23.16 | polaroid + impact | "1976," slam (light leak) |
| 29.43 | ink stamp | APPROVED |
| 32.24 | zoom-whoosh | to America |
| 40.01 | shutter + impact | "SCL." slam (flash) |
| 44.51 | metal hit | into MM1 |
| 53.82 | whoosh | doors open |
| 56.48 | riser | building to the date |
| 60.41 | **impact + sub-drop** | "1989." slam |
| 61.33 | fire rumble (8.6 s bed) | fire section |
| 62.60 | housefire | inside the fab |
| 67.23 | **impact + sub-drop** | "destroyed." |

**Pairing rules**

| picture | sound |
|---|---|
| slam | impact (+ sub-drop) |
| photo receipt | shutter |
| industry | metal hit |
| approval | ink stamp |
| zoom or travel | whoosh |
| time reversal | VHS rewind or tape-stop |
| fire | housefire / rumble |
| reveal | riser |

---

## 14. Beat map (structure)

| time | section | script gist | key visuals | type moments |
|---|---|---|---|---|
| 0.00–4.39 | **Cold open / irony** | "The country the whole world can't do without could have been India." | globe → Taipei → TSMC 1987 → a match → **it ignites** | M bars with an L key word; **"India." slam** |
| 4.39–10.45 | **The gap** | 1987, two years behind; TSMC just founded | CTS news, Bell Labs chip, furnace, TSMC being built | "1987," XL bar; **yellow** "two years behind"; "TSMC" XL bar |
| 10.45–14.74 | **Fire tease** | "Then, one night in 1989, India's chip factory burned down." | clock (dip), match, **AI fire ×2** (flash, shake) | flank "Then, one night"; "1989," slam; **red bar "burned down."** |
| 14.74–19.03 | **The myth** | Nobody knows how. Everyone says Taiwan won. | match, red-thread board, globe, modern fab | "Nobody" XL plain; yellow "started."; "race." bar |
| 19.03–23.18 | **The turn** | "Here's what they skip. India and Taiwan started it together." | **VHS rewind glitch**, split screen, runners | **serif "skip."**; flank bars; "together." XL ink |
| 23.18–30.87 | **1976** | Taiwan's RCA deal; India's cabinet approves its own fab | archive office (light leak), seal, RCA, contract, Indira, APPROVED stamp, SCL | **"1976," slam**; **red bar "approved"** |
| 30.87–37.42 | **The engineers** | 19 trainees to America; demo fab; India built one too | RCA trainees (step zoom), plane, ITRI, watches, SCL | **counter "19"**; "America" XL bar |
| 37.42–44.61 | **SCL Mohali** | "Semiconductor Complex Limited, in Mohali. SCL. By 1984…" | SCL print (steps), flash, 1980s cleanroom montage | **"SCL." slam**; "1984," XL bar |
| 44.61–48.30 | **MM1** | India two years behind | built: steel ruler and wafers | type inside the beat |
| 48.30–55.03 | **Taiwan's payoff** | two of the 19 run UMC; TSMC opens | RCA photo (step), Robert Tsao, UMC, TSMC, doors | "TSMC" XL bar; "doors." L |
| 55.03–58.28 | **MM2** | same start, same decade | built: prints, stamps, burn | type inside the beat |
| 58.28–61.43 | **The date** | "Then, February 7, 1989." | clock (dip, step zoom), flame flares | "February 7," L; **"1989." slam** |
| 61.43–64.61 | **The fire** | "Late at night, a fire broke out inside SCL." | AI fire ×2 (labelled, shake), SCL black-and-white + fire composite | **red bar "fire" XL** |
| 64.61–67.12 | **MM3** | sixty crore rupees of imported machines | built: ledger in the fire room | type inside the beat |
| 67.12–70.03 | **End** | "destroyed." | burning money (flash), embers (dissolve) | **"destroyed." slam** |

---

## 15. Shot list (all 57)

Abbreviations: R = archive receipt, S/A = stock, AI = AI reconstruction, MM = built beat. Camera values are scale.

| # | in (s) | dur | plate | logic | camera | in-transition |
|---|---|---|---|---|---|---|
| 1 | 0.00 | 0.77 | S18 world globe | WORLD: Taiwan on the map | 1.06→1.18 out | cut |
| 2 | 0.77 | 0.74 | S20 Taipei at night | PLACE | 1.05→1.15 inOut | cut |
| 3 | 1.51 | 1.02 | R1c CTS news, TSMC 1987 | RECEIPT | 1.25→1.35 inOut | cut |
| 4 | 2.53 | 0.43 | S2 match | METAPHOR: about to strike | 1.12→1.2 inOut | cut |
| 5 | 2.96 | 1.43 | S2 match ignites | PUNCH on "India." | step 1.25 | cut |
| 6 | 4.39 | 1.07 | R1c TSMC founding ceremony | RECEIPT + label | 1.2→1.3 inOut | cut |
| 7 | 5.46 | 1.40 | R6b Bell Labs chip on a fingertip | ERA | 1.42→1.55 out | cut |
| 8 | 6.86 | 1.43 | R6c diffusion furnace | ERA | 1.42→1.5 inOut | cut |
| 9 | 8.29 | 0.89 | R1c die bonding | RECEIPT | 1.25→1.4 out | cut |
| 10 | 9.18 | 1.27 | R7 ITRI: TSMC being built | RECEIPT + label | 1.15→1.25 inOut | cut |
| 11 | 10.45 | 1.27 | S17 clockwork | METAPHOR: one night | 1.0→1.15 in | **dip** |
| 12 | 11.72 | 0.64 | S1 match in the dark | METAPHOR: 1989 | 1.0→1.08 inOut | cut |
| 13 | 12.36 | 1.16 | AI1 fire exterior | AI + label | 1.05→1.18 in, shake 9 px | **flash** |
| 14 | 13.52 | 1.22 | AI2 fire interior | AI | 1.2→1.3 in | cut |
| 15 | 14.74 | 0.79 | S2 match | QUESTION: who struck it? | 1.3→1.42 inOut | cut |
| 16 | 15.53 | 1.15 | S19 red-thread evidence board | QUESTION: never proved | 1.05→1.15 inOut | cut |
| 17 | 16.68 | 1.39 | S18 globe | LITERAL: Taiwan | 1.2→1.35 in | cut |
| 18 | 18.07 | 0.96 | A1 modern fab | LITERAL: won | 1.05→1.15 inOut | cut |
| 19 | 19.03 | 0.99 | S15 8 mm film reel, VHS texture | TURN: rewind | 1.0→1.06 inOut | **glitch** |
| 20 | 20.02 | 1.19 | split: Indira 1976 / Taipei 1970 | CONTRAST PAIR | n/a | cut |
| 21 | 21.21 | 1.97 | S6 runners in blocks | METAPHOR: together | 1.0→1.08 inOut | cut |
| 22 | 23.18 | 0.72 | S11 classified archive office | CHAPTER: 1976 | 1.05→1.15 inOut | **light leak** |
| 23 | 23.90 | 1.41 | S7 ink seal on agreement | METAPHOR: the deal | 1.0→1.1 inOut | cut |
| 24 | 25.31 | 0.99 | R7 ITRI: RCA | RECEIPT + label | 1.3→1.4 inOut | cut |
| 25 | 26.30 | 1.16 | R7 RCA contract pages | RECEIPT + dark label | 1.25→1.4 inOut | cut |
| 26 | 27.46 | 1.24 | R4 Indira Gandhi 1976 | RECEIPT + label | 1.2→1.3 inOut | cut |
| 27 | 28.70 | 0.58 | R8 Indira archive still | RECEIPT | 1.25→1.35 inOut | cut |
| 28 | 29.28 | 0.62 | S8 APPROVED stamp | METAPHOR | 1.0→1.08 inOut | cut |
| 29 | 29.90 | 0.97 | R5 SCL Mohali | RECEIPT | 1.2→1.3 inOut | cut |
| 30 | 30.87 | 1.69 | R2c RCA trainees (sepia) | RECEIPT + counter 19 | step 1.12→1.35 at 1.04 s | cut |
| 31 | 32.56 | 0.69 | S10 airplane takeoff | METAPHOR: to America | 1.0→1.08 inOut | cut |
| 32 | 33.25 | 1.02 | R7 ITRI: where they trained | RECEIPT | 1.2→1.3 inOut | cut |
| 33 | 34.27 | 1.11 | R7 1977 demo fab | RECEIPT + label | 1.2→1.35 out | cut |
| 34 | 35.38 | 0.82 | R2d first chips in watches | RECEIPT | 1.1→1.2 inOut | cut |
| 35 | 36.20 | 1.22 | R5 SCL Mohali | RECEIPT | 1.2→1.3 inOut | cut |
| 36 | 37.42 | 2.66 | R8 SCL building print | RECEIPT + label | steps 1.15→1.35→1.6 | cut |
| 37 | 40.08 | 0.68 | R5 SCL (brightness 0.5) | PUNCH: "SCL." | step 1.45 | **flash** |
| 38 | 40.76 | 1.18 | R6a 1980s cleanroom | ERA | 1.42→1.5 inOut | cut |
| 39 | 41.94 | 0.70 | R6c furnace | ERA | 1.42→1.5 inOut | cut |
| 40 | 42.64 | 1.02 | R6b chips | ERA | 1.45→1.6 out | cut |
| 41 | 43.66 | 0.95 | R6d die | ERA: American process | 1.42→1.5 inOut | cut |
| 42 | 44.61 | 3.69 | **MM1** | BUILT: two years behind | n/a | cut |
| 43 | 48.30 | 1.59 | R2a RCA trainees photo | RECEIPT: later founders | 1.15→1.3 inOut | cut |
| 44 | 49.89 | 1.21 | R2b two of the 19 | RECEIPT | step 1.3→1.6 at 0.5 s | cut |
| 45 | 51.10 | 0.69 | R7 Robert Tsao | RECEIPT + label | 1.1→1.2 inOut | cut |
| 46 | 51.79 | 0.96 | R7 UMC | RECEIPT + label | 1.15→1.25 inOut | cut |
| 47 | 52.75 | 1.33 | R1c TSMC opens 1987 | RECEIPT | 1.2→1.3 inOut | cut |
| 48 | 54.08 | 0.95 | S12 city door | METAPHOR: doors open | 1.0→1.12 in | cut |
| 49 | 55.03 | 3.25 | **MM2** | BUILT: same start, same decade | n/a | cut |
| 50 | 58.28 | 2.06 | S17 clockwork | TURN: midnight | step 1.05→1.3 at 1.08 s | **dip** |
| 51 | 60.34 | 1.09 | S1 match flares | PUNCH: "1989." | 1.0→1.1 inOut | cut |
| 52 | 61.43 | 1.22 | AI1 fire exterior | AI + label | 1.08→1.22 inOut, shake 8 px | cut |
| 53 | 62.65 | 1.08 | AI2 fire interior | AI + label | 1.2→1.32 in | cut |
| 54 | 63.73 | 0.88 | R5 SCL, black and white, + S14 fire (screen) | COMPOSITE | 1.2→1.3 inOut | cut |
| 55 | 64.61 | 2.51 | **MM3** | BUILT: sixty crore | n/a | cut |
| 56 | 67.12 | 1.61 | S4 burning money | PAYOFF: "destroyed." | 1.05→1.2 in | **flash** |
| 57 | 68.73 | 1.30 | S13 embers in the dark | END | 1.0→1.08 inOut | **dissolve** |

> **Fix for Part 2:** shot 14 (AI2, 13.52–14.74) has **no "AI reconstruction" label** in Part 1. Label every AI shot.

---

## 16. Do and don't

**Do**
- Use **Heros/Helvetica Bold, sentence case, tight tracking** for everything.
- Give each phrase **one hero word** (L or XL) and keep the rest M. **Never go below M.**
- Use **bars** for legibility over busy plates, **black** by default and **red only for India's turning points**.
- Show **words on the spoken onset** with a 2 f click-on. Words never move.
- **Move the caption to empty space** on every cut. Home base is the bottom-left.
- Make **XXL slams** single words, centred, with impact + sub-drop, ideally after a white flash.
- **Label every receipt and every AI shot** top-left, as `what · who/where · date · source`.
- Keep **every shot moving** (push ×1.06–1.15). Over-scale archive 1.2–1.45×. Use step zooms on beat words.
- Build **physical graphics** (paper, prints, steel, stamps, ledgers) with a warm lamp, deep soft shadows and fire as the enemy.
- Finish **matte**: lift 8, ceiling 238, saturation ~0.9, grain 0.12, vignette 0.38.

**Don't**
- Don't use drop shadows on captions. The source label's soft shadow is the only exception.
- Don't add a second accent colour, gradients, glows, outlines or rounded bars.
- Don't use all caps, except the tiny counter label.
- Don't use flying, bouncing or rotating text. Only slams scale, and only once.
- Don't use decorative transitions. Each non-cut marks a story event.
- Don't let a static frame or a graphic hold longer than ~3.7 s.
- Don't caption a stock actor as a real person, or pass AI footage off as archive.
- Don't use more than one serif-italic word per video.

---

## 17. Tokens (copy-paste)

### TypeScript (Remotion or any React video)

```ts
export const CHIP_RACE = {
  frame: {width: 1920, height: 1080, fps: 25, safe: 0.04},
  font: {
    sans: '"TeX Gyre Heros", "Helvetica Neue", Helvetica, Arial, sans-serif', // 700 everywhere, 400 for asides
    serif: '"Instrument Serif", Georgia, serif', // italic, one word per video
  },
  color: {
    white: '#ffffff', ink: '#111111', graphicsInk: '#151515', softInk: '#5f5b55',
    bar: '#0c0c0d', red: '#d8141c', highlighter: 'rgba(247,229,90,0.9)',
    canvas: '#ece8de', paper: '#f2f2f0', beatPaper: '#efece4', printBorder: '#f6f3ea', concrete: '#b9b7b2',
    ember: '#ffb347', keyLight: 'rgba(255,243,226,0.28)', beatVignette: 'rgba(10,10,12,0.5)',
  },
  caption: {
    size: {M: 72, L: 124, XL: 184, XXL: 420}, // S 42 exists but is not used
    tracking: -0.025, lineHeight: 0.9, wordGap: 0.13,
    barPadding: '0.1em 0.19em 0.06em', barRadius: 0,
    highlighter: {height: 0.72, centerAt: 0.7},
    enterFrames: 2, exitFrames: 3, exitIfPauseOver: 0.25, fillWipeFrames: 6,
    slam: {fromScale: 1.9, blurPx: 4, landFrames: 4, shakePx: 10, shakeDecay: 14},
  },
  label: {size: 32, x: 0.055, y: 0.1, tracking: 0.01, shadow: '0 2px 12px rgba(0,0,0,.6)',
    underline: {height: 0.08, color: '#d8141c', fromFrame: 5, toFrame: 14}, risePx: 10, riseFrames: 8},
  counter: {size: 150, x: 0.82, y: 0.2, countSeconds: 0.5, landFromScale: 1.3, landFrames: 3,
    label: {scale: 0.22, tracking: 0.12, upper: true}},
  ease: {
    arrive: [0.16, 1, 0.3, 1], exit: [0.5, 0, 0.75, 0],
    move: [0.65, 0, 0.35, 1], draw: [0.645, 0.045, 0.355, 1],
  },
  camera: {pushRatio: [1.06, 1.15], archiveBaseScale: [1.2, 1.45], shakePx: [8, 9], shakeSeconds: 0.4},
  finish: {saturation: 0.92, contrast: 0.93, gain: 0.92, lift: 8, ceiling: 238,
    grain: 0.12, grainOnPages: 0.06, vignette: 0.38},
} as const;
```

### CSS variables (HTML or GSAP beats)

```css
:root {
  --ink: #151515; --soft: #5f5b55; --red: #d8141c; --bar: #0c0c0d;
  --hl: rgba(247,229,90,.9); --paper: #efece4; --print: #f6f3ea; --concrete: #b9b7b2;
  --ember: #ffb347;
  --font: "TeX Gyre Heros", "Helvetica Neue", Helvetica, Arial, sans-serif;
}
.big   { font: 700 104px/118px var(--font); letter-spacing: -0.035em; color: var(--ink); }
.mid   { font: 700 72px/84px  var(--font); letter-spacing: -0.03em;  color: var(--ink); }
.small { font: 400 52px/64px  var(--font); letter-spacing: -0.015em; color: var(--soft); }
.bar   { background: var(--bar); color: #fff; padding: .1em .19em .06em; border-radius: 0; }
.bar.red { background: var(--red); }
.hl    { background: linear-gradient(transparent 34%, var(--hl) 34%, var(--hl) 106%); color: #111; }
.light { background:
  radial-gradient(circle at var(--kx) var(--ky), rgba(255,243,226,.28), transparent 60%),
  radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(10,10,12,.5) 100%); }
.print { background: var(--print); padding: 18px 18px 64px; box-shadow: 0 26px 30px rgba(0,0,0,.38); }
.print img { filter: sepia(.25) contrast(1.05); }
.stamp { color: var(--red); border: 7px double var(--red); font: 700 64px var(--font);
  mix-blend-mode: multiply; opacity: .86; }
```

In `.hl`, the band covers 34%–106% of the line box: 72% tall, centred at 70%.

---

## 18. Ready-to-paste prompts

### For an LLM or coding agent making a new motion graphic

> Make a 16:9, 1920×1080, 25 fps motion graphic in the style of a matte archival investigative documentary ("The chip race India started first").
>
> **Look**
> - One typeface: Helvetica Neue Bold (TeX Gyre Heros), sentence case, tracking −0.025 to −0.045 em, line height 0.9–0.95.
> - Ink `#151515` on newsprint paper `#efece4` with a subtle paper texture, or on concrete `#b9b7b2`.
> - Exactly one accent: red `#d8141c`, used only for the loss or gap being described.
> - Build physical objects (photo prints with thick off-white `#f6f3ea` borders and deep soft shadows, a brushed-steel ruler, red double-border ink stamps rotated a few degrees, a paper ledger card), lit by one warm lamp (radial `rgba(255,243,226,.28)`) with a dark vignette.
>
> **Text**
> - It rises in word by word, 40–56 px over 10–11 frames on a strong expo-out ease, timed to the narration.
> - Headline 104 px bold, setup 72 px bold, aside 52 px regular in `#5f5b55`.
>
> **Motion**
> - Objects drop in from 2.6–3.2× scale and settle hard (fast first 10%, long settle). Stamps crash in with a slight overshoot. Lines draw on with an ease-in-out.
> - The camera always moves: a slow push, a whip along a track, a ±0.6° drift.
> - Fire, when used, chars objects from a corner with orange embers `#ffb347`.
>
> **Finish**
> - Matte grade: blacks lifted to 8/255, whites capped at 238, saturation about 0.9.
> - Fine animated film grain, vignette 0.38.
>
> **Avoid:** glow, gradient text, neon, rounded UI, drop-shadowed text, all caps, more than one accent colour.
>
> Duration 2.5–3.7 s, one idea, ending on an action (glint, burn or count landing).

### For an image or video generator (plates and b-roll)

> Archival documentary still, 16:9. Warm, slightly faded 1970s–80s film look with soft contrast, lifted blacks, rolled-off highlights, low saturation and fine film grain. Gentle vignette, natural practical light, a muted warm palette. Shot like a historical news photograph. No modern colour grading, no teal-orange, no text.

For fire reconstructions, add: "a semiconductor factory interior engulfed in fire at night, 1989, embers, smoke, documentary realism". **Always label the output "AI reconstruction" on screen.**

---

## 19. Where it comes from (source files)

| file | contents |
|---|---|
| `.\engine\src\style\packs.ts` | the metromedia pack: palette, type, eases |
| `.\engine\src\Captions.tsx` | caption sizes, bars, highlighter, slam, layouts, safe area |
| `.\engine\src\fx\Finish.tsx` | grade, grain, vignette, VHS texture |
| `.\engine\public\projects\chip-race\storyboard.json` | the 57 shots, captions, labels, music and SFX |
| `.\engine\public\projects\chip-race\build.mjs` | builds the storyboard |
| `.\mm\chip-race\film\index.html` | the three motion beats (GSAP), with `media/` |
| `.claude\skills\docu-reel\STYLE.md` | the measured Metromedia house spec |
| `.\engine\out\chip-race.mp4` | the master |
