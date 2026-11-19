# Pattern library: Metromedia house style

Reference for planning `storyboard.json` (schema: `engine/src/types.ts`). Every pattern here was measured in the 8-reel study (`metromedia-study/REPORT.md` §5, shot-by-shot beat sheets in `metromedia-study/beats/`). Use it to choose a visual for each 1–3 words of the script, then copy and adapt the snippet.

## 0. How to read this file

- **25 fps.** 1 f = 0.04 s. Frame counts below are at 25 fps; JSON times are in seconds.
- **Snippets are partial storyboards** (`Partial<Storyboard>`). Merge their `words`, `shots`, `phrases`, `inserts`, `sfx` and `music` into the real file. They type-check against `types.ts`. Word indices are local to each snippet; renumber when merging. Asset paths are relative to `public/`; `projects/demo/assets/…` is a placeholder.
- **Time bases.** Absolute timeline seconds: `shots[].start/end`, `words[]`, `phrases[].until`, `music.drops`, `sfx[].at`, `inserts[].at`. **Seconds from the shot's own start:** `camera.steps[].at`, `cutout-swap.backgrounds[].at`, `paper.items[].at` (that is how the engine reads them, despite the header comment in `types.ts`).
- **Captions.** `phrases[].from/to` and the keys of `style` are indices into `words`. `words` are caption tokens, not a transcript: you may split, join, duplicate or add a token (the Ackman reel captions "dollars." although the VO doesn't say it). A phrase stays up until the next phrase starts (or its `until`), whatever the cuts do. `flank.split` = how many of the phrase's words go left of the gap. Default word style: S, white, sans. Sizes render at S 42, M 72, L 124, XL 184 px font size on 1080p. S/M words and L/XL words automatically go on separate lines, so "small over big" pairs come for free; at most 2 L/XL words share a line.
- **Palette and fonts available:** `white`, `charcoal` (#3a3a3a), `red` (#d8141c, with red glow), `green` (#52ff3a), `yellow` (#f7d117). Fonts: `sans` (preset `helvetica` = Helvetica Neue Bold stand-in; preset `sf` = SF Pro Medium stand-in), `serif` (Instrument Serif Italic with white glow), `condensed` (Anton, uppercase, ×1.15 size).
- **Transitions are entry treatments** on the incoming shot. There is no overlap or dissolve yet.
- **Graded vs ungraded:** `paper`, `slate`, `card` and `end-card` shots skip the grade, lift and grain; everything else gets the house grade.
- **Every shot gets a `logic` tag:** LITERAL, METAPHOR, POP-CULTURE, RECEIPT, EMOTION or BRIDGE, plus a few words of why.
- **Reel codes** in the "Measured" lines: **P** = DclpjyxhKF6 Palantir (656k), **F** = Dc803cWhYln First principles (589k), **A** = DdHKc5GBqT- Ackman (451k), **S** = Dasq8-6tbt9 Social Network (271k), **N** = Da5jDu6twVc Nikita Bier (140k), **T** = DannngAtLyY Thylmann (131k), **C** = Ddy9H_LIZgr Claude Shannon (115k), **V** = DM5EqooNNOP Tesla (vertical, older format, 1.3M). "n/8" = how many of the 8 reels use it.
- **(approx)** marks a snippet that is the closest the engine can do today. The missing piece is listed under [Engine gaps](#engine-gaps).

## 1. Planning rules

1. **Pace.** A new visual every 0.4–1.0 s (median shot 0.4–0.8 s for story reels, ~1.0 s for calm or sponsored ones). Cut on word onsets, not on the music's beat. Hold 4–7 s only on a face delivering a line or on a slow CG breather.
2. **Logic mix** (share of 447 measured shots): LITERAL ~45 %, METAPHOR ~15 %, BRIDGE ~15 %, RECEIPT ~10 %, EMOTION ~10 %, POP-CULTURE ~6 % (few shots, but long ones at the hook, twist and close).
3. **Captions.** One word at a time on its onset. An L/XL word every ~4 s; a giant word at most every ~12 s. Placement follows the subject: flank it, stack toward the outer edge, or spread a row across empty frame.
4. **Rests.** A text slate or paper canvas at every turn ("But…", "Then…", time jumps), often with a music dip or drop.
5. **Sound.** Continuous bed, 1–2 drop-and-slam moments, 2–3 source inserts, a boom on each turn, a whoosh on each whip.

### Budget per 60–90 s reel

| Device | Budget | Range seen (7 horizontal reels) |
|---|---|---|
| Visual changes | one every 0.4–1.0 s (~70–150) | median shot 0.40–1.29 s |
| L/XL caption moments | one every ~4 s (15–25) | every 2.6–8.6 s |
| Giant word / text behind subject | ≤1 per 12 s; text behind subject 0–3 | 0–6 |
| Montage bursts | 1–3 (0 in calm pieces) | 0–4 |
| Paper-canvas shots | 3–7 | 1–10 |
| Text slates | 2–6, at turns | 0–8 |
| Source-audio inserts | 2–3, 3–12 s in total | 0–4 |
| UI / document receipts | 2–4 (up to ~10 for software or web stories) | 1–11 |
| Pop-culture shots | 2–6 from 1–2 titles (0 is fine) | 0–15 |
| Split / mosaic / 3D wall | 1–3 | 0–6 |
| Cut-out composites | 0–1 sequence, in the hook | 0–3 |
| Flash / invert / glitch accents | 5–15 | 4–17 |
| Whips and push-throughs | 3–8 | 1–12 |
| Step-zooms / punch-ins | 1–2 | 0–2 |
| Music drops | 1–2 | 0–2 |
| End card | one, 1.5–3.3 s, or a loop | — |

### Trigger → pattern

| When the line… | Reach for |
|---|---|
| opens with a superlative about a person ("This is the most…") | A1 irony open → A2 cut-out world swap → A3 pop-culture twin |
| opens on a category or a brand ("the most visited websites", "Anthropic named Claude…") | A4 strobe / logo slam |
| is a phrase everyone repeats | A5 supercut |
| contradicts a famous moment | A6 silent cold open |
| "His name's…", "Meet…" | A7 name reveal |
| names a company | B10 logo as word; D5 roll call for lists of companies |
| lists 3+ things, or says "every / everyone / the whole" | E2 montage burst, D5 roll call, B3 row |
| states an amount, date, rank or "called X" | D1 receipt card, B13 number build |
| is an abstract noun (information, thinking, intelligence) | E4 abstract CG |
| is an idiom or a verb with a picture in it (side piece, folds, career over, lost everything) | E3 pun object, E1 pop-culture stand-in |
| turns ("But…", "Then…", "Eight years in", "And right now") | C2 slate (+ H2 dip or drop, H3 boom) |
| compares two things, or names a crew | C6 split |
| zooms out in time or scope ("it all traces back to…") | C7 tilt wall |
| has a real quote available | D4 source insert, with a music drop if it must land |
| is the punchline about the person on screen | B5 XL stack, E6 B&W escalation, B14 text behind subject |
| is a reflective question or a moral | B7 serif breath card |
| is the last line | I1 end card, or I2 loop |

---

## A. Hook devices

### A1 Irony open (with grid-flash boot-up)

- **Looks like:** a candid, unflattering or failing image of the subject under a superlative claim. A thin 3×3 grid of dark mullions; random cells flash off-white (#f3f3f1) for 1–3 f as the picture "boots up". Slow push 1.00 → 1.04, faint halftone. The first words sit in a row of S words across the mid-line ("This · is · the · most").
- **Use when:** the first sentence makes a big claim about a person or brand ("This is the most powerful man in Silicon Valley…", "Tesla isn't the first car company…").
- **Budget:** once, in the first 0–2.5 s.
- **Measured:** P 0.00–0.83 (cosplay photo); A 0.00–1.70 (poker-table photo); V 0.00–2.47 (Cybertruck window smash). 3/8.

```json
{
  "words": [
    {"text": "This", "start": 0.0, "end": 0.18},
    {"text": "is", "start": 0.18, "end": 0.3},
    {"text": "the", "start": 0.3, "end": 0.42},
    {"text": "most", "start": 0.42, "end": 0.83}
  ],
  "shots": [
    {
      "start": 0, "end": 0.83, "kind": "still", "transition": "grid-blocks",
      "media": {"src": "projects/demo/assets/subject-candid.jpg", "focus": [50, 35]},
      "camera": {"scale": [1.0, 1.04]}, "look": {"halftone": true},
      "logic": "EMOTION: irony, a power claim over an embarrassing candid"
    }
  ],
  "phrases": [{"from": 0, "to": 3, "layout": {"mode": "row", "y": 0.5}}]
}
```

### A2 Cut-out world swap → film bridge

- **Looks like:** the subject as a cut-out with a thin white outline stays frozen while the background plate swaps on keyword onsets. Each swap boots up through white grid cells (3 f). Plates are halftoned and pushed 1.08 → 1.00. The last plate is the film's own location; then cut (with a flash) to the film clip. The icon's name goes L in red with a red glow, flanking the head; place names go XL, flanking the torso.
- **Use when:** "…in [place]", "…and he's basically [icon]". 2–4 plates, one per place or attribute word.
- **Budget:** once per reel, in the hook. 3.3–4.3 s in total, a swap every 1.0–1.3 s (25–33 f).
- **Measured:** P 0.83–5.90 (dark street → Golden Gate → Iron Man's Jericho mountains → Iron Man); A 3.00–6.92 (Apple Park → the Wolf of Wall Street glass-block wall → the film). 2/8.
- **(approx)** In P the cut-out fades off the last plate and the film cross-dissolves in on the same location; the engine cuts with a flash (gap 8).

```json
{
  "words": [
    {"text": "powerful", "start": 0.83, "end": 1.3},
    {"text": "man", "start": 1.3, "end": 1.62},
    {"text": "in", "start": 1.62, "end": 1.9},
    {"text": "Silicon", "start": 1.9, "end": 2.4},
    {"text": "Valley", "start": 2.4, "end": 2.85},
    {"text": "right", "start": 2.85, "end": 3.02},
    {"text": "now,", "start": 3.02, "end": 3.2},
    {"text": "and", "start": 3.2, "end": 3.4},
    {"text": "he's", "start": 3.4, "end": 3.7},
    {"text": "basically", "start": 3.7, "end": 4.4},
    {"text": "Tony", "start": 4.4, "end": 4.75},
    {"text": "Stark", "start": 4.75, "end": 5.1},
    {"text": "in", "start": 5.1, "end": 5.3},
    {"text": "real", "start": 5.3, "end": 5.55},
    {"text": "life.", "start": 5.55, "end": 5.9}
  ],
  "shots": [
    {
      "start": 0.83, "end": 4.4, "kind": "cutout-swap", "transition": "grid-blocks",
      "cutout": "projects/demo/assets/subject-cutout.png", "outline": "thin", "grid": true,
      "backgrounds": [
        {"src": "projects/demo/assets/bg-dark-street.jpg", "at": 0},
        {"src": "projects/demo/assets/bg-golden-gate.jpg", "at": 1.07},
        {"src": "projects/demo/assets/bg-film-location.jpg", "at": 2.37}
      ],
      "logic": "LITERAL: subject frozen while his world swaps on the place words; the last plate is the film's set (BRIDGE)"
    },
    {
      "start": 4.4, "end": 5.9, "kind": "footage", "transition": "flash",
      "media": {"src": "projects/demo/assets/film-icon-scene.mp4", "trim": 61.2},
      "camera": {"scale": [1.0, 1.05]},
      "logic": "POP-CULTURE: the fictional twin in the same location"
    }
  ],
  "phrases": [
    {"from": 0, "to": 1, "layout": {"mode": "stack", "align": "left", "x": 0.62, "y": 0.42}, "style": {"0": {"size": "M"}, "1": {"size": "M"}}},
    {"from": 2, "to": 6, "layout": {"mode": "flank", "y": 0.5, "gap": 0.3, "split": 2}, "style": {"3": {"size": "XL"}, "4": {"size": "XL"}}},
    {"from": 7, "to": 9, "layout": {"mode": "center", "y": 0.5}},
    {"from": 10, "to": 14, "layout": {"mode": "flank", "y": 0.42, "gap": 0.34, "split": 1}, "style": {"10": {"size": "L", "color": "red"}, "11": {"size": "L", "color": "red"}}}
  ]
}
```

### A3 Pop-culture twin + movie line

- **Looks like:** straight after the icon shot, a real line from that film in its own audio. Captioned one word per beat, M, centred low (y ≈ 0.72), each word replacing the last. The music keeps playing under a one-liner. Ackman variant: a condensed yellow title first ("THE REAL WOLF / OF WALL STREET", B8), then the to-camera line as a single subtitle line (M, y ≈ 0.85) with the film's letterbox kept (`fit: "contain"`) and the music ducked ~10 dB.
- **Use when:** right after "he's basically [icon]". The line either confirms the icon ("Genius, billionaire, playboy, philanthropist") or opens a loop the reel never closes ("The real question is this: was all this legal?").
- **Budget:** one in the hook, 1.6–3 s, finished by 6–9 s.
- **Measured:** P 5.90–8.00; A 5.00–9.95; T 7.48–9.12 (Walter White "You got me", with "Got Me" XL). 3/8.
- **Sync:** the VO file must be silent across the insert. Keep `media.trim = insert.trim − (insert.at − shot.start)` so lips match, or drop `inserts` and set `media.volume: 1` on the footage.

```json
{
  "words": [
    {"text": "Genius,", "start": 5.98, "end": 6.4},
    {"text": "billionaire,", "start": 6.45, "end": 6.95},
    {"text": "playboy,", "start": 7.0, "end": 7.35},
    {"text": "philanthropist.", "start": 7.38, "end": 7.83}
  ],
  "shots": [
    {
      "start": 5.9, "end": 8.0, "kind": "footage",
      "media": {"src": "projects/demo/assets/film-line-closeup.mp4", "trim": 12.22},
      "logic": "POP-CULTURE: the icon describes himself in the film's own words"
    }
  ],
  "inserts": [{"src": "projects/demo/assets/film-line-closeup.mp4", "at": 5.98, "trim": 12.3, "duration": 1.9, "db": 0}],
  "phrases": [
    {"from": 0, "to": 0, "layout": {"mode": "center", "y": 0.72}, "style": {"0": {"size": "M"}}},
    {"from": 1, "to": 1, "layout": {"mode": "center", "y": 0.72}, "style": {"1": {"size": "M"}}},
    {"from": 2, "to": 2, "layout": {"mode": "center", "y": 0.72}, "style": {"2": {"size": "M"}}},
    {"from": 3, "to": 3, "layout": {"mode": "center", "y": 0.72}, "style": {"3": {"size": "M"}}}
  ]
}
```

### A4 Two-frame strobe / logo slam

- **Looks like:** (a) 4–7 logos, each pre-rendered pixelated on its own flat brand-colour field, 2 f each (12.5 Hz); or 7 photos of the subject at 2 f each. (b) One brand mark slamming in from ~250 % to ~60 % over 6 f with a 2 f inverted flash and white glitch rectangles, the two caption words flanking it. Thylmann frames it with "The Most" XL black on a white vignette before the strobe, and a dot globe on flat blue #2555fe flanked by "on the … internet" after it.
- **Use when:** the hook's first noun is a category ("the most visited websites"), a person nobody knows by face ("this guy"), or a brand ("Anthropic named Claude…").
- **Budget:** once, ≤0.7 s.
- **Measured:** T 0.00–1.64; N 0.00–0.56 (photo burst); C 0.92–1.58 (logo slam). 3/8.
- **(approx)** the `logo` shot settles from 112 % instead of slamming from 250 %; black type on white uses `charcoal` (gaps 11, 35).

```json
{
  "words": [
    {"text": "The", "start": 0.04, "end": 0.16},
    {"text": "Most", "start": 0.16, "end": 0.32},
    {"text": "visited", "start": 0.32, "end": 0.76},
    {"text": "websites", "start": 0.76, "end": 1.16},
    {"text": "on", "start": 1.16, "end": 1.3},
    {"text": "the", "start": 1.3, "end": 1.4},
    {"text": "internet", "start": 1.4, "end": 1.64}
  ],
  "shots": [
    {"start": 0, "end": 0.32, "kind": "slate", "bg": "white", "logic": "LITERAL: the claim, set as a title"},
    {
      "start": 0.32, "end": 0.76, "kind": "burst",
      "items": [
        {"src": "projects/demo/assets/logo-site1-on-cyan.png"},
        {"src": "projects/demo/assets/logo-site2-on-red.png"},
        {"src": "projects/demo/assets/logo-site3-on-yellow.png"},
        {"src": "projects/demo/assets/logo-site4-on-green.png"},
        {"src": "projects/demo/assets/logo-site5-on-white.png"}
      ],
      "logic": "RECEIPT: the most visited websites, 2 f each"
    },
    {"start": 0.76, "end": 1.16, "kind": "color-block", "color": "#0b0b0c", "logo": "projects/demo/assets/icon-websites.png", "transition": "glitch", "logic": "LITERAL: websites"},
    {"start": 1.16, "end": 1.64, "kind": "footage", "media": {"src": "projects/demo/assets/dot-globe-on-blue.mp4"}, "logic": "LITERAL: the internet"}
  ],
  "phrases": [
    {"from": 0, "to": 1, "until": 0.32, "color": "charcoal", "layout": {"mode": "center", "y": 0.5}, "style": {"0": {"size": "XL"}, "1": {"size": "XL"}}},
    {"from": 3, "to": 3, "layout": {"mode": "center", "y": 0.72}},
    {"from": 4, "to": 6, "layout": {"mode": "flank", "y": 0.5, "gap": 0.42, "split": 2}, "style": {"4": {"size": "M"}, "5": {"size": "M"}, "6": {"size": "M"}}}
  ]
}
```

### A5 Same-phrase supercut with a locked caption

- **Looks like:** 4 clips of famous people each saying the topic phrase in their own audio, 15–30 f each, hard cuts; the reel opens on 3 f of colour-inverted picture. One serif-italic caption ("first" S over "principles" M, white glow) sits right of centre (x ≈ 0.6, y ≈ 0.68) and never moves across the cuts. The VO starts after the last clip.
- **Use when:** the topic is a phrase everyone repeats ("first principles", "product-market fit").
- **Budget:** once, 2.5–3.5 s.
- **Measured:** F 0.00–3.42. 1/8.
- **(approx)** the caption's 3–4 f red/RGB flicker on each underlying cut is missing (gap 16).

```json
{
  "words": [
    {"text": "first", "start": 0.45, "end": 0.7},
    {"text": "principles", "start": 0.7, "end": 1.2}
  ],
  "shots": [
    {"start": 0, "end": 1.2, "kind": "footage", "transition": "invert", "media": {"src": "projects/demo/assets/founder1-says-phrase.mp4", "trim": 2.1, "volume": 1}, "camera": {"scale": [1.0, 1.04]}, "logic": "LITERAL: the speaker says the phrase"},
    {"start": 1.2, "end": 2.1, "kind": "footage", "media": {"src": "projects/demo/assets/founder2-says-phrase.mp4", "trim": 40.5, "volume": 1}, "logic": "LITERAL"},
    {"start": 2.1, "end": 2.75, "kind": "footage", "media": {"src": "projects/demo/assets/founder3-says-phrase.mp4", "trim": 11.0, "volume": 1}, "logic": "LITERAL"},
    {"start": 2.75, "end": 3.42, "kind": "footage", "media": {"src": "projects/demo/assets/founder4-says-phrase.mp4", "trim": 300.2, "volume": 1}, "logic": "LITERAL"}
  ],
  "phrases": [
    {"from": 0, "to": 1, "until": 3.42, "layout": {"mode": "free", "x": 0.6, "y": 0.68, "align": "left"}, "style": {"0": {"font": "serif"}, "1": {"font": "serif", "size": "M"}}}
  ]
}
```

### A6 Silent cold open (vertical format)

- **Looks like:** a recognisable viral clip at full bleed; 0.75 s of near silence; the clip's own impact sound at 0.77 s; VO and the first display word at 1.0 s; a punch-in to ~110 % at 1.53 s. Captions are a display sandwich: condensed caps / small sans line / condensed caps.
- **Use when:** a famous moment contradicts the claim (a Tesla failing under "Tesla isn't the first car company…").
- **Budget:** once.
- **Measured:** V 0.00–2.47 (1080×1920). 1/8.
- **(approx)** Tesla's condensed caps are tracked out ~+0.4 em and white; the engine has no tracking control (gap 17).

```json
{
  "width": 1080, "height": 1920, "fps": 25,
  "words": [
    {"text": "Tesla", "start": 1.0, "end": 1.3},
    {"text": "isn't", "start": 1.3, "end": 1.5},
    {"text": "the", "start": 1.5, "end": 1.62},
    {"text": "first", "start": 1.62, "end": 1.85},
    {"text": "car", "start": 1.85, "end": 2.05},
    {"text": "company,", "start": 2.05, "end": 2.47}
  ],
  "shots": [
    {
      "start": 0, "end": 2.47, "kind": "footage",
      "media": {"src": "projects/demo/assets/viral-failure-moment.mp4", "trim": 14.0},
      "camera": {"steps": [{"at": 0, "scale": 1.0}, {"at": 1.53, "scale": 1.1}]},
      "logic": "EMOTION: irony, the brand failing under the claim of dominance"
    }
  ],
  "inserts": [{"src": "projects/demo/assets/viral-failure-moment.mp4", "at": 0, "trim": 14.0, "duration": 1.0, "db": 0}],
  "music": {"src": "projects/demo/assets/music-bed.mp3", "db": -20, "drops": [{"from": 0, "to": 1.0}]},
  "phrases": [
    {"from": 0, "to": 5, "layout": {"mode": "center", "y": 0.22}, "style": {"0": {"font": "condensed", "size": "L"}, "5": {"font": "condensed", "size": "L"}}}
  ]
}
```

### A7 Name reveal beat

- **Looks like:** a glitch into an off-white paper canvas with a small photo (w ≈ 0.32) and charcoal S words flanking it ("His | name's"), 13–19 f. Then the photo fills the frame, or the subject becomes a sticker cut-out (4 px white border) over a defocused copy of the photo, with the name M stacked beside the face (22 f). Shannon variant: B&W portrait, "Meet" S, then "Claude / Shannon" XL left-aligned right of the face.
- **Use when:** "His name's…", "Meet…", at 4–11 s, straight after the hook.
- **Budget:** once.
- **Measured:** P 8.00–9.90; A 9.95–11.72 (paper → photo jumps to full height → pixelate/invert → hero close-up); C 3.96–5.50; T 19.92–21.04 (name on a Mac CRT). 4/8.

```json
{
  "words": [
    {"text": "His", "start": 8.25, "end": 8.6},
    {"text": "name's", "start": 8.6, "end": 9.0},
    {"text": "Palmer", "start": 9.0, "end": 9.4},
    {"text": "Luckey,", "start": 9.4, "end": 9.9}
  ],
  "shots": [
    {
      "start": 8.0, "end": 9.0, "kind": "paper", "transition": "glitch",
      "items": [{"media": {"src": "projects/demo/assets/subject-landscape.jpg"}, "x": 0.5, "y": 0.5, "w": 0.32, "frame": "thin"}],
      "logic": "LITERAL: who he is, small and quiet before the reveal"
    },
    {
      "start": 9.0, "end": 9.9, "kind": "cutout-swap",
      "cutout": "projects/demo/assets/subject-cutout.png", "outline": "sticker", "grid": false,
      "backgrounds": [{"src": "projects/demo/assets/subject-landscape-blurred.jpg", "at": 0}],
      "logic": "LITERAL: name reveal"
    }
  ],
  "phrases": [
    {"from": 0, "to": 1, "color": "charcoal", "layout": {"mode": "flank", "y": 0.5, "gap": 0.4, "split": 1}},
    {"from": 2, "to": 3, "layout": {"mode": "stack", "align": "left", "x": 0.6, "y": 0.45}, "style": {"2": {"size": "M"}, "3": {"size": "M"}}}
  ]
}
```

---

## B. Caption and type devices

### B1 Default kinetic caption

- **Looks like:** Helvetica Neue Bold (`fontPreset: "helvetica"`, Palantir, Social Network, Thylmann, Shannon) or SF Pro Medium (`"sf"`, Ackman). White with a soft dark shadow. Each word enters over 3 f on its onset ±1 f: opacity 0 → 1, blur 10 → 0 px, rise 7 px, scale 105 → 100 %. No exit: the phrase is replaced when the next one starts. The block drifts ~0.6 px/f with the shot. 2–5 words per phrase; the line re-centres as it grows.
- **Use when:** every spoken word, unless the picture carries it (B12).
- **Measured:** P every shot (entrance measured frame by frame); S 16.80 ("Zuck" visible 0.02 s after its VO onset). 7/8.

```json
{
  "fontPreset": "helvetica",
  "words": [
    {"text": "and", "start": 9.9, "end": 10.1},
    {"text": "the", "start": 10.1, "end": 10.25},
    {"text": "same", "start": 10.25, "end": 10.5},
    {"text": "company", "start": 10.5, "end": 10.75}
  ],
  "phrases": [{"from": 0, "to": 3, "layout": {"mode": "center", "y": 0.5}}]
}
```

### B2 Emphasis by size (small over big)

- **Looks like:** the key word jumps to L (124 px) or XL (184 px) while its lead-in words stay S and sit on their own line above it ("Being a / **founder**", "from his / **dorm**", "His name's / **Bill Ackman.**").
- **Which words:** the noun that names the subject, the charged word (weapons, fraudsters, CIA, afraid), figures (2002, $1.4 billion, 4:00 am), the verdict or punchline clause. Never a function word. Social Network's rule: at most one big word per shot, usually the clause's last stressed word.
- **Budget:** one L/XL every ~4 s (P 22 in 78 s, T 22 in 75 s, F 12 in 100 s).
- **Measured:** S 6.52–7.40, 29.60–30.40; P 17.38–18.92 ("apologizing" L); A 9.95–11.72. 8/8.

```json
{
  "words": [
    {"text": "being", "start": 6.52, "end": 6.75},
    {"text": "a", "start": 6.75, "end": 6.85},
    {"text": "founder", "start": 6.85, "end": 7.4},
    {"text": "wasn't", "start": 7.4, "end": 7.7},
    {"text": "a", "start": 7.7, "end": 7.8},
    {"text": "flex.", "start": 7.8, "end": 8.24}
  ],
  "phrases": [
    {"from": 0, "to": 2, "layout": {"mode": "center", "y": 0.48}, "style": {"2": {"size": "L"}}},
    {"from": 3, "to": 5, "layout": {"mode": "center", "y": 0.4}, "style": {"5": {"size": "L"}}}
  ]
}
```

### B3 Row (word per position)

- **Looks like:** 3–6 S words spread evenly across the width at fixed slots, each appearing on its onset ("This · is · the · most", "every · CEO · in · America", "which · version · of · Ackman").
- **Use when:** connective runs, roll calls, a clause that builds across several cuts.
- **Measured:** P 0.00–0.83; A 1.70–3.00, 85.56–86.68; N 63.08–64.20. 5/8.

```json
{"phrases": [{"from": 0, "to": 3, "layout": {"mode": "row", "y": 0.52}}]}
```

### B4 Flank

- **Looks like:** the phrase split left and right of a head, object or card, on one baseline. `split` = words on the left; `gap` = 0.22–0.42 of the width (wider for a centred object).
- **Use when:** a two-part phrase around a hero object ("Silicon | Valley", "wearable [device] computer", "on the [globe] internet", "going viral [card] every week").
- **Measured:** P 1.90–3.20; C 8.71–10.13; T 1.16–1.64, 29.72–30.80; S 62.28–63.80. 6/8.

```json
{
  "phrases": [
    {"from": 0, "to": 3, "layout": {"mode": "flank", "y": 0.55, "gap": 0.36, "split": 2}, "style": {"1": {"size": "M"}, "3": {"size": "M"}}}
  ]
}
```

### B5 Stack (punchline column)

- **Looks like:** one word per line, leading ~0.9, aligned to the outer edge: text in the right third is right-aligned, text in the left third left-aligned. Often XL for a quote's last clause, M for a build-up.
- **Use when:** the punchline or the last clause of a quote ("on / occasion / kill / them", "they / didn't / like", "even / Einstein / was / wrong…", "built / the / internet / you / scroll / all / day.").
- **Measured:** P 51.92–56.25 (XL, right), 16.50–17.38 (XL, left), 70.54–72.62 (M charcoal); F 39.83–45.13; C 26.46–27.50, 41.46–43.13. 7/8.

```json
{
  "words": [
    {"text": "on", "start": 54.6, "end": 54.75},
    {"text": "occasion", "start": 54.75, "end": 55.2},
    {"text": "kill", "start": 55.2, "end": 55.42},
    {"text": "them.", "start": 55.42, "end": 55.65}
  ],
  "phrases": [
    {"from": 0, "to": 3, "layout": {"mode": "stack", "align": "right", "x": 0.92, "y": 0.45}, "style": {"0": {"size": "XL"}, "1": {"size": "XL"}, "2": {"size": "XL"}, "3": {"size": "XL"}}}
  ]
}
```

### B6 Dark type on light pages

- **Looks like:** the same font in charcoal (#3a3a3a, faint shadow) on paper canvases, white slates and paper-backed cards. Thylmann goes near-black (#111), Shannon #1d1a1e (both nearest is `charcoal` today).
- **Use when:** any `paper`, white `slate`, or `card` with `bg: "paper"`.
- **Measured:** P 8.25–9.00, 12.20–13.00, 69.33–76.60; T 0.00–0.32, 41.40–42.28; C 38.50–40.08. 7/8.

```json
{"phrases": [{"from": 0, "to": 2, "color": "charcoal", "layout": {"mode": "center", "y": 0.5}}]}
```

### B7 Serif italic

Three different uses; only 3/8 reels use serif at all, so treat it as an accent.

- **(a) Breath card (F):** pure black slate, serif italic small over big ("and still" S / "be wrong" L) with white bloom, 18–43 f, after a ~0.5 s music dip (about −24 dB in the reel; approx: a short `drops` entry, which goes fully silent). Measured F 50.29–52.00, 62.50–63.38.
- **(b) One italic word inside a sans line (T):** "his *empire*", "who's *click* actually", "in a *single*". Same size as its neighbours. Measured T 4.84–5.68, 16.52–17.68, 56.40–57.84.
- **(c) Bold italic payoff word (V):** "Boom. New *category.*" (approx: the engine's serif is a regular-weight italic).
- **Use when:** reflective or emotional words, questions, the turn ("but honestly", "asking *why?*").

```json
{
  "words": [
    {"text": "and", "start": 50.3, "end": 50.5},
    {"text": "still", "start": 50.5, "end": 50.9},
    {"text": "be", "start": 50.9, "end": 51.2},
    {"text": "wrong.", "start": 51.2, "end": 52.0},
    {"text": "his", "start": 4.84, "end": 5.05},
    {"text": "empire", "start": 5.05, "end": 5.68}
  ],
  "shots": [
    {"start": 50.29, "end": 52.0, "kind": "slate", "bg": "black", "logic": "EMOTION: rest beat on the moral"}
  ],
  "phrases": [
    {"from": 0, "to": 3, "layout": {"mode": "center", "y": 0.5}, "style": {"0": {"font": "serif"}, "1": {"font": "serif"}, "2": {"font": "serif", "size": "L"}, "3": {"font": "serif", "size": "L"}}},
    {"from": 4, "to": 5, "layout": {"mode": "center", "y": 0.55}, "style": {"5": {"font": "serif"}}}
  ],
  "music": {"src": "projects/demo/assets/music-bed.mp3", "db": -22, "drops": [{"from": 49.8, "to": 50.3}]}
}
```

### B8 Condensed caps title

- **Looks like:** heavy condensed caps (Anton). Ackman: yellow (#f5cf1d, engine #f7d117) with glow, line 1 L and line 2 M (~75 %), word by word, centred over the chest of the pop-culture clip. Tesla: white, wide-tracked, only for the protagonist noun (TESLA, STARBUCKS, COACH).
- **Use when:** the pop-culture title callout ("the real wolf of Wall Street"); the protagonist brand in the vertical format.
- **Budget:** once per reel.
- **Measured:** A 5.00–6.92; V 1.00–2.47, 12.43–14.00. 2/8.
- Tip: author "the real" as one token so "THE REAL" and "WOLF" share the L line (max 2 big words per line).

```json
{
  "words": [
    {"text": "the real", "start": 5.0, "end": 5.45},
    {"text": "wolf", "start": 5.45, "end": 5.8},
    {"text": "of", "start": 5.8, "end": 5.92},
    {"text": "Wall", "start": 5.92, "end": 6.2},
    {"text": "Street.", "start": 6.2, "end": 6.92}
  ],
  "shots": [
    {"start": 5.0, "end": 6.92, "kind": "footage", "transition": "flash", "media": {"src": "projects/demo/assets/film-title-scene.mp4", "trim": 33.0}, "camera": {"scale": [1.0, 1.05]}, "logic": "POP-CULTURE: the film the subject is compared to"}
  ],
  "phrases": [
    {"from": 0, "to": 4, "layout": {"mode": "center", "y": 0.55}, "style": {"0": {"font": "condensed", "color": "yellow", "size": "L"}, "1": {"font": "condensed", "color": "yellow", "size": "L"}, "2": {"font": "condensed", "color": "yellow", "size": "M"}, "3": {"font": "condensed", "color": "yellow", "size": "M"}, "4": {"font": "condensed", "color": "yellow", "size": "M"}}}
  ]
}
```

### B9 Colour word

- **Looks like:** one word in colour for 15–25 f. Red with a red glow for the icon or enemy (P "Tony Stark", L); acid green for money (A "money," XL, with the banknote engraving showing through, approx: plain green). Other accents seen (cyan fill wipe, teal, RGB-split fill, chrome caps) are not in the palette yet (gap 11).
- **Use when:** a name that is the pop-culture icon, money words. At most 1–3 per reel.
- **Measured:** P 4.40–5.90; A 31.10–31.72, 14.10–14.84; T 35.44–37.08, 67.00–67.76; N 9.36–10.28. 4/8.

```json
{
  "phrases": [
    {"from": 0, "to": 1, "layout": {"mode": "center", "y": 0.5}, "style": {"1": {"size": "XL", "color": "green"}}}
  ]
}
```

### B10 Logo as word

- **Looks like:** the company's logo image replaces its name inside the caption line, sized to the word's cap height (L/XL ≈ 100–150 px tall), white with glow on dark.
- **Use when:** the VO says a company name that has a strong mark ("The [Palantir] Mafia", "[f]acebook").
- **Measured:** P 51.17–51.92 (logo XL alone), 72.62–74.00; N 49.48–51.20. 2/8.

```json
{
  "words": [
    {"text": "The", "start": 72.62, "end": 72.8},
    {"text": "Palantir", "start": 72.8, "end": 73.3},
    {"text": "Mafia", "start": 73.3, "end": 74.0}
  ],
  "phrases": [
    {"from": 0, "to": 2, "layout": {"mode": "center", "y": 0.5}, "style": {"1": {"size": "L", "logo": "projects/demo/assets/logo-palantir-white.png"}}}
  ]
}
```

### B11 Caption held across cuts (locked block over a face carousel)

- **Looks like:** one phrase, often a left-aligned M stack in the upper-left, builds word by word and stays put while 4–5 faces swap under it every 8–18 f. Also a single keyword bleeding 1+ frames across a cut ("fraudsters", "computers", "4:00 am").
- **Use when:** the words describe a group the faces illustrate ("instead of borrowing someone else's answers"), or a keyword straddles a cut.
- **Measured:** F 22.67–24.70; P 47.75; S 10.28, 54.56; T 39.76. 4/8.

```json
{
  "words": [
    {"text": "instead", "start": 22.67, "end": 22.95},
    {"text": "of", "start": 22.95, "end": 23.05},
    {"text": "borrowing", "start": 23.05, "end": 23.5},
    {"text": "someone", "start": 23.5, "end": 23.85},
    {"text": "else's", "start": 23.85, "end": 24.15},
    {"text": "answers.", "start": 24.15, "end": 24.7}
  ],
  "shots": [
    {"start": 22.67, "end": 23.2, "kind": "footage", "media": {"src": "projects/demo/assets/founder-a.mp4", "trim": 80.0}, "logic": "LITERAL: someone else"},
    {"start": 23.2, "end": 23.6, "kind": "footage", "media": {"src": "projects/demo/assets/founder-b.mp4", "trim": 12.0}, "logic": "LITERAL"},
    {"start": 23.6, "end": 24.1, "kind": "footage", "media": {"src": "projects/demo/assets/founder-c.mp4", "trim": 5.5}, "logic": "LITERAL"},
    {"start": 24.1, "end": 24.7, "kind": "footage", "media": {"src": "projects/demo/assets/founder-d.mp4", "trim": 41.0}, "logic": "LITERAL"}
  ],
  "phrases": [
    {"from": 0, "to": 5, "layout": {"mode": "stack", "align": "left", "x": 0.08, "y": 0.36}, "style": {"0": {"size": "M"}, "1": {"size": "M"}, "2": {"size": "M"}, "3": {"size": "M"}, "4": {"size": "M"}, "5": {"size": "M"}}}
  ]
}
```

### B12 Caption suppressed

- **Looks like:** no caption while a sign, a cover, a UI, a list or a painting carries the words. End the previous phrase with `until` and add no phrase for those words.
- **Use when:** the picture already says it (MBIA's sign for "MBIA", the paper's cover for its title, the rolodex for "people smarter than you"); an uncaptioned news anchor; long UI or 3D explainers (Nikita leaves ~50 % of its VO uncaptioned).
- **Measured:** A 21.00–22.36, 38.68–41.76; C 45.50–47.66; F 12.30–14.00, 48.46–50.29, 52.00–53.33; N 19.40–33.40. 5/8.

```json
{
  "shots": [
    {"start": 45.5, "end": 47.66, "kind": "card", "bg": "paper", "card": {"type": "screenshot", "image": "projects/demo/assets/paper-cover.png", "highlight": [12, 30, 70, 12]}, "logic": "RECEIPT: the title on the object is the caption"}
  ],
  "phrases": [{"from": 0, "to": 3, "until": 45.5, "layout": {"mode": "flank", "y": 0.5, "gap": 0.4, "split": 2}}]
}
```

### B13 Number build (approx)

- **Looks like:** the figure grows as it is spoken: "1" → "1." → "1.4" → "1.4 billion" → "1.4 billion dollars.", across the cuts of a money strobe, landing on the payoff clip. Social Network: "19" → "19 year" → "19 year old". Nikita: "48" → "48 days".
- **Use when:** money, ages, durations, counts.
- **Measured:** A 48.16–51.80; S 27.08–27.96; N 49.48–51.20. 3/8.
- **(approx)** author successive tokens: one phrase for "1", the next for "1.4 / billion / dollars." Character-by-character build is gap 10.

```json
{
  "words": [
    {"text": "1", "start": 49.2, "end": 49.6},
    {"text": "1.4", "start": 49.6, "end": 50.08},
    {"text": "billion", "start": 50.08, "end": 50.6},
    {"text": "dollars.", "start": 50.6, "end": 51.8}
  ],
  "shots": [
    {"start": 49.2, "end": 50.08, "kind": "burst", "items": [{"src": "projects/demo/assets/macro-one-dollar.mp4"}, {"src": "projects/demo/assets/hundred-stacks.mp4"}, {"src": "projects/demo/assets/fanned-hundreds.mp4"}, {"src": "projects/demo/assets/hundred-stacks-2.mp4"}], "logic": "LITERAL: money, the 1 lands on a $1 bill"},
    {"start": 50.08, "end": 51.8, "kind": "footage", "media": {"src": "projects/demo/assets/film-money-throw.mp4", "trim": 95.0}, "logic": "POP-CULTURE: what $1.4 billion feels like"}
  ],
  "phrases": [
    {"from": 0, "to": 0, "layout": {"mode": "center", "y": 0.5}, "style": {"0": {"size": "M"}}},
    {"from": 1, "to": 3, "layout": {"mode": "center", "y": 0.5}, "style": {"1": {"size": "L"}, "2": {"size": "L"}, "3": {"size": "M"}}}
  ]
}
```

### B14 Text behind subject (approx)

- **Looks like:** one word filling 40–75 % of the frame width (250–650 px), centred, *behind* the person, who occludes part of a letter as they move. Opacity ramps over 6 f from the VO onset. Social Network uses it 3 times ("Zuck", "cold", "disposable"); Thylmann splits "built [Walter] his"; Nikita puts the head in front of the "0" of "2017".
- **Use when:** a name or one-word verdict about the person on screen, when the subject crosses the frame centre.
- **Budget:** 0–3 per reel.
- **Measured:** S 15.64–17.16, 17.96–18.60, 30.40–32.78; T 6.76–7.48; N 9.36–10.28. 3/8.
- **(approx)** no matte layer and no size above XL (gap 7): place the XL word beside the head instead.

```json
{
  "phrases": [
    {"from": 0, "to": 0, "layout": {"mode": "free", "x": 0.72, "y": 0.42, "align": "center"}, "style": {"0": {"size": "XL"}}}
  ]
}
```

Not yet expressible (Nikita only): per-character typewriter with a cursor, a random-glyph scramble ("NOTHING"), an emoji replacing a letter ("No B💰dget"), an inline video chip as a word (gap 30).

---

## C. Composites and canvases

### C1 Paper canvas

- **Looks like:** off-white page (#f6f5f2 centre → #d9d8d3 corners, faint fibre noise). Items pop in over 6 f with a slight overshoot (scale 0.86 → 1) and ±3–6° tilt, soft drop shadow. Frames: `thin` (6 px white border), `polaroid`, `pin` (red pushpin and strings, swings ±3°, settling over ~2 s), `gold` (ornate frame), `sticker` (cut-out with a white border). Captions in charcoal, flanking the item. Ungraded.
- **Use when:** name reveals, "who" beats, a pile of photos ("look cool as hell"), the close ("The PayPal Mafia…"), quiet moral beats.
- **Budget:** 3–7 shots per reel, 13–60 f each.
- **Measured:** S 1.16–2.75 (6 photos at 1.16 / 1.24 / 1.28 / 1.32 / 1.56 / 1.80); P 69.33–70.54 (pinned photo swinging), 23.38–25.33; T 3.04–3.64 (polaroid stack); N 33.40–35.16. 7/8.

```json
{
  "shots": [
    {
      "start": 1.16, "end": 2.75, "kind": "paper", "tone": "white", "camera": {"scale": [1.0, 1.04]},
      "items": [
        {"media": {"src": "projects/demo/assets/founder-photo-1.jpg"}, "x": 0.24, "y": 0.3, "w": 0.24, "rot": -5, "frame": "polaroid", "at": 0},
        {"media": {"src": "projects/demo/assets/founder-photo-2.jpg"}, "x": 0.72, "y": 0.28, "w": 0.22, "rot": 4, "frame": "thin", "at": 0.08},
        {"media": {"src": "projects/demo/assets/founder-photo-3.jpg"}, "x": 0.5, "y": 0.5, "w": 0.26, "rot": -2, "frame": "pin", "at": 0.12},
        {"media": {"src": "projects/demo/assets/founder-photo-4.jpg"}, "x": 0.2, "y": 0.72, "w": 0.22, "rot": 6, "frame": "thin", "at": 0.16},
        {"media": {"src": "projects/demo/assets/founder-photo-5.jpg"}, "x": 0.78, "y": 0.7, "w": 0.24, "rot": -4, "frame": "polaroid", "at": 0.4},
        {"media": {"src": "projects/demo/assets/founder-cutout.png"}, "x": 0.5, "y": 0.8, "w": 0.16, "frame": "sticker", "at": 0.64}
      ],
      "logic": "METAPHOR: 'cool' = founders as celebrity iconography"
    }
  ],
  "phrases": [{"from": 0, "to": 3, "color": "charcoal", "layout": {"mode": "center", "y": 0.5}}]
}
```

### C2 Text slate (rest beat)

- **Looks like:** white (#ffffff centre → #c9c9c6 corners) or black (#141416 → #050506). 1–6 words: charcoal S on white, one word every ~6 f in replace or accumulate mode (the line re-centres as it grows); white sans or serif on black. 11–43 f. Often entered after a flash or blur-flash, and paired with a music drop plus a sub boom (S) or a ~0.5 s dip (F).
- **Use when:** turns and morals: "Then", "It was supposed to be a warning", "They thought", "So they dropped out", "Eight years in", "And that idea", "And right now" (black, before the close), the CTA.
- **Budget:** 2–6 per reel.
- **Measured:** S 12.56–13.00, 22.44–24.00, 35.08–35.64; C 38.50–40.08, 43.13–43.96, 55.00–56.00; A 79.40–80.32; F 78.38–79.17; T 23.96–25.24. 7/8.

```json
{
  "words": [
    {"text": "It", "start": 22.44, "end": 22.6},
    {"text": "was", "start": 22.6, "end": 22.8},
    {"text": "supposed", "start": 22.8, "end": 23.15},
    {"text": "to", "start": 23.15, "end": 23.3},
    {"text": "be", "start": 23.3, "end": 23.45},
    {"text": "a", "start": 23.45, "end": 23.55},
    {"text": "warning.", "start": 23.55, "end": 24.0}
  ],
  "shots": [
    {"start": 22.44, "end": 24.0, "kind": "slate", "bg": "white", "logic": "BRIDGE: sober beat for the moral"}
  ],
  "phrases": [
    {"from": 0, "to": 2, "color": "charcoal", "layout": {"mode": "center", "y": 0.5}},
    {"from": 3, "to": 6, "color": "charcoal", "layout": {"mode": "center", "y": 0.5}}
  ],
  "music": {"src": "projects/demo/assets/music-bed.mp3", "db": -22, "drops": [{"from": 22.44, "to": 24.0}]},
  "sfx": [{"src": "projects/demo/assets/sfx-sub-boom.wav", "at": 22.4, "db": -3}]
}
```

### C3 Page flip on the trigger word (approx)

- **Looks like:** a line types on per word in dark grey on a light page; on the trigger word the same layout hard-cuts to a charcoal page with the whole line in white with glow (and an icon if relevant).
- **Use when:** the climax word ("then right when the **bell rings**"), the CTA ("Book a call **now**"). Thylmann does the same with an invert on "had a **clue**".
- **Budget:** 0–2.
- **Measured:** N 38.76–40.16, 68.56–69.60; T 43.60–44.12. 2/8.
- **(approx)** a phrase can't change colour mid-way, so duplicate the earlier tokens with the flip time as their start (gap 18).

```json
{
  "words": [
    {"text": "Book", "start": 68.56, "end": 68.7},
    {"text": "a", "start": 68.7, "end": 68.78},
    {"text": "call", "start": 68.78, "end": 69.04},
    {"text": "Book", "start": 69.04, "end": 69.04},
    {"text": "a", "start": 69.04, "end": 69.04},
    {"text": "call", "start": 69.04, "end": 69.04},
    {"text": "now.", "start": 69.04, "end": 69.6}
  ],
  "shots": [
    {"start": 68.56, "end": 69.04, "kind": "slate", "bg": "white", "logic": "LITERAL: the ask"},
    {"start": 69.04, "end": 69.6, "kind": "slate", "bg": "black", "logic": "EMOTION: same flip as the story's climax"}
  ],
  "phrases": [
    {"from": 0, "to": 2, "color": "charcoal", "layout": {"mode": "center", "y": 0.5}, "style": {"0": {"size": "M"}, "1": {"size": "M"}, "2": {"size": "M"}}},
    {"from": 3, "to": 6, "layout": {"mode": "center", "y": 0.5}, "style": {"3": {"size": "M"}, "4": {"size": "M"}, "5": {"size": "M"}, "6": {"size": "M"}}}
  ]
}
```

### C4 Inset card / card staircase (approx)

- **Looks like:** footage in a framed card on a page. Staircase: a centred card grows in discrete steps (≈ 6 % → 25 % → 40 % → 55 % → 85 % of the width) every 6 f, each step a new clip, swapped with a 1–2 f horizontal smear. PIP shrink: the same clip cut down to ~17 % width centred on black ("let's be friends"). Stacked cards on black for contrast pairs (vertical).
- **Use when:** "who is this guy" build-ups, "the same trick" (reprise the staircase), something small or insincere, the CTA's shrinking frame.
- **Budget:** 0–3.
- **Measured:** N 1.84–2.76, 51.20–53.20, 64.20–66.72; A 58.56–59.48; T 44.12–44.96 (card zooms to full frame); C 1.58–2.71; V 6.83–10.73. 5/8.
- **(approx)** no black page and no animated card size: use a run of `paper` shots (grey tone) with growing `w` (gap 2).

```json
{
  "shots": [
    {"start": 1.84, "end": 2.08, "kind": "paper", "tone": "grey", "items": [{"media": {"src": "projects/demo/assets/subject-walk.mp4", "trim": 3.0}, "x": 0.5, "y": 0.5, "w": 0.1, "frame": "none"}], "logic": "EMOTION: zooming in on who this is"},
    {"start": 2.08, "end": 2.32, "kind": "paper", "tone": "grey", "items": [{"media": {"src": "projects/demo/assets/subject-street.mp4", "trim": 8.0}, "x": 0.5, "y": 0.5, "w": 0.25, "frame": "none"}], "logic": "EMOTION"},
    {"start": 2.32, "end": 2.56, "kind": "paper", "tone": "grey", "items": [{"media": {"src": "projects/demo/assets/subject-outdoor.mp4", "trim": 21.0}, "x": 0.5, "y": 0.5, "w": 0.4, "frame": "none"}], "logic": "EMOTION"},
    {"start": 2.56, "end": 2.76, "kind": "paper", "tone": "grey", "items": [{"media": {"src": "projects/demo/assets/subject-interview.mp4", "trim": 64.0}, "x": 0.5, "y": 0.5, "w": 0.55, "frame": "none"}], "logic": "EMOTION"}
  ]
}
```

### C5 Mosaic

- **Looks like:** the current clip shrinks from full frame into the centre (2×2 cells of a 5×4 grid) over 10 f with a slight overshoot, while related tiles fade and scale in around it with a stagger. Variant: next shot, the centre tile is a blank white card ("throwing him out").
- **Use when:** the empire or crowd behind a name ("billionaire", "every founder", "hundreds of kids").
- **Budget:** 0–2.
- **Measured:** P 10.75–12.20 (Anduril products around Palmer), 12.20–13.00 (blank centre); F 3.42–5.63; S 61.40–62.28 (6-up fan-edit grid); N 42.20–43.80. 5/8.

```json
{
  "shots": [
    {
      "start": 10.75, "end": 12.2, "kind": "mosaic", "cols": 5, "rows": 4,
      "center": {"src": "projects/demo/assets/subject-interview.mp4", "trim": 30.0},
      "tiles": [
        {"src": "projects/demo/assets/product-1.jpg"}, {"src": "projects/demo/assets/product-2.mp4"},
        {"src": "projects/demo/assets/product-3.jpg"}, {"src": "projects/demo/assets/website-text.png"},
        {"src": "projects/demo/assets/product-4.mp4"}, {"src": "projects/demo/assets/product-5.jpg"}
      ],
      "logic": "LITERAL: the empire around the billionaire"
    },
    {
      "start": 12.2, "end": 13.0, "kind": "mosaic", "cols": 5, "rows": 4,
      "center": {"src": "projects/demo/assets/white-card.png"},
      "tiles": [{"src": "projects/demo/assets/product-1.jpg"}, {"src": "projects/demo/assets/product-3.jpg"}, {"src": "projects/demo/assets/product-5.jpg"}],
      "logic": "METAPHOR: removed from the picture"
    }
  ]
}
```

### C6 Split screen

- **Looks like:** `2x2` with dark 0.3 % gutters and an optional logo badge (white mark, glow, in a black rounded box) in the centre; `diag3`, a diagonal three-way split entered with `diagonal-wipe`; `1x2` for "X vs Y", with regular-weight labels in each half.
- **Use when:** a crew ("the Palantir Mafia", "one builds the weapons, one runs the surveillance state…"), a pair ("type 1 versus type 2"), a list resolved by a triptych ("doubled").
- **Budget:** 1–3.
- **Measured:** P 40.08–42.00 (2×2 + badge), 58.50–60.33 (diag3); F 63.38–66.00 (1×2 labelled); S 44.68–45.36 (triptych); V 6.83–10.73 (stacked cards). 4/8.

```json
{
  "shots": [
    {
      "start": 40.08, "end": 42.0, "kind": "split", "layout": "2x2",
      "panes": [
        {"src": "projects/demo/assets/alum-1.mp4", "trim": 4.0}, {"src": "projects/demo/assets/alum-2.mp4", "trim": 9.0},
        {"src": "projects/demo/assets/alum-3.mp4", "trim": 1.5}, {"src": "projects/demo/assets/alum-4.mp4", "trim": 22.0}
      ],
      "badge": "projects/demo/assets/logo-palantir-white.png",
      "logic": "LITERAL: the crew"
    },
    {
      "start": 58.5, "end": 60.33, "kind": "split", "layout": "diag3", "transition": "diagonal-wipe",
      "panes": [
        {"src": "projects/demo/assets/member-a.mp4", "trim": 2.0}, {"src": "projects/demo/assets/member-b.mp4", "trim": 6.0},
        {"src": "projects/demo/assets/member-c.mp4", "trim": 11.0}
      ],
      "logic": "LITERAL: what that crew runs"
    }
  ]
}
```

### C7 3D tilt wall

- **Looks like:** the current grid becomes one tile on a tilted plane of tiles (rotateX ≈ 50°, rotateZ ≈ −12°; 6×4 tiles of 480×270 px). The camera glides across for ~62 % of the shot, then flies into the target tile until it fills the frame. Sub boom on the fly-in.
- **Use when:** "it all traces back to…", a reveal hidden among many (the Godfather tile).
- **Budget:** 0–1, 2.5–4 s.
- **Measured:** P 42.00–45.88 (boom 41.9, double boom 45.3–46.8). Cousins (gap 5): C's floating-card void, F's grid camera tour. 1/8 as a wall, 3/8 as a 3D card space.

```json
{
  "shots": [
    {
      "start": 42.0, "end": 45.88, "kind": "tilt-wall", "landOn": 9,
      "tiles": [
        {"src": "projects/demo/assets/old-reel-frame-1.jpg"}, {"src": "projects/demo/assets/old-reel-frame-2.jpg"},
        {"src": "projects/demo/assets/crew-2x2.jpg"}, {"src": "projects/demo/assets/old-reel-frame-3.jpg"},
        {"src": "projects/demo/assets/old-reel-frame-4.jpg"}, {"src": "projects/demo/assets/old-reel-frame-5.jpg"},
        {"src": "projects/demo/assets/old-reel-frame-6.jpg"}, {"src": "projects/demo/assets/old-reel-frame-7.jpg"},
        {"src": "projects/demo/assets/old-reel-frame-8.jpg"}, {"src": "projects/demo/assets/godfather-tile.mp4", "trim": 3.0}
      ],
      "logic": "POP-CULTURE: it all traces back to the godfather"
    }
  ],
  "sfx": [
    {"src": "projects/demo/assets/sfx-sub-boom.wav", "at": 41.9, "db": -2},
    {"src": "projects/demo/assets/sfx-sub-boom.wav", "at": 45.3, "db": 0}
  ]
}
```

### C8 Cut-out on a colour block

- **Looks like:** the subject cut-out (thin white outline) on a flat saturated field with 12 % halftone and tilted photo cards floating around it. Ackman strobes white/red over 3 f, then holds red #ee1c25 on the strongest word; Thylmann puts site logos on their brand colours (cyan #01b0cd, red #e60000, green #4ed600) and a globe on blue #2555fe.
- **Use when:** fear or alarm words ("feared", "alive"), a brand-colour strobe.
- **Budget:** 0–1.
- **Measured:** A 12.68–14.84; T 0.32–1.64. 2/8.
- **(approx)** the white↔red strobe and the cyan fill wipe on the text are missing; use a `flash` entry.

```json
{
  "shots": [
    {
      "start": 14.1, "end": 14.84, "kind": "color-block", "color": "#ee1c25", "transition": "flash",
      "cutout": "projects/demo/assets/subject-cutout.png",
      "floaters": [
        {"media": {"src": "projects/demo/assets/magazine-cover.jpg"}, "x": 0.2, "y": 0.35, "w": 0.2, "rot": -8, "frame": "thin"},
        {"media": {"src": "projects/demo/assets/press-photo.jpg"}, "x": 0.82, "y": 0.6, "w": 0.18, "rot": 6, "frame": "thin", "at": 0.1}
      ],
      "logic": "EMOTION: fear = red"
    }
  ]
}
```

### C9 Investigation board (approx)

- **Looks like:** a paper desk with pinned photos (young portrait, family, press portrait), a dossier folder, a paperclip, coloured pushpins with strings, and one pun prop (a keyboard "End" key for "entire career"). Thylmann's variant is a network of round creator avatars joined by dotted curves with a grey keyword chip under the headline.
- **Use when:** a life or a network summed up in one frame ("his entire career", "media IPs that own the audience").
- **Measured:** A 17.20–18.48; T 72.70–74.80. 2/8.
- **(approx)** strings between pins and the keyword chip are missing (gap 19).

```json
{
  "shots": [
    {
      "start": 17.2, "end": 18.48, "kind": "paper", "tone": "grey", "camera": {"scale": [1.0, 1.05]},
      "items": [
        {"media": {"src": "projects/demo/assets/young-portrait.jpg"}, "x": 0.25, "y": 0.35, "w": 0.18, "rot": -6, "frame": "pin"},
        {"media": {"src": "projects/demo/assets/family-photo.jpg"}, "x": 0.55, "y": 0.3, "w": 0.2, "rot": 3, "frame": "pin", "at": 0.12},
        {"media": {"src": "projects/demo/assets/portrait.jpg"}, "x": 0.8, "y": 0.45, "w": 0.16, "rot": -2, "frame": "polaroid", "at": 0.24},
        {"media": {"src": "projects/demo/assets/end-keycap.png"}, "x": 0.45, "y": 0.72, "w": 0.12, "frame": "sticker", "at": 0.5}
      ],
      "logic": "METAPHOR: the End key = the end of a career"
    }
  ]
}
```

Not yet expressible: timeline ruler scrub (S), floating-card void and grid camera tour with pinned words (C, F), curved-screen carousel (C), photo inside a vintage CRT (T, N), 9:16 fan-edit cards with view counts (S). See gaps 5, 20, 27, 32.

---

## D. Proof / receipt devices

### D1 UI receipt card (with marker highlight)

- **Looks like:** an HTML recreation, crisp: `receipt` (brand, a spinner arc drawing over 10 f that turns into a check, "You paid $10,000.00", recipient line blurred), `tweet`, `headline` (outlet, serif title, dek, image), `screenshot` (any captured page). The card pops in over 7 f with overshoot and pushes 5 %. The yellow highlighter (rgba 247,229,90,0.88) wipes L→R over 6 f at ~0.5 s (or 30 % into the shot) behind `highlight`. Backgrounds: `paper`, `black`, or `media` (blurred 18 px, darkened to 55 %).
- **Use when:** every specific claim: an amount ("a $10,000 donation"), "called X", "bought it", "#1", a quote from a post. The highlight replaces the caption for that beat.
- **Budget:** 2–4 per reel (Nikita 8, Thylmann 11 when the story is about apps or the web), 15–55 f each.
- **Measured:** P 13.00–14.40 (PayPal receipt; highlighter over 6 f); N 53.20–54.88 (Bloomberg headline, black highlight on "Gas"); T 22.08–22.68 (Wikipedia "software called NATS"), 57.84–58.96 ("$140 million."); C 45.50–47.66 (amber highlighter on a cover, 11 + 8 f); A 21.00–21.76 (archived website). 7/8.

```json
{
  "shots": [
    {
      "start": 13.0, "end": 14.4, "kind": "card", "bg": "paper", "transition": "zoom-blur",
      "card": {"type": "receipt", "brand": "PayPal", "amount": "$10,000.00 USD", "line": "Recipient hidden", "highlight": true},
      "logic": "RECEIPT: the donation itself"
    },
    {
      "start": 53.2, "end": 54.88, "kind": "card", "bg": "black", "transition": "whip",
      "card": {"type": "headline", "outlet": "Bloomberg", "title": "Discord acquires teen-focused social network app Gas", "highlight": "Gas"},
      "logic": "RECEIPT: the acquisition"
    },
    {
      "start": 22.08, "end": 22.68, "kind": "card", "bg": "media", "media": {"src": "projects/demo/assets/subject-event.mp4"},
      "card": {"type": "screenshot", "image": "projects/demo/assets/wiki-paragraph.png", "highlight": [18, 42, 46, 9]},
      "logic": "RECEIPT: the software, in writing"
    }
  ]
}
```

### D2 Stat card (count-up)

- **Looks like:** a big white number (230 px, weight 700, tight tracking) counting up over ≤30 f with an ease-out, label 46 px under it. On `media` the plate is blurred and darkened.
- **Use when:** a figure is the point and there is no UI or document to recreate. When a UI exists (Nikita's following counter rolling 220 → 899 inside the account card), recreate the UI instead (gap 31).
- **Measured:** N 28.00–30.20 (counter inside UI); S 36.68–38.00 (the film's own flip counter). 1–2/8.

```json
{
  "shots": [
    {"start": 28.0, "end": 30.2, "kind": "card", "bg": "media", "media": {"src": "projects/demo/assets/teens-on-phones.mp4"}, "card": {"type": "stat", "value": 899, "label": "following"}, "logic": "RECEIPT: a number going up"}
  ]
}
```

### D3 Source-audio quote with drop-and-slam

- **Looks like:** the real speaker at a mic, slow push (1.00 → 1.03). Captioned in the same sans: S–M words on the chest or in the empty side, the last clause as an XL stack (B5). Entered with a `glitch` (P) or a scanline glitch plus a boom (F). The music cuts to silence for the quote and slams back, often louder, on the next VO word.
- **Use when:** the person's own words prove or escalate the claim; an authority quote; the line that must land. Use a full drop for one such line per reel; for other inserts keep the music on (or ducked, gap 9).
- **Budget:** 2–3 inserts per reel, 1.3–5.3 s each, 3–12 s in total; 1–2 drops.
- **Measured:** P 51.80–56.25 (music cut 52.75–56.0, hard re-entry at 56.3); A 60.64–63.20 ("Carl, fuck you", music silent 61.0–63.0); T 50.40–52.24; S 33.68–35.08 (with a sub boom); F 24.70–28.46, 39.83–45.13 (ducked ~10 dB). 5/8.

```json
{
  "words": [
    {"text": "Palantir", "start": 51.92, "end": 52.4},
    {"text": "is", "start": 52.4, "end": 52.55},
    {"text": "here", "start": 52.55, "end": 52.8},
    {"text": "to", "start": 52.8, "end": 52.9},
    {"text": "scare", "start": 52.9, "end": 53.3},
    {"text": "enemies", "start": 53.3, "end": 53.9},
    {"text": "and", "start": 53.9, "end": 54.6},
    {"text": "on", "start": 54.6, "end": 54.75},
    {"text": "occasion", "start": 54.75, "end": 55.2},
    {"text": "kill", "start": 55.2, "end": 55.42},
    {"text": "them.", "start": 55.42, "end": 55.65}
  ],
  "shots": [
    {
      "start": 51.92, "end": 56.25, "kind": "footage", "transition": "glitch",
      "media": {"src": "projects/demo/assets/ceo-quote.mp4", "trim": 1830.4, "volume": 1, "focus": [40, 40]},
      "camera": {"scale": [1.0, 1.03]},
      "logic": "RECEIPT: his own words"
    }
  ],
  "phrases": [
    {"from": 0, "to": 6, "layout": {"mode": "center", "y": 0.66}, "style": {"4": {"size": "M"}, "5": {"size": "M"}}},
    {"from": 7, "to": 10, "layout": {"mode": "stack", "align": "right", "x": 0.92, "y": 0.45}, "style": {"7": {"size": "XL"}, "8": {"size": "XL"}, "9": {"size": "XL"}, "10": {"size": "XL"}}}
  ],
  "music": {"src": "projects/demo/assets/music-bed.mp3", "db": -20, "drops": [{"from": 52.75, "to": 56.25}]},
  "sfx": [{"src": "projects/demo/assets/sfx-sub-boom.wav", "at": 56.25, "db": -2}]
}
```

### D4 Name → face roll call

- **Looks like:** each company or person named in the VO is cut, on its exact word, to that founder's face in an interview, 8–22 f per face, the name S at centre (or the caption row keeps building across the cuts). The list resolves on a product image or triptych for the verb ("doubled").
- **Use when:** lists of companies or people ("Airbnb, Stripe, DoorDash"), "some CEO", "everyone in tech", "the YC founders".
- **Budget:** 1–2 runs.
- **Measured:** S 42.32–45.36; P 66.04–69.33; A 80.32–83.88; N 54.88–55.80; T 67.00–69.12. 5/8.

```json
{
  "words": [
    {"text": "Airbnb,", "start": 42.32, "end": 43.2},
    {"text": "Stripe,", "start": 43.2, "end": 43.96},
    {"text": "DoorDash,", "start": 43.96, "end": 44.68}
  ],
  "shots": [
    {"start": 42.32, "end": 43.2, "kind": "footage", "media": {"src": "projects/demo/assets/founder-airbnb.mp4", "trim": 12.0}, "logic": "LITERAL: name lands on its founder"},
    {"start": 43.2, "end": 43.96, "kind": "footage", "media": {"src": "projects/demo/assets/founder-stripe.mp4", "trim": 40.0}, "logic": "LITERAL"},
    {"start": 43.96, "end": 44.68, "kind": "footage", "media": {"src": "projects/demo/assets/founder-doordash.mp4", "trim": 7.0}, "logic": "LITERAL"}
  ],
  "phrases": [
    {"from": 0, "to": 0, "layout": {"mode": "center", "y": 0.5}},
    {"from": 1, "to": 1, "layout": {"mode": "center", "y": 0.5}},
    {"from": 2, "to": 2, "layout": {"mode": "center", "y": 0.5}}
  ]
}
```

### D5 News proof

- **Looks like:** real broadcast footage with its bug, lower-third or ticker kept ("2008 MARKET MELTDOWN", "NEWS ALERT: MBIA Q2 RESULTS", the 60 Minutes clock), one punch-in. An anchor's quote can run uncaptioned with a riser out of it.
- **Use when:** dates, crashes, "on live television".
- **Measured:** A 36.94–41.76, 42.84–44.04; P 45.88–47.75; T 9.24–10.16 (90s VHS). 3/8.

```json
{
  "shots": [
    {"start": 38.68, "end": 41.76, "kind": "footage", "media": {"src": "projects/demo/assets/news-anchor.mp4", "trim": 22.0, "volume": 1}, "camera": {"steps": [{"at": 0, "scale": 1.0}, {"at": 2.36, "scale": 1.18, "y": -4}]}, "logic": "RECEIPT: the broadcast says it"}
  ],
  "sfx": [{"src": "projects/demo/assets/sfx-riser.wav", "at": 40.5, "db": -8}]
}
```

---

## E. Metaphor devices

### E1 Pop-culture stand-in

- **Looks like:** a film, TV or game shot, 13–50 f, chosen for its archetype or because it literally performs the words: Pac-Man caught by ghosts for "lost everything", Leo flipping a double bird for "you.", Chandler slumped in a recliner for "if you're sitting there", The Big Short's bathtub cameo for a finance aside. Strongest as a spine: the same title at the hook, the twist and the close.
- **Use when:** the subject has a famous fictional twin, or a line has a famous on-screen performance.
- **Budget:** 2–6 shots from 1–2 titles (Thylmann: 15 shots from 7 titles). Always flag for approval (highest legal risk).
- **Measured:** A 62.64–63.20, 71.16–72.86, 87.48–92.20 (bookend); T 5.68–9.12, 50.40–52.24, 64.80–66.08; V 27.13–28.37; P 44.0 (Godfather tile). 6/8.

```json
{
  "shots": [
    {"start": 71.16, "end": 72.86, "kind": "footage", "media": {"src": "projects/demo/assets/game-caught-by-ghosts.mp4", "trim": 41.0}, "logic": "POP-CULTURE: game over = lost everything"}
  ]
}
```

### E2 Montage burst

- **Looks like:** one asset per word or syllable at 2–6 f each. Two ways to build it: `burst` (items split evenly, ≥2 f each; best for strobes) or a run of short `footage` shots on each word onset (uneven, syllable-true; best for one-asset-per-word lists). The caption row keeps building across the cuts, or one tiny word per shot.
- **Use when:** lists, "every / everyone / the whole", money and scale ("16 billion visits a month"), descending through scale ("strip a problem all the way down").
- **Budget:** 1–3 per reel, 0.8–3.3 s, 4–20 cuts.
- **Measured:** A 23.28–25.36 (one bank per word, 9 cuts in 2.1 s), 48.16–50.08 (banknote strobe at 2–3 f); F 18.00–21.29 (19 cuts in 3.3 s, blue-grey duotone, one tiny word per shot); T 60.64–62.32 (2 f strobe between two pixelated plates under XL words); P 22.58–23.38 (4 icons for "the whole valley"). 5/8.

```json
{
  "words": [
    {"text": "every", "start": 23.28, "end": 23.5},
    {"text": "major", "start": 23.5, "end": 23.8},
    {"text": "bank", "start": 23.8, "end": 24.05},
    {"text": "in the", "start": 24.05, "end": 24.3},
    {"text": "country", "start": 24.3, "end": 24.8},
    {"text": "behind it,", "start": 24.8, "end": 25.36}
  ],
  "shots": [
    {
      "start": 23.28, "end": 25.36, "kind": "burst", "look": {"bw": true},
      "items": [
        {"src": "projects/demo/assets/bank-lobby-1.mp4"}, {"src": "projects/demo/assets/bank-sign-2.mp4"},
        {"src": "projects/demo/assets/bank-sign-3.mp4"}, {"src": "projects/demo/assets/bank-tower-4.mp4"},
        {"src": "projects/demo/assets/bank-sign-5.mp4"}, {"src": "projects/demo/assets/bank-lobby-6.mp4"},
        {"src": "projects/demo/assets/bank-sign-7.mp4"}, {"src": "projects/demo/assets/bank-sign-8.mp4"},
        {"src": "projects/demo/assets/bank-sign-9.mp4"}
      ],
      "logic": "LITERAL: every major bank, one per beat"
    }
  ],
  "phrases": [{"from": 0, "to": 5, "layout": {"mode": "row", "y": 0.5}}]
}
```

### E3 Pun object / prop

- **Looks like:** a prop that makes the words literal, 13–60 f, often with a sub boom or on the music's re-entry: a black chess rook rising in front of the shrunken interview for "side piece", then a white king in front of the product UI; a shattering pocket watch for "And then"; a $100 bill folded into a pyramid for "pyramid scheme"; a Jenga tower of "AAA" blocks; blackjack hands for "folds it all into one"; lit windows switching off for "doesn't let a single one in".
- **Use when:** idioms and verbs with a picture in them.
- **Budget:** 2–5 per reel.
- **Measured:** P 31.88–36.79; A 63.20–63.92, 67.00–67.68, 22.36–23.28; T 58.96–60.00; N 35.16–36.68. 4/8.
- 3D props come in as pre-rendered clips (with alpha once overlays exist, gap 4).

```json
{
  "shots": [
    {"start": 63.2, "end": 63.92, "kind": "footage", "media": {"src": "projects/demo/assets/pocket-watch-shatter.mp4"}, "logic": "METAPHOR: time jump, 'and then'"}
  ],
  "music": {"src": "projects/demo/assets/music-bed.mp3", "db": -20, "drops": [{"from": 61.0, "to": 63.2}]}
}
```

### E4 Abstract CG

- **Looks like:** stock CG for an abstract noun: HUD fly-overs and red hex tunnels (on the music's re-entry), particle fields, data tunnels, an iris vortex with tiny people falling in, a radial dot sphere, MRI scans. Shannon chains circuit diagram → board → data tunnel → code into one 6.4 s continuous move with a noise SFX bed that hard-stops on the XL keyword.
- **Use when:** abstract nouns ("information", "intelligence", "blame", "thinking").
- **Budget:** 2–6 shots; one long CG breather per reel is fine.
- `sfx` has no duration: trim the noise-bed file so it ends exactly on the keyword (3.65 s here, 12.0 → 15.65).
- **Measured:** C 11.96–18.33; P 56.25–58.50; F 85.25–87.30, 92.04–95.00; A 28.92–30.10. 4/8.

```json
{
  "words": [
    {"text": "how to", "start": 14.9, "end": 15.2},
    {"text": "turn", "start": 15.2, "end": 15.5},
    {"text": "information", "start": 15.5, "end": 16.2}
  ],
  "shots": [
    {"start": 11.96, "end": 18.33, "kind": "footage", "media": {"src": "projects/demo/assets/cg-circuit-to-data-tunnel.mp4"}, "camera": {"scale": [1.0, 1.12]}, "logic": "METAPHOR: information as a place you fly through"}
  ],
  "phrases": [{"from": 0, "to": 2, "layout": {"mode": "center", "y": 0.5}, "style": {"2": {"size": "XL"}}}],
  "sfx": [{"src": "projects/demo/assets/sfx-data-noise-bed-3s6.wav", "at": 12.0, "db": -14}]
}
```

### E5 Meme card (approx)

- **Looks like:** a small meme card (a kitten typing at a beige desktop) on black, with the smallest type in the reel (~35–40 px) flanking it in white with glow. The other meme moves (a head lid lifting off full of memes; devil horns and red eyes on a cut-out) need overlay layers (gaps 4, 24).
- **Use when:** a self-deprecating joke, the CTA's offer ("that's the part we fix for startups").
- **Measured:** N 66.72–68.56; P 15.50–17.38; A 3.00–4.25. 3/8.
- **(approx)** paper `grey` instead of black.

```json
{
  "shots": [
    {"start": 66.72, "end": 68.56, "kind": "paper", "tone": "grey", "items": [{"media": {"src": "projects/demo/assets/meme-kitten-typing.mp4"}, "x": 0.5, "y": 0.5, "w": 0.22, "frame": "none"}], "logic": "EMOTION: humour, we'll do the typing"}
  ],
  "phrases": [{"from": 0, "to": 6, "color": "charcoal", "layout": {"mode": "flank", "y": 0.5, "gap": 0.3, "split": 4}}]
}
```

### E6 B&W halftone escalation

- **Looks like:** hard cut to a desaturated, halftoned extreme close-up with an XL left-aligned stack for the punch clause. Tesla grades losers B&W and keeps the winner in colour.
- **Use when:** the clause that turns the knife ("they / didn't / like"), contrast pairs.
- **Measured:** P 16.50–17.38; V 14.00–17.87. 2/8.

```json
{
  "shots": [
    {"start": 16.5, "end": 17.38, "kind": "still", "media": {"src": "projects/demo/assets/subject-extreme-closeup.jpg", "focus": [50, 30]}, "look": {"bw": true, "halftone": true}, "camera": {"scale": [1.04, 1.1]}, "logic": "EMOTION: the escalation"}
  ],
  "phrases": [{"from": 0, "to": 2, "layout": {"mode": "stack", "align": "left", "x": 0.08, "y": 0.45}, "style": {"0": {"size": "XL"}, "1": {"size": "XL"}, "2": {"size": "XL"}}}]
}
```

### E7 Painting or AI still with a Ken Burns move

- **Looks like:** a public-domain painting grows from a small framed thumbnail on black to full frame (≈ 30 f), then a whip to a detail crop with a slow push. AI stills (an "HQ at dusk", a man scrolling in a minimal white room) get a slow push and shallow-DOF blur at the edges; use them only as metaphor or set dressing.
- **Use when:** a historic figure with no footage ("Socrates made a living asking why"), a scene that can't be filmed.
- **Measured:** F 52.00–58.17; C 0.00–0.92, 43.96–47.66; P 74.00–74.75. 3/8.

```json
{
  "shots": [
    {"start": 52.0, "end": 53.33, "kind": "still", "media": {"src": "projects/demo/assets/painting-death-of-socrates.jpg"}, "camera": {"scale": [0.25, 1.0]}, "logic": "LITERAL: the painting names him"},
    {"start": 53.33, "end": 54.6, "kind": "still", "transition": "whip", "media": {"src": "projects/demo/assets/painting-detail-finger.jpg", "focus": [60, 30]}, "camera": {"scale": [1.0, 1.06]}, "logic": "LITERAL: asking why"}
  ]
}
```

### E8 Pull-back reveal (approx)

- **Looks like:** a full-frame image pulls back to reveal its context: the room is a painting in an ornate gold frame on an off-white wall, watched by a cut-out man; the receipt is a sheet held by the person it was paid to; a crowd photo becomes a framed print.
- **Use when:** "who it was for", "quietly watching you do it".
- **Measured:** P 74.75–76.60, 14.40–15.50; N 43.80–46.00; F 87.30–90.25 (a camera move played in reverse). 3/8.
- **(approx)** cut to the framed version with a `zoom-blur` entry; the continuous pull-back is gap 1.

```json
{
  "shots": [
    {"start": 74.0, "end": 74.75, "kind": "still", "media": {"src": "projects/demo/assets/ai-man-scrolling-white-room.jpg"}, "camera": {"scale": [1.0, 1.04]}, "logic": "METAPHOR: you, scrolling"},
    {
      "start": 74.75, "end": 76.6, "kind": "paper", "tone": "white", "transition": "zoom-blur", "camera": {"scale": [1.12, 1.0]},
      "items": [
        {"media": {"src": "projects/demo/assets/ai-man-scrolling-white-room.jpg"}, "x": 0.5, "y": 0.45, "w": 0.42, "frame": "gold"},
        {"media": {"src": "projects/demo/assets/watcher-cutout.png"}, "x": 0.82, "y": 0.62, "w": 0.2, "frame": "sticker"}
      ],
      "logic": "METAPHOR: the thing quietly watching you"
    }
  ]
}
```

---

## F. Transitions

Hard cuts are 85–95 % of all cuts; the rest are accents (5–15 per reel). Values are entry treatments on the incoming shot.

| `transition` | Engine look | Use for | Measured |
|---|---|---|---|
| `cut` (default) | — | Everything else | all reels |
| `flash` | white frame fading over 2 f | Into a film icon, before an insert, white dips, light-wipes (approx) | P 4.40; T 21.56; C 32.4; A 30.10 |
| `invert` | 2 f colour negative | The reel's first frames; punctuation into a payoff | F 0.00, 3.42, 95.92; A 5.24, 8.80 |
| `glitch` | 1 inverted frame + 3 f slice displacement + RGB bars | Into a source quote, out of a logo, paper → footage | P 8.00, 51.92; F 24.70, 39.83 (scanline variant) |
| `grid-blocks` | white 3×3 cells for 1–3 f | Hook boot-up | P 0.00; A 0.00 |
| `zoom-blur` | radial scale 1.28 → 1 + blur over 5 f | Drone launches, fly-ins, push-throughs (approx) | P 27.33, 13.00 |
| `whip` | 35 % slide + 22 px blur over 5 f, with a whoosh | Between cards and canvases, "the throat" | F 8.04, 53.33, 66.00; T 54.48; N ~12 |
| `blur-in` | defocus → focus over 6 f | Soft cuts, rack focus and blur-flash (approx) | S 5.08…57.80; C 0.42 |
| `diagonal-wipe` | diagonal reveal over 6 f | Into a `diag3` split | P 58.50 |

```json
{
  "shots": [
    {"start": 25.33, "end": 27.33, "kind": "footage", "media": {"src": "projects/demo/assets/hud-thermal.mp4"}, "logic": "LITERAL: weapons"},
    {"start": 27.33, "end": 28.54, "kind": "footage", "transition": "zoom-blur", "media": {"src": "projects/demo/assets/drone-launch.mp4", "trim": 2.0}, "logic": "LITERAL: autonomous drones"}
  ],
  "sfx": [{"src": "projects/demo/assets/sfx-whoosh.wav", "at": 27.28, "db": -10}]
}
```

## G. Camera

- **Slow push (8/8):** every shot moves. With no `camera` the engine holds a static 102 % scale; give footage `scale: [1.0, 1.05]` (2–8 %) or a drift with `x`/`y`. Captions drift ~0.6 px/f on their own.
- **Step-zoom (6/8):** the same take cut into 3–4 tighter crops every 5–10 f on word onsets, ending on the emphasised word. `steps[].at` is seconds from the shot start; `x`/`y` (percent) keep the face in frame. Measured P 17.38–18.92 (17.38 / 17.58 / 17.96 / 18.33: dark wide, wide, medium, MCU on "apologizing").
- **Punch-in:** one step to 110–200 % on the key phrase. V 1.53 (110 %), V 25.43 (200 % on the "iPhone" wordmark), T 70.0.
- **Zoom-out staircase:** steps of decreasing scale every 5 f. N 43.80–44.60.

```json
{
  "shots": [
    {
      "start": 17.38, "end": 18.92, "kind": "footage",
      "media": {"src": "projects/demo/assets/subject-on-stage.mp4", "trim": 120.0},
      "camera": {"steps": [{"at": 0, "scale": 1.0}, {"at": 0.2, "scale": 1.25, "y": -3}, {"at": 0.58, "scale": 1.6, "y": -6}, {"at": 0.95, "scale": 2.0, "x": 2, "y": -9}]},
      "logic": "LITERAL: step in on the word he refused to say"
    }
  ]
}
```

## H. Finish and sound

### H1 House finish

- `finish` defaults already match the measured grade (§7 of the report): saturation 0.62 (¼–½ of a normal edit), lift 22 (blacks at 36–68 in 8-bit), highlights capped at ~238, grain 0.1, vignette 0.38. Raise `saturation` only for a brand-coloured piece.
- Per shot: `look.bw` for archival runs and losers in contrast pairs; `look.halftone` on cut-out plates and escalation beats; `look.grain` +0.1 on archival.

```json
{"finish": {"saturation": 0.62, "lift": 22, "grain": 0.1, "vignette": 0.38}}
```

### H2 Music bed with drop-and-slam

- **Looks like (sounds like):** one continuous bed at −18 to −24 dB under the VO, never silent by accident. 1–2 hard drops to silence (0.8–3.3 s) under the line that must land, slamming back on the next VO word. Driving beds for confrontational stories (P, A, T), ambient pads for explainers (F, S, N, C, V). A drop at 0–1 s gives Tesla's silent cold open.
- **Measured:** P 52.75–56.25; A 61.0–63.25; T 50.1–52.3; S 22.44–24.0, 33.7–35.1; N 26.35–27.95; V 34.1–34.9. 6/8.
- Partial ducks (−10 dB under long quotes), section swells and the end fade are gap 9.

```json
{"music": {"src": "projects/demo/assets/music-bed.mp3", "db": -20, "trim": 0, "drops": [{"from": 52.75, "to": 56.25}, {"from": 61.0, "to": 63.2}]}}
```

### H3 SFX

| SFX | Where | Level | Measured |
|---|---|---|---|
| Sub boom (40–100 Hz, ~1.2 s decay) | Turns ("But"), invert flashes, 3D fly-ins, music re-entries, white-page drops | −3 to 0 dB | P 17.3, 41.9, 45.3; F 3.42, 21.5, 24.4; S 22.0, 33.8; T 52.36 |
| Whoosh / swish / riser | Whips, card moves, graphic transitions, out of an insert | −12 to −8 dB | N ~15 (1.0 … 67.0); C 5.6, 44.1; A 40.5 |
| Noise bed / static burst | Under a CG fly-through, hard-stopping on the keyword; on "transmit" | −14 dB | C 12.0–15.65, 53.0–54.1 |
| Impact from the clip | Silent cold open | 0 dB (via `inserts`) | V 0.77 |
| Tonal sting | As the logo lands | −10 dB | S 72.3; N 70.4 |

Words appear silently: no typing, click or pop sounds on captions.

```json
{
  "sfx": [
    {"src": "projects/demo/assets/sfx-sub-boom.wav", "at": 17.3, "db": -2},
    {"src": "projects/demo/assets/sfx-whoosh.wav", "at": 27.28, "db": -10},
    {"src": "projects/demo/assets/sfx-tonal-sting.wav", "at": 76.9, "db": -10}
  ]
}
```

---

## I. End cards

### I1 Bars → logo

- **Looks like:** two bars (18 px) slash in as an X over 6 f, collapse by f 12, and the mark resolves over f 9–14 at 11 % of the width. `bg` follows the last shot: `white` (off-white #f2f2f0, black mark) after paper or light shots (P), `black` (white mark) after dark ones (A, N). Hold 1.3–2.3 s. Captions stop when the end card starts.
- **Use when:** every reel except a loop.
- **Budget:** one, 1.5–3.3 s; the VO should end 1.5–3 s before the last frame. The last story shot may hold 0.5–3 s past the VO (A holds the Wolf two-shot for 3 s).
- **Measured:** P 76.60–78.375 (~12 f build); A 92.20–94.96 (~15 f, white on black); N 69.60–71.32; V 47.47–48.97. 6/8 (bars in F and S assemble over footage or on a themed colour, gap 22; T uses a serif wordmark, which is just a different logo file).

```json
{
  "duration": 78.4,
  "shots": [
    {"start": 76.6, "end": 78.4, "kind": "end-card", "logo": "brand/metromedia-mark-black.png", "bg": "white", "logic": "BRIDGE: brand sign-off"}
  ]
}
```

### I2 Loop ending (no end card)

- **Looks like:** the last clause is written to run grammatically into the first line ("…and ultimately AI, which is why" → "Anthropic named Claude after this man…"). No end card, no fade: `duration` = the last word's end; the music stays at bed level so the restart is seamless. The last caption reads "Which is why" with a capital W.
- **Use when:** sponsored or calm pieces where a rewatch matters more than the logo. Risk: some viewers read it as truncated ("Too short").
- **Measured:** C 61.33–64.67. 1/8.

```json
{
  "duration": 64.67,
  "shots": [
    {"start": 63.1, "end": 64.67, "kind": "footage", "transition": "whip", "media": {"src": "projects/demo/assets/ai-launch-frame.mp4"}, "logic": "LITERAL: AI, then loop to the hook"}
  ]
}
```

### I3 Logo card mid-reel

- **Looks like:** the company's mark, white with glow, on black, settling from 112 % to 100 %; P frames it in a black box that then becomes the badge of a 2×2 split.
- **Use when:** the VO says the company's name as a payoff ("That became Palantir.").
- **Measured:** P 38.33–40.08, 51.17–51.92 (exit through a glitch). 1/8.

```json
{
  "shots": [
    {"start": 51.17, "end": 51.92, "kind": "logo", "logo": "projects/demo/assets/logo-palantir-white.png", "bg": "black", "transition": "zoom-blur", "logic": "LITERAL: the company is the payoff"}
  ]
}
```

---

## Engine gaps

Patterns from the beat sheets that the current schema or engine cannot express. **Priority:** P1 = appears in 3+ reels, or in the hook of one of the top-3 reels by views (V Tesla 1.3M, P Palantir 656k, F First principles 589k); P2 = 2 reels; P3 = one reel or a niche variant. "Today" is the best approximation until it's built.

| # | Gap | Seen in | Suggested implementation | Priority | Today |
|---|---|---|---|---|---|
| 1 | **Push-through / shrink-to-card / pull-back reveal** (camera flies into a card, photo or tile until it becomes the next shot, or the reverse) | P, F, S, N, T, C (6) | `frame?: {x, y, w, rot?, radius?}` on footage/still plus `transition: 'push-through' \| 'shrink'` animating between full frame and that rect over 8–12 f with directional blur; `reverse: true` for pull-backs | P1 | `zoom-blur` entry |
| 2 | **Inset card on black, PIP shrink, card staircase** | A, N, T, C, V (5) | `paper.tone: 'black' \| 'charcoal'`; `PaperItem.frame: 'card'` (radius 25, soft shadow); `PaperItem.w` as `[from, to]` or `steps` | P1 | grey paper; a run of paper shots |
| 3 | **UI recreation kit**, incl. scrolling name lists (rolodex, follow requests, Top Charts), IG profile/post, App Store page, Google results, Wikipedia paragraph, cursor clicks | P, F, A, N, T (5) | new `card` types `ig-profile`, `ig-post`, `list` (rows, active row per word time, caret, dimmed neighbours, inertial scroll), `app-store`, `search`, `wiki`; `cursor` click keyframes and `scroll`/`zoom` on `screenshot` | P1 | `screenshot` card + highlight rect |
| 4 | **Overlay layers on any shot** (memes, devil horns and red eyes, app icon + hand-drawn arrow, 3D props such as chess pieces, a spinning iPhone, a folder, stickers) | P, A, N, F (+T) (4) | `overlays?: {media, x, y, w, rot?, at?, until?, anim?: 'pop' \| 'rise' \| 'spring' \| 'drift'}[]` on ShotBase, alpha PNG/WebM, above the picture and below captions | P1 | paper items (paper background only) |
| 5 | **Virtual camera through a canvas / 3D card space** with world-pinned words (grid tour, floating labelled cards in a void, timeline ruler, curved carousel, notebook → folder → photo) | F, C, S, N (4) | `kind: 'space'`: items at `{x, y, z, rotY, label?}` on a large world + camera keyframes `{at, x, y, z, rotY}` with 4–6 f whips; `phrase.pin` to an item | P1 | `tilt-wall`, or cuts between paper shots |
| 6 | **Annotation strokes**: red marker ellipse on footage, hand-drawn arrow, highlighter bar behind a caption word | A, N, F, T (4) | `annotations?: {type: 'ellipse' \| 'arrow' \| 'underline' \| 'box', rect, at, color}[]` on ShotBase, drawn with stroke-dashoffset over 8–10 f; `WordStyle.mark: 'yellow' \| 'tan'` | P1 | card highlight (cards only) |
| 7 | **Text behind subject + giant word** | S, T, N (3) | `media.matte` (alpha clip of the person from rembg / RVM / SAM 2) + `phrase.behind: true`: render plate → phrase → matte for that shot; add size `XXL` (250–650 px, 40–75 % of width) | P1 | XL word beside the head |
| 8 | **Cross-dissolve / match dissolve** (cut-out fading off its plate into the film; painting → particles) | P hook (top-3), F, C (3) | `transition: 'dissolve'` with `overlap` frames, rendering the outgoing shot's tail under the incoming one; `cutout-swap.fadeOutAt` | P1 | `blur-in` or `flash` |
| 9 | **Music ducks, swells and fades** (−10 dB under long quotes, end-tail fade, short dips before breath cards) | F, A, T ducks; P, A, S, N, F, V tails (7) | `MusicCue.ducks?: {from, to, db}[]` with 3 f ramps, `fadeOut?: {from, to}`, `start?` offset | P1 | `drops` (hard silence only) |
| 10 | **Character-level number build** ("1" → "1." → "1.4") | A, S, N (3) | `WordStyle.build: 'chars'` (reveal characters across the word's span), or `Word.join` to drop the gap after a token | P1 | successive tokens |
| 11 | **Caption colours and fills**: black #111, cyan #45e6d6, teal, navy; chrome gradient caps; RGB-split fill; texture knock-out; outline caps; fill wipe | A, T, N (3) | extend `TextColor`; `WordStyle.fill: 'chrome' \| 'rgb-split' \| 'knockout' \| 'outline'` | P1 | white / charcoal / red / green / yellow |
| 12 | **Glitch variants**: datamosh/pixel-sort, scanline displacement, eye-slice, pixelate, smear swap | F, A, T, N (4) | `transition: 'datamosh' \| 'scanline' \| 'pixelate' \| 'smear'` | P1 | `glitch` |
| 13 | **Light leak / light-wipe** | P, F, S (3) | `transition: 'light-leak'` (warm radial gradient, screen blend, 4–6 f) and a 30° white-plane wipe | P1 | `flash` |
| 14 | **Era textures**: VHS bloom, CRT scanlines + RGB split + barrel, 1950s interlace | S, T, C (3) | `Look.texture: 'vhs' \| 'crt' \| 'interlace'` | P1 | `grain` + `halftone` |
| 15 | **Rack focus** | N, P, C (3) | `Look.blur` as `[from, to]`, plus an optional sharp `focusRect` | P1 | `blur-in` |
| 16 | **Caption flicker on underlying cuts** under a locked caption | F hook (top-3) | in Captions, when a shot boundary falls inside the visible phrase, 3 f of red/cyan drop-shadow + 2 px blur | P1 | clean caption |
| 17 | **Tracking and weight control** (wide-tracked condensed display; Nikita's −0.05 em Regular) | V hook (top-3), N | `WordStyle.tracking` (em) and `WordStyle.weight: 'regular' \| 'bold'` | P1 | fixed per font |
| 18 | **Colour switch mid-phrase / page flip** | N, T (2) | `Phrase.colorAt?: {at, color}[]`; `slate.flipAt` (white → charcoal) | P2 | duplicate tokens on a second slate |
| 19 | **Board strings, network curves, keyword chip** | A, T (2) | `paper.links?: [i, j][]` drawn pin to pin (or dotted curves); a `chip` word style (white on #8a8a8a) | P2 | pinned items without strings |
| 20 | **Screen insert** (photo inside a vintage Mac/CRT) | T, N (2) | `still.device: 'mac' \| 'crt' \| 'phone'`: frame PNG with a screen rect for the media | P2 | paper item |
| 21 | **Serif roman with RGB fringe**; bold serif italic | F, T (V) | `FontRole: 'serif-roman'`; `WordStyle.fringe: true` (±2–3 px orange/blue) | P2 | serif italic with glow |
| 22 | **End-card variants**: themed colour + parody tagline; bars assembling over footage then fading to black | S, F (2) | `end-card.color`, `tagline`, `over?: Media`; sting via `sfx` | P2 | white / black card |
| 23 | **Triptych; labelled split with a moving divider** where the winning side takes over | S, F (2) | `split.layout: '1x3'`; `split.divider?: [from, to]`; typed-on `labels?` | P2 | `1x2` + free-layout phrases |
| 24 | **Head-lid meme reveal** | P | two-layer still (head-top matte + rest), the lid translating up ~15 % of the frame over 8 f with a meme stack behind; built on #4 + #7 | P3 | meme card (E5) |
| 25 | **Face swap** into a film still | P | offline (e.g. FaceFusion) baked into the clip, flagged for approval; no engine change | P3 | — |
| 26 | **Progress-bar watermark** | S | `finish.progressBar: {logo}`: a 4 px white line along the bottom edge growing with playback and a 60 px badge with the mark at its head, hidden on the end card | P3 | — |
| 27 | **Timeline-ruler scrub** between year cards | S | a `space` preset (#5): ruler of alternating 140 / 70 px light-grey bars at 50 px pitch, year labels, rounded cards (r 25) | P3 | cut between paper shots |
| 28 | **Powers-of-ten duotone burst** | F | `Look.duotone: [shadow, highlight]`; syllable timing already works with per-word footage shots | P3 | `burst` + `bw` |
| 29 | **Kinetic glyph slate** (2 → × → operator row → noise → word) | C | `kind: 'glyphs'` with `{at, text}` steps, symmetric spread and a particle-dispersion exit | P3 | slate + phrases |
| 30 | **Typewriter, text scramble, glyph swap, inline video chip** | N | `WordStyle.anim: 'type' \| 'scramble'` (2 f per character, cursor); `WordStyle.media` for inline chips and emoji | P3 | plain words |
| 31 | **Counter inside footage or UI** | N | an overlay of type counter `{from, to, rect}` on #4 | P3 | `stat` card |
| 32 | **9:16 fan-edit card with view count** | S | `card` type `reel` `{media, views}` + CRT texture (#14) | P3 | paper item |
| 33 | **Censor pixelation** as texture | T | `Look.pixelate` (block ≈ 1/30 of the width) | P3 | heavy `look.blur` |
| 34 | **Neon outline on a subject inside a photo** | A | reuse the matte (#7): red 6 px stroke + 20 px glow, 5 f fade | P3 | `cutout-swap` with `glow` outline |
| 35 | **Logo slam** (250 % → 60 % with glitch rectangles) | C | `logo.anim: 'slam'` | P3 | `logo` + `glitch` |
| 36 | **Mosaic centre blanking; white-flash tile pop-ins** | P, A | `mosaic.blankAt`; `PaperItem.pop: 'flash'` (1 white frame, then the image) | P3 | second mosaic shot with a white centre |
| 37 | **Vertical preset**: stacked rounded cards, planet slates, sentence-accumulating subtitles | V | `split.layout: '2x1'`; `slate.bg: 'planet'`; caption `mode: 'subtitle'` | P3 | `1x2` split, black slate |

**Already supported (not gaps):** music drop-and-slam (`music.drops`), source-audio inserts, SFX, grid-flash boot-up, cut-out world swap, 2×2 and diagonal splits with a badge, tilt-wall fly-in, mosaic, step-zoom and punch-in, logo as word, captions held across cuts, B&W and halftone looks, the X-slash end card, loop endings, 4:3 and 9:16 frame sizes, per-syllable lip-sync cuts (one shot per syllable), escalating repeated words (one phrase per repeat).

---

## P1 gaps built (engine update 2026-10-21)

Status of the P1 rows above: **#1–#11 and #13–#17 are now supported**; #12 is partly supported (pixelate and scanline; datamosh/smear not yet); #5 has no `phrase.pin` (captions stay screen-space, so put world-pinned words in as `space` text items); #13's 30° white light-wipe and #15's `focusRect` are not built. All snippets below are valid against `src/types.ts` and were rendered in `public/projects/features/` (test reel `out/features.mp4`).

| Gap | Storyboard |
|---|---|
| Push-through into a card / tile | next shot: `"transition": "push-through", "rect": {"x": 0.5, "y": 0.5, "w": 0.75}, "overlap": 10` (rect = where the card sits in the outgoing shot; h defaults to w) |
| Shrink / pull-back / PIP | `"transition": "shrink", "rect": {"x": 0.8, "y": 0.24, "w": 0.3, "hold": true}`: the previous shot freezes and shrinks into the rect over this one; `hold` keeps it as a PIP |
| Dissolve | `"transition": "dissolve", "overlap": 8` (the shot starts 8 f early and fades over the previous tail); cut-out bridge: `"fadeOutAt": 3.2` on `cutout-swap` |
| Inset card, PIP, staircase | `{"kind": "inset", "bg": "black", "media": {...}, "steps": [{"at": 0, "x": 0.5, "y": 0.5, "w": 0.3}, {"at": 0.4, "x": 0.5, "y": 0.5, "w": 0.5}]}`; on paper: `PaperItem.frame: "card"`, `paper.tone: "black" \| "charcoal"` |
| UI kit | `card.type`: `ig-profile` (`followers: [220, 899]` counts up), `ig-post`, `list` (`scroll: [0, 3]`, `active: [{"row": 2, "at": 0.6}]`), `app-store` (`rank: [140, 1]`), `search` (query types in), `wiki`, `chart` (`values`, `labels`, `unit: "%"`), `code` (`lines`, `strikeAt`); `screenshot.pan: {"from": [0, 0, 1], "to": [10, 30, 1.4]}`; `shot.cursor: {"path": [{"at": 0, "x": 0.3, "y": 0.8}], "clicks": [1.7]}`; `card` `bg: "blue"` |
| Overlays | `"overlays": [{"media": {"src": "…/horns.png"}, "x": 0.5, "y": 0.2, "w": 0.2, "at": 0.4, "anim": "spring", "outline": "sticker"}]` (alpha WebM props: `"media": {"src": "…webm", "alpha": true}`) |
| Annotations | `"annotations": [{"type": "ellipse", "rect": [0.62, 0.05, 0.34, 0.36], "at": 1.6}]`; types `ellipse \| arrow \| underline \| box \| cross` |
| Highlighter behind a caption word | `"style": {"30": {"mark": "yellow"}}` |
| Text behind subject | shot `media.matte` (video: `tools/matte.py clip.mp4 clip_matte.webm --model birefnet-portrait` for people; still: `tools/cutout.py img.jpg img_cut.png --frame-size`) + phrase `"behind": true` + `"size": "XXL"` |
| Number build | `"style": {"12": {"build": "chars"}}` |
| Colours / fills | colours `black cyan teal navy blue`; `fill: "chrome" \| "rgb-split" \| "outline" \| "knockout"` (+ `fillImage`); `upper: true` |
| Tracking / weight | `"tracking": -0.05, "weight": "regular"` |
| Caption flicker on cuts | phrase `"flicker": true` |
| Music ducks / swells / fades | `"music": {"db": -18, "fadeIn": 0.5, "ducks": [{"from": 51.8, "to": 55.6, "db": -10}], "drops": [...], "fadeOut": {"from": 76, "to": 78}, "start": 0}` (measured: a −12 dB duck renders as exactly −12.0 dB) |
| Virtual camera space | `{"kind": "space", "bg": "black", "items": [{"media": {...}, "x": 0, "y": 0, "w": 700, "label": "The PC era"}, {"text": "SOFTWARE", "x": 400, "y": 520, "w": 150}], "keys": [{"at": 0, "x": 0, "y": 0, "zoom": 1.1}, {"at": 1.15, "x": 900, "y": -100}]}`: keys closer than ~0.3 s get whip blur |
| Transitions | `light-leak`, `pixelate`, `scanline` |
| Looks | `look.blur: [14, 0]` (rack focus), `look.texture: "vhs" \| "crt" \| "interlace"`, `look.pixelate: 18` |
