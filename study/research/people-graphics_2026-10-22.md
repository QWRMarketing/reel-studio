# People from photos: how faceless channels animate a person (playbook + engine map)

22 Oct 2026. Read-only research: our 8 Metromedia beat sheets (`study/beats/`), `references/patterns.md`, the engine
schema (`engine/src/types.ts`, incl. the new `style: 'xr'` pack), ~45 editor tutorials and breakdowns (descriptions,
chapters and auto-transcripts pulled as text with `yt-dlp --skip-download`; no video downloaded), blog posts, licence
files and YouTube's disclosure policy.

**The problem this solves.** In a founder or history story we usually have no interview footage of the person. We have
press photos, Wikimedia portraits, screenshots and stock. The best faceless channels make those few stills carry
20–60 % of the screen time without the viewer noticing. They do it with about 60 repeatable devices in 12 families.

**Confidence tags** used below:
- ✔ = verified: seen in our own beat sheets, or recipe and timestamp stated in a tutorial or transcript.
- ~ = inferred: from chapter titles or a tutorial's demo; check it on first look.
- ? = plausible, not verified.

**Popularity.** "Tutorial demand" is the view count of the top tutorials teaching a look. It is a proxy for how widely a
look is copied, not a measurement of the channels.

---

## 0. TL;DR

1. **The three workhorses** are:
   - the cut-out (person separated from the photo);
   - 2.5D parallax (cut-out + clean plate + camera push);
   - the paper/collage canvas.

   Every channel surveyed uses at least two of them. We have the cut-out and paper, but not parallax. Parallax is the
   biggest single gap.
2. **The second tier is cheap identity and focus devices:** name plates, dossier/ID cards, freeze-frame intros, the
   spotlight on one face in a group photo, eye-aligned flipbooks and duotone. Most need one new tool, a face-landmark
   pass (MediaPipe, Apache-2.0), plus small schema additions.
3. **Matte-driven treatments** take one matte from `tools/cutout.py` and turn it into 8 devices: neon outline inside the
   photo, selective colour, a silhouette mystery shot, text behind the subject, pop-out portraits and silhouette
   transitions. We already make that matte, but only `phrase.behind` uses it.
4. **Animated faces** (talking photos, AI image-to-video, face swaps) are rare in the best channels. They are stylised
   when used (Johnny Harris's Columbus) and carry disclosure and defamation risk. Keep them P2/P3.
5. **Proposed reference set:** 16 videos, 18 windows, **492 s**, plus 8 windows of Metromedia reels already on disk. See §6.

---

## 1. What we already have

**Metromedia person devices we measured** (codes as in patterns.md):

| Device | What it is | Reels |
|---|---|---|
| A2 cut-out world swap | Thin outline; plates halftoned and pushed 1.08 → 1.00; swap every 1.0–1.3 s; 3 f grid boot | P, A |
| A7 / T08 name reveal | Paper + small photo w ≈ 0.32, then a sticker cut-out with a 4 px border over a defocused copy | P, A, C, T |
| C8 cut-out on colour block | Floating tilted cards; white↔red strobe in 3 f, then #ee1c25 | A, T |
| D4 / T06 name → face roll call | 8–22 f per face | 6/8 |
| B11 locked caption over a face carousel | | 4/8 |
| B14 text behind subject | 40–75 % of frame width; the head occludes a letter | S, T, N |
| C1 paper canvas | Polaroid / pin / sticker; items pop 0.86 → 1 with ±3–6° tilt | 7/8 |
| C9 investigation board | | A, T |
| E6 B&W halftone escalation | | P, V |
| E7 painting with Ken Burns | | F, C, P |
| E8 pull-back into a gold frame with a cut-out watcher | | P |

**Measured but not built:**
- head-lid meme reveal (gap 24);
- face swap into a film still (gap 25);
- red neon outline on a subject inside the photo (gap 34: 6 px stroke + 20 px glow, 5 f fade);
- eye-slice glitch (6 f of displaced cyan eye rectangles);
- devil horns and red eyes;
- **reticle lock** (N 0.00–1.84): a frosted square flies across a 2-f photo burst, lands on one face in a two-person
  photo, becomes a white crop frame, the rest blurs, and the photo is green duotone (#A8D5A0) with a diagonal band;
- photo in a vintage Mac CRT (T 19.92, gap 20);
- duotone burst (F, gap 28).

**The user's QWR/XR look** (pack `xr`, canvas #0056b6, Akira caps, `entrance: 'cut'`):
- photos inset on the blue;
- 4-up grids;
- knock-out giant words;
- one colour-emphasis word (#f8fb06 / #3cfe06 / #e40002 / #0a7df7);
- a cut-out + 3D-tilted chart card.

Every technique below names its XR variant where it differs.

**Engine features that already serve people:**
- `cutout-swap` (outline thin / sticker / glow), `color-block`, `paper` with frames none / thin / polaroid / gold /
  pin / sticker / card, `mosaic`, `split`, `tilt-wall`, `inset`, `space`;
- `overlays` with outline and shadow;
- `annotations` (ellipse / arrow / underline / box / cross);
- `look` (bw / halftone / grain / blur [from, to] / textures / pixelate);
- `phrase.behind` + `media.matte`; XXL size; `fill: knockout`;
- `card` UI kit (tweet, wiki, ig-profile, list, diagram with image nodes, versus);
- `camera.steps`.

**Tools:** `cutout.py` (BiRefNet via rembg, `--frame-size` keeps the 1920×1080 canvas) and `matte.py` (video mattes,
~4 s/frame lite).

---

## 2. Channel survey: who does what with a still of a person

| Channel (format) | Signature person-from-photo devices | Evidence |
|---|---|---|
| **MagnatesMedia** (long-form business doc) | 2.5D photo scenes in AE 3D (person cut-out vs. background, camera position + point-of-interest pull-back, DOF focus pulls). Envato smoke/fire/snow/film-noise overlays kept 2D in screen/difference/overlay. Paper-tear strips (Illustrator, linear burn). A flag MP4 masked behind the person. B&W cut-outs rocking ±3° in mirrored rows. Glowing auto-traced logo outlines. 100+ layers per AE comp, each segment rendered to MP4 and laid out in Premiere | ✔ Matty Love breakdowns [xhKdizj81BU](https://www.youtube.com/watch?v=xhKdizj81BU) (J.P. Morgan clip; the source video is now unavailable) and [IlliASEc1tU](https://www.youtube.com/watch?v=IlliASEc1tU) (leaked Carnegie timeline). Neeko [j7KwXhfd4Lg](https://www.youtube.com/watch?v=j7KwXhfd4Lg) → source [Coca-Cola @0:57](https://www.youtube.com/watch?v=ELu8y6eK-0g&t=57s). Tutorial demand: Motion Street "Edit like Magnates" 474k, PrakharEditz 188k, Neeko 160k, Subrata 145k |
| **Business Casual** (long-form, custom 2D) | Photo parallax with the photo cut into 4–5 layers (vs MagnatesMedia's 2); illustrated 2D scenes | ✔ the comparison in [IlliASEc1tU](https://www.youtube.com/watch?v=IlliASEc1tU). Per Matty Love, Business Casual copyright-claimed MagnatesMedia over a parallax of a freely available photo, a reminder that the *animation* is what people consider ownable |
| **SunnyV2** (internet-culture doc) | Cut-out faces as 3D layers on a dark-red solid, dropping in with steep easing, joined by curved glowing connector lines, with a camera null panning across ("8 YouTubers" open). Circular avatar cut-outs whose head breaks the circle, then a zoom into a name reveal ("Elon" bigger than "Musk"). B&W cut-out with a fire (Saber) edge. Topic-themed textures and transitions (Angry Birds backdrop for the Angry Birds video) | ✔ Neeko [3c7Z99sLi_s](https://www.youtube.com/watch?v=3c7Z99sLi_s) → [source @0:05](https://www.youtube.com/watch?v=k2iTmdU0fyM&t=5s); Neeko saber [RYBG4AXwFLQ](https://www.youtube.com/watch?v=RYBG4AXwFLQ) → [xviKJbnSols](https://www.youtube.com/watch?v=xviKJbnSols); Adrian Fogarty [xja6HwNHl1M](https://www.youtube.com/watch?v=xja6HwNHl1M); Neeko recreation notes [Bhd61Czy2Wc](https://www.youtube.com/watch?v=Bhd61Czy2Wc) |
| **Patrick Cc:** (pop-culture doc) | Groups of 3 cut-outs as 3D layers with the hero closer in Z; a parent null swivels on Y while scaling; ~16 emoji overlays popping; an ellipse track-matte reveal of a bokeh background; a gradient solid wipe with motion blur | ✔ Matty Love [CgsseS3f0KA](https://www.youtube.com/watch?v=CgsseS3f0KA) → [85H41sjLWOE @0:00](https://www.youtube.com/watch?v=85H41sjLWOE) |
| **Moon** (dark tech doc) | B&W photos with huge soft drop shadows (distance 340, softness 670, 90 %) on a pink-orange gradient with a 150 px grid. Glitch-in via block-noise displacement. Transform-layer "camera" zooms with steep-peak speed graphs. 5 % grey wash | ✔ recipe from Matt Davies [xCZoABT5kH0](https://www.youtube.com/watch?v=xCZoABT5kH0) (source video not named) |
| **Johnny Harris** (explainer, ex-Vox) | Rough-edged collages in 3 close planes with gentle camera. Animated at 12 fps. Photo slide-up + blur-to-sharp + projector click. **Talking painting** (Columbus's mouth driven by VO amplitude). Physical photos and documents on a desk. Textures everywhere | ✔ Boone Loves Video [YCk-F5Ok2VQ](https://www.youtube.com/watch?v=YCk-F5Ok2VQ) → [vLpSeMlfZ60 @6:05](https://www.youtube.com/watch?v=vLpSeMlfZ60&t=365s); Denys Zhylin [DwTEZukgMmk](https://www.youtube.com/watch?v=DwTEZukgMmk); Motion Array [nZrPVUzYHKE](https://www.youtube.com/watch?v=nZrPVUzYHKE) (535k); RNDR newsletter (physical props, MLK video). Tutorial demand: byl CapCut 882k |
| **Vox** (explainer) | Photo slides in a rough-edged frame with a serif caption under them ("New York, 1963"), red marker circles drawn on, posterize-time 14 fps, grain, fast-box-blur focus breathing, polaroid frames with red thread, light 3D-camera parallax on people cut from a photo (content-aware fill plate) | ✔ Nuclear Media [4E_eUUOQMfQ](https://www.youtube.com/watch?v=4E_eUUOQMfQ); Mapal [F7A503llNBA](https://www.youtube.com/watch?v=F7A503llNBA) (378k); AEffecto [Ii3MVHwECys](https://www.youtube.com/watch?v=Ii3MVHwECys); Motion Street 835k |
| **LEMMiNO** (mystery doc) | Documents and photos with a grainy glow border (roughened edge, glow 0.2, displacement posterized to 3–6 fps); chromatic "chromawarp"; very sharp assets. For a person with **no photo at all**, the composite sketches themselves, compared side by side with suspects | ✔ Mapal [UXs8FUu4Ako](https://www.youtube.com/watch?v=UXs8FUu4Ako); transcript of [D.B. Cooper](https://www.youtube.com/watch?v=CbUjuwhQPKs) (sketches 5:56, suspect comparison 22:29) |
| **James Jani** (long-form fraud doc, 11M-view SBF film) | Cinematic person intros from press photos; team roll calls | ~ chapters of [w3EYKuFGJ5c](https://www.youtube.com/watch?v=w3EYKuFGJ5c) ("Who was Sam Bankman-Fried?" 8:05, "The young FTX team" 28:25); breakdowns [d2NHDGNulcQ](https://www.youtube.com/watch?v=d2NHDGNulcQ), [bwz-jLZz2w8](https://www.youtube.com/watch?v=bwz-jLZz2w8) are about story, not graphics |
| **Internet Anarchist** (internet doc) | Screenshot / photo cards sliding in with −6° rotation on a grid + wood background, CC Vignette closing (amount 0 → 632, inverted ellipse, feather 54), logos with Y-rotation fake 3D, chromatic aberration, page-turn exits | ✔ Mathew Graphic [W6AT_TAQjX0](https://www.youtube.com/watch?v=W6AT_TAQjX0) |
| **ColdFusion, Biographics, How Money Works, Company Man, Modern MBA** | Mostly Ken Burns on photos and stock. ColdFusion leans on cinematic B-roll; Company Man uses stock photos and simple logo animation; Modern MBA uses slide-style animation; How Money Works uses motion graphics over narration. Not person-device leaders | ~ format listicles ([OutlierKit](https://outlierkit.com/resources/faceless-business-documentary-channels/), [Autonolab](https://blog.autonolab.com/niches/2025-11-29-faceless-youtube-documentary/)) |
| **Kurzgesagt-style** | People are drawn, not photographed. Relevant only as "photo → flat illustrated avatar" (P3) | — |
| **Coffeezilla** | Presenter-led; heavy screenshots. Not verified for photo devices; excluded | ? |
| **Indian: Shivanshu Agrawal** (Hindi, MagnatesMedia-style 3D photo scenes) | 3D camera through layered stills (tutorials tag him with MagnatesMedia) | ~ TechSetCut [HHV9Hm7KMEE](https://www.youtube.com/watch?v=HHV9Hm7KMEE); Subrata Creates tags (#shivanshuagrawal, #nitishrajputedit) |
| **Indian: Live Hindi** (faceless, 6.8M-view Dhirubhai Ambani film); Dhruv Rathee / Nitish Rajput / Think School (presenter + heavy graphics) | Stills-driven biographies; Rathee-style decoded in a 694k-view breakdown [KvH3Hd0qR6c](https://www.youtube.com/watch?v=KvH3Hd0qR6c); Think School in EZEdit [OTVbY0Rwxc4](https://www.youtube.com/watch?v=OTVbY0Rwxc4) | ? visuals not verified |
| **Metromedia** (reels + new YouTube long-form) | See §1. Long-form [gLaAgDbP-PQ](https://www.youtube.com/watch?v=gLaAgDbP-PQ) "it all starts with one person… Carl Pei" at ~1:05. Their reel style is now taught in India (Edit With Madhav [FVW5lYSdDMc](https://www.youtube.com/watch?v=FVW5lYSdDMc), KuldeepMP4 live edits) | ✔ our beats; ~ long-form |
| **Short-form generally** | Freeze-frame character intro (Snatch style), text behind person, big-head / bobblehead, out-of-frame pop | Tutorial demand: text behind person 836k + 401k; freeze intro 490k + 456k; head bop 157k |

**What the survey says.**
- The leaders cut, layer and move photos. They rarely make faces talk.
- The two exceptions are Johnny Harris (stylised, comic) and the AI-video tutorials (Hailuo, Higgsfield, "3 AI tools to
  edit like Magnates").
- The handcrafted look (rough edges, 12–14 fps, textures) is a deliberate trust signal (Denys Zhylin): "imperfections
  help the viewer trust the story".

---

## 3. Taxonomy

| Code | Family | What it communicates (when to reach for it) | Techniques | How common | Our coverage |
|---|---|---|---|---|---|
| **CO** | Cut-out & composite | "This person, as an icon, in this world"; agency, celebrity, judgement | CO1–CO8 | Very high (every channel; Metromedia 4/8) | Partial: swap, sticker, colour block, overlays |
| **MR** | Masked reveals & matte transitions | Discovery, "behind the face", chapter turns | MR1–MR7 | High (MagnatesMedia, Vox, SunnyV2 tutorials) | grid-blocks / glitch / light-leak only |
| **PX** | 2.5D depth & camera | Stepping *into* an archival moment; gravitas; "this really happened" | PX1–PX5 | High (MagnatesMedia, Business Casual, Vox, Hindi clones) | **None** (`space` moves flat cards) |
| **CB** | Collage, paper & boards | Evidence, investigation, handmade honesty | CB1–CB7 | High (Johnny Harris, Vox, Metromedia 7/8) | Good (paper), missing rough / torn / stepped-fps / strings |
| **FR** | Frame & device inserts | Era, medium, "it was on every screen" | FR1–FR6 | Medium | gold frame, card; no CRT / phone / billboard |
| **TR** | Treatments | Mood and verdict (B&W = past or loser, red = danger), brand colour | TR1–TR10 | Very high | bw / halftone / grain / textures; no duotone, selective colour, outline-in-photo |
| **ID** | Identity cards & labels | Who, role, dates, status | ID1–ID7 | High | Name reveal + UI kit; no nameplate / dossier / freeze |
| **RC** | Roll calls, grids & lineage | Many people, networks, "the mafia", elimination | RC1–RC8 | High (Metromedia 6/8) | Good (roll call, mosaic, split, tilt-wall, diagram) |
| **FF** | Face focus | Scrutiny, emotion, "this one" | FF1–FF7 | Medium–high | camera steps only; nothing face-aware |
| **PU** | Puppet & animated photo | Life, humour, the dead speaking | PU1–PU6 | Low–medium (Johnny Harris, Napoleon painting, AI-video trend) | None |
| **TX** | Text–photo interplay | The verdict on the person; the name as a graphic | TX1–TX7 | High in short-form | Good (behind, knock-out, XXL) |
| **SC** | Stock + photo compositing | Scale, metaphor, place | SC1–SC7 | Medium | Partial (overlays, cutout-swap) |

**Build-path legend.**
- **HAVE** = expressible today.
- **EXT** = small schema/engine extension (≤ 1 day).
- **NEW** = new component or shot kind.
- **MODEL** = needs a model pass offline: faces (MediaPipe), depth (Depth Anything V2 Small), SAM 2, inpaint (LaMa) or AI video.

**Difficulty:** 1 = trivial, 2 = needs a matte or careful timing, 3 = model or heavy compositing.

**Priority.**
- **P1** = high impact and cheap, or seen in 3+ sources incl. the hook of a top reel.
- **P2** = clear value, medium cost.
- **P3** = niche, risky or expensive.

---

## 4. Techniques and recipes

Recipes quote tutorial numbers in AE units where given. At 1080p, AE Gaussian blur ≈ px. Premiere blur values are
roughly 3× our px. Our craft caps apply on top: zoom ≤ 1.15× per shot, photos ≤ 1:1 source px, archive ≤ 2.5×
(lemo-opuscar ceilings), receipts held ≥ 1.5 s.

### CO — Cut-out & composite

**CO1 · Cut-out world swap**
- **When to use:** "…in [place]", "he's basically [icon]".
- **Recipe:** A2. Subject frozen with a thin outline; plates halftoned, pushed 1.08 → 1.00, swapped on place words every
  1.0–1.3 s, each through a 3 f grid boot; the last plate is the film's set, then a dissolve into the film.
- **Seen in:** ✔ P, A.
- **Difficulty:** 1. **Build:** HAVE (`cutout-swap`).

**CO2 · Sticker name reveal**
- **When to use:** "His name's…", "Meet…".
- **Recipe:** A7. A 4 px white sticker border (7 px dilated *outside* the mask hides BiRefNet edge errors), over a
  defocused copy of the same photo; the name M stacked beside the face for 22 f.
- **XR variant:** the cut-out over #0056b6 with the name in Akira caps.
- **Seen in:** ✔ P, A, C, T.
- **Difficulty:** 1. **Build:** HAVE; EXT `cutout.py --border 7` (P1).

**CO3 · Cut-out on a colour block + floating cards**
- **When to use:** fear or alarm words; a brand-colour slam.
- **Recipe:** C8. Cut-out on a flat field with 12 % halftone; tilted cards drift in; white↔red strobe for 3 f, then hold
  #ee1c25; the cards turn red by multiply.
- **Seen in:** ✔ A, T.
- **Difficulty:** 1. **Build:** HAVE (strobe approximated by `flash`).

**CO4 · Pop-out / out-of-bounds portrait**
- **When to use:** the person "steps out" of their own photo: an intro, "breaks out", "rises above".
- **Recipe** (Motion Nations "Image Pop"; the 104–110 %, 1.2 → 1.0 and 6–8 px values are our estimates):
  - Photo in a frame (rect, or a circle with a 6–8 px border).
  - A copy of its cut-out on top, anchored at the bottom and scaled "a little bigger" (104–110 %), clipped by a matte
    that ends at the frame's bottom edge, so only the head and shoulders cross the top edge.
  - Both slide up from below the frame in ~20 f with a fast start (expo-out) while scaling from "quite big" to rest
    (≈ 1.2 → 1.0).
  - The name sits *between* the photo and the cut-out (see TX2).
  - SunnyV2 variant: three circle avatars slide in (F9 + velocity graph), then a push into one plus a slow creep, then a
    swipe-up into the full-frame cut-out.
- **Seen in:** ✔ SunnyV2 (Adrian Fogarty); Motion Nations [5i8ly1RcGPM](https://www.youtube.com/watch?v=5i8ly1RcGPM); VFX Studio Koliba "3D pop out" 35k; many Photoshop "out of bounds" tutorials.
- **Difficulty:** 2. **Build:** EXT `PaperItem.popout: {cutout: string}` and `inset.popout`. Needs the cut-out at the
  photo's own size: `cutout.py --keep-size` (P1).

**CO5 · Cut-out troupe in 3D**
- **When to use:** a crew, a duo or trio, "the three men who…".
- **Recipe** (Patrick Cc, SunnyV2; the numbers are our starting values, the tutorial gives none):
  - 2–5 cut-outs as 3D layers with feathered edges (1–2 px) and drop shadows; the hero closer in Z (start 150–300 px).
  - A parent null swivels on Y (try ±8–15°) while scaling (try 100 → 108 % over 2–3 s).
  - Entries come from below with opacity 0 → 100, staggered (try 6–10 f).
  - Particle / star / emoji overlays in screen mode.
  - Exit: split the layers and drop them out staggered.
- **Seen in:** ✔ Patrick Cc, SunnyV2, MagnatesMedia.
- **Difficulty:** 2. **Build:** EXT `space`: SpaceItem `outline`, `shadow` and a group `rotY` (P2).

**CO6 · Rocking cut-out rows**
- **When to use:** "the people who…", crowds of named figures, ironic mood.
- **Recipe** (MagnatesMedia Coca-Cola):
  - B&W cut-outs rotating ±3° in alternating directions with a 1 s period.
  - A mirrored row at the top (rotated 180°); side figures blurred 3–8 px.
  - Rows slide in on nulls over ~1 s with ease-out; a glowing outlined logo in the middle (auto-trace → stroke 2 px +
    glow, `wiggle(1,8)`).
- **Seen in:** ✔ [ELu8y6eK-0g @0:57](https://www.youtube.com/watch?v=ELu8y6eK-0g&t=57s).
- **Difficulty:** 2. **Build:** EXT paper item `anim: 'rock'` (P3).

**CO7 · Scale trick (giant or miniature)**
- **When to use:** power ("he towers over the industry"), smallness ("one kid vs Apple").
- **Recipe:**
  - Giant: the cut-out at 1.3–2× frame height over a skyline or HQ, low horizon.
  - Miniature: a tiny cut-out standing on a phone, money stack or chessboard, with shallow DOF on the plate.
  - Both: contact shadow (blurred ellipse at 30–40 % under the feet); grade-match (desaturate 10–20 %, match blacks);
    4–8 px light wrap.
- **Seen in:** ✔ Metromedia watcher cut-out (P 74.75); ? common in thumbnails.
- **Difficulty:** 2. **Build:** HAVE `overlays` on footage; EXT `overlay.shadow: 'contact'` and `overlay.match: true` (P2).

**CO8 · Big head / bobblehead / head on another body**
- **When to use:** comedy; ego ("his head got big").
- **Recipe:**
  - Picsart big-head trend: head erased to the jaw and scaled until it is *obviously wrong*, on 2–3 garment cut-outs
    with gaps; two images held ~0.5 s each, looped.
  - In video: head crop = face box × 1.6 at 1.6–2.2× scale, bobbing ±4° on the beat.
- **Seen in:** ✔ [Picsart](https://picsart.com/blog/big-head-edit-trend/); Premiere Gal 91k; head-bop CapCut 157k.
- **Difficulty:** 2. **Build:** MODEL `faces.py` + overlay `anim: 'bob'` (P3: tone risk on serious stories).

### MR — Masked reveals & matte transitions

**MR1 · Grid-flash boot-up**
- **When to use:** a hook photo boots in.
- **Recipe:** white cells flash in random cells of a 3×3 grid over 3 f.
- **Seen in:** ✔ P, A.
- **Difficulty:** 1. **Build:** HAVE.

**MR2 · Ink reveal of a portrait**
- **When to use:** history or "a legend begins"; a chapter start.
- **Recipe:**
  - An ink-bleed luma clip (white ink spreading on black, 15–25 f) used as the portrait's track matte.
  - Often a B&W portrait on paper, with a thin glow on the advancing edge.
  - The same matte reversed works as the exit (the "burn" or "ink" transition).
- **Seen in:** ✔ AEffecto MagnatesMedia tutorial ch. "Revealing portraits by ink!" ([uoK-ZNmOVjM](https://www.youtube.com/watch?v=uoK-ZNmOVjM) 32:32, "Burn transition" 34:33); Vane Motion "Ink Reveal" ([5NUhMHzZUAY](https://www.youtube.com/watch?v=5NUhMHzZUAY) 24:13); AEffecto Vox "Red skull ink reveal".
- **Difficulty:** 2. **Build:** NEW `transition: 'matte'` + `matteSrc` (luma video). A procedural ink matte (SVG
  `feTurbulence` + growing threshold) needs no stock (P2).

**MR3 · Silhouette zoom-through**
- **When to use:** "inside his head", "behind the man was…", a scene change.
- **Recipe:** the subject's alpha becomes a window. The next shot plays inside the silhouette, then the camera scales
  ×1 → ×6–8 into it over 10–14 f with ease-in-out. The reverse goes out of a silhouette.
- **Seen in:** ✔ mask-transition tutorials (CAF Edits 69k, Rack "3D Mask Reveal" 70k); ? doc use.
- **Difficulty:** 2. **Build:** NEW `transition: 'silhouette'` (uses the outgoing shot's `media.matte`) (P2).

**MR4 · Paper tear / rip a person out of a group photo**
- **When to use:** "pushed out", "expelled", "split up"; a chapter turn.
- **Recipe:**
  - Tear strip: an Illustrator torn edge set to linear burn (MagnatesMedia), or a procedural ripped edge.
  - Tear-out: the group photo splits along a rough path around one person; their piece rotates 6–12° and drops 30 % of
    the frame in 12 f with a shadow; the rest stays.
- **Seen in:** ✔ MagnatesMedia leaked timeline; AEffecto Vox "Torn paper effect"; The Video Shop "Procedural ripped paper" 57k.
- **Difficulty:** 2–3. **Build:** NEW `transition: 'tear'` + paper item `tearOut: {path | matte}` (P2).

**MR5 · Glitch-in by displacement**
- **When to use:** tech or dark topics; "data harvesting".
- **Recipe** (Moon):
  - A block turbulent-noise solid (scale 3000 × 175, evolution keyed) as a displacement map.
  - Max horizontal/vertical displacement keyed high → 0 over ~0.5 s; opacity 0 → 100 in 3–4 f.
  - Applied to photo + label together (pre-composed).
- **Seen in:** ✔ Matt Davies Moon tutorial.
- **Difficulty:** 1. **Build:** HAVE `glitch` (approx); EXT `transition: 'displace'` (P3).

**MR6 · Iris / spotlight close onto a face**
- **When to use:** "and one man…"; isolating a person.
- **Recipe:** CC Vignette amount keyed 0 → ~600, limited by an inverted feathered ellipse (feather ~54); F9 ease; the
  camera null drifts toward the face. Ends dark around a lit face.
- **Seen in:** ✔ Mathew Graphic (Internet Anarchist).
- **Difficulty:** 1. **Build:** EXT `look.spot: {x, y, r: [from, to], dim}` (P1; shared with FF2).

**MR7 · Film burn / light-leak over a portrait**
- **When to use:** era, memory.
- **Recipe:** a burn clip in screen mode, or a light leak timed to cover the cut.
- **Seen in:** ✔ Motion Array film burns; AEffecto.
- **Difficulty:** 1. **Build:** HAVE `light-leak` (P3 for more burn plates).

### PX — 2.5D depth & camera

**PX1 · Two- or three-plane parallax from one photo**
- **When to use:** any archival photo of a person in a place. **The default way to "make a still move"** in long-form
  faceless docs.
- **Recipe:**
  - Separate: the subject (select subject or BiRefNet), optionally a mid plane (a second person, a desk).
  - Fill the hole in the background (content-aware fill / clone).
  - Place the planes in 3D, ≥ 3 planes for real depth (Pavel Supanenka); 2 is MagnatesMedia's usual, 4–5 for Business
    Casual.
  - Camera push or pull over 3–4 s. **The foreground must scale more than the background, never the reverse.**
  - Background blur 0 → (30 in Premiere ≈ 6–8 px at 1080); ease in/out; motion blur at 180° shutter.
  - Micro handheld drift every 0.25 s; dust / smoke / fire / snow overlays stay 2D on top in screen mode.
- **Our numbers** (≤ 1.15 cap): foreground 1.00 → 1.12, mid 1.00 → 1.07, background 1.00 → 1.04 over 3 s, with
  `cubicInOut`. Lateral parallax: foreground x +2.5 %, background x +0.8 %.
- **XR variant:** planes over the blue canvas, the photo as an inset card with the subject popping out (CO4).
- **Seen in:** ✔ MagnatesMedia (Matty Love), Business Casual (4–5 layers), Vox (Mapal ch. 7:47), Pavel [Myv6kIyaoYc](https://www.youtube.com/watch?v=Myv6kIyaoYc) 162k, Dope Motions historic-photo slideshow 388k, Hindi clones.
- **Difficulty:** 3. **Build:** MODEL + NEW. `tools/parallax.py photo.jpg outdir --planes 2|3`: BiRefNet subject (exists),
  optional SAM 2 for the mid plane, **LaMa inpaint (Apache-2.0)** or OpenCV Telea for the clean plate; writes
  `bg.png`, `mid.png`, `fg.png` and `meta.json`. Then `kind: 'parallax'`, layers `[{src, depth 0..1, blur?}]`, a move
  preset (`push`, `pull`, `drift-l`, `drift-r`, `orbit`) and 2D `overlays` (**P1**).

**PX2 · Camera pull-back with rack focus through layered stills**
- **When to use:** a scene-setter that reveals the person among context ("In 1871, John saw…").
- **Recipe** (MagnatesMedia J.P. Morgan):
  - Camera position + point-of-interest keyed between 2 keys, with the speed curve "leaning left" (fast start, slow
    settle).
  - DOF on: focus distance and aperture keyed so incoming photos go blurred → sharp as they enter.
  - Text rises and scales slightly with its own blur; holds made by duplicating keyframes.
  - Overlays: snow (screen), film noise (difference), clock (overlay), gears.
  - The text appears through a horizontally moving blurred track matte.
- **Seen in:** ✔ Matty Love [xhKdizj81BU](https://www.youtube.com/watch?v=xhKdizj81BU).
- **Difficulty:** 2. **Build:** EXT `space`: depth-of-field (blur ∝ |z − focusZ|, `focusZ` keyed in `keys`) and
  expo-out key easing (P2).

**PX3 · Depth-map "3D photo"**
- **When to use:** photos where cut-outs fail (crowds, rooms, streets, group shots), or for quick life on many stills.
- **Recipe:**
  - A monocular depth map displaces UVs as a virtual camera dollies, orbits or zooms.
  - Keep the parallax amplitude ≤ 2–3 % of width, or the edges smear.
  - Optional edge-aware inpaint behind the foreground; combine with a slow push.
- **Seen in:** ✔ DepthFlow / "3D Ken Burns" tools, the Final Cut "INSANE 3D plugin" tutorial (51k); AI "3 tools to edit
  like Magnates" (Gemini / Flow layers).
- **Difficulty:** 2 (once built). **Build:**
  - MODEL: `tools/depth.py` → Depth Anything V2 **Small** (Apache-2.0; Base/Large/Giant are CC BY-NC-4.0, so not
    usable) writes a 16-bit PNG.
  - NEW: `look.depth3d: {map, move: 'dolly'|'orbit'|'zoom', amount: 0.02}`, rendered with a WebGL shader in
    `@remotion/three` or a raw canvas.
  - **Do not adopt DepthFlow (AGPL-3.0) or sniklaus/3d-ken-burns (CC BY-NC-SA)** (P1, after PX1).

**PX4 · Floating photo cards in a 3D void or room**
- **When to use:** a person's life as scattered memories; "in his world".
- **Recipe:** Moon's gradient + grid room; Motion Nations' 3D history slideshow (reflections, blur); Metromedia C's
  floating cards.
- **Seen in:** ✔.
- **Difficulty:** 1. **Build:** HAVE `space` (reflections P3).

**PX5 · Extend a portrait or painting to 16:9 before animating**
- **When to use:** 4:5 or portrait-orientation archive photos and paintings.
- **Recipe:** AI upscale + outpaint the sides (Mohit G.'s Napoleon project), then parallax.
- **Seen in:** ✔ [dp-oGZggeCQ](https://www.youtube.com/watch?v=dp-oGZggeCQ).
- **Difficulty:** 3. **Build:** MODEL outpaint (licence check per model); fallback HAVE: inset card on a blurred copy (P3).

### CB — Collage, paper & boards

**CB1 · Paper-canvas photo pop**
- **When to use:** who-beats, photo piles, quiet morals.
- **Recipe:** C1. Off-white page; items pop 0.86 → 1 in 6 f with ±3–6° tilt and a soft shadow.
- **Seen in:** ✔ 7/8.
- **Difficulty:** 1. **Build:** HAVE.

**CB2 · Handmade rough collage**
- **When to use:** explaining an idea about a person when no footage exists (Johnny Harris: "when you don't have
  footage to show, use collage").
- **Recipe:**
  - 3 planes (background, middle, foreground) **very close together**; the camera barely moves.
  - Roughen-edges on photo frames and masks; grid background at low opacity; drop shadows; grain.
  - Motion stepped at **12 fps (Johnny Harris) or 14 fps (Vox)**.
  - Fast-box-blur "breathing" 0 → 4 → 6 → 0.
  - Moves carry meaning: closer = more important, right = forward in time, stacking = accumulation. They start on the
    keyword.
- **Seen in:** ✔ Denys Zhylin, Nuclear Media, Mapal, Motion Street (835k), Mapal collage (498k), ilkin (437k).
- **Difficulty:** 2. **Build:** EXT `look.fps: 12|14` (stepped motion; render frame = floor to the step) and
  `PaperItem.frame: 'rough'|'torn'` (SVG turbulence mask) (**P1**).

**CB3 · Photo slide-up + blur-to-sharp + projector click**
- **When to use:** every archival photo entrance.
- **Recipe** (Johnny Harris via Motion Array):
  - The final frame keyed 7–8 f in; first frame "a little" lower (we suggest 6–10 %), slightly over-scaled so no edge
    shows.
  - Ease-in with a long tail (drag the graph handle out).
  - Gaussian blur 30 → 0 (Premiere) over the same 8 f, ≈ 10 → 0 px.
  - An old camera / projector click SFX.
  - Vox variant: slide in from the right with an F9 glide.
- **Seen in:** ✔ [nZrPVUzYHKE](https://www.youtube.com/watch?v=nZrPVUzYHKE) (535k), Nuclear Media.
- **Difficulty:** 1. **Build:** EXT `still.enter: 'slide-blur'` / `PaperItem.enter`, plus a projector-click take in
  `make_sfx.py` (**P1**).

**CB4 · Investigation board**
- **When to use:** "his entire career", a network of people.
- **Recipe:** C9. Pinned photos, a dossier folder, a paperclip, coloured pins with strings; red thread lines drawn
  pin-to-pin (AEffecto Vox ch. "Investigation red thread lines").
- **Seen in:** ✔ A, T, Vox.
- **Difficulty:** 2. **Build:** EXT `paper.links` (gap 19) (P2).

**CB5 · Polaroid stack / develop**
- **When to use:** "one man", memories.
- **Recipe:** cards drop 1.08–1.1 → 1.0 with ±4° tilt and a shadow, swapping every 0.3–0.6 s (T 3.04, 18.68).
  Develop = white → image over 12 f.
- **Seen in:** ✔ T; AEffecto Vox polaroid frames.
- **Difficulty:** 1. **Build:** HAVE; EXT `frame: 'polaroid', develop: true` (P3).

**CB6 · Physical desk**
- **When to use:** the proof is in your hands.
- **Recipe:** real prints and documents on wood, top-down, hard shadows, slight perspective tilt; the camera glides
  over them. Fake it with a desk texture and a 4–6° X tilt.
- **Seen in:** ✔ Johnny Harris (RNDR); Internet Anarchist's wood background.
- **Difficulty:** 1–2. **Build:** EXT `paper.tone: 'desk'` + `tilt` (P2).

**CB7 · Match-cut flipbook on a name in documents**
- **When to use:** "everyone was writing about him".
- **Recipe:**
  - ≥ 12 pages or headlines with the same phrase (the name) aligned dead centre.
  - Clips ~8 f at first, accelerating; a click per cut; nest everything and move it as one.
- **Seen in:** ✔ Motion Array (Johnny Harris).
- **Difficulty:** 2. **Build:** HAVE `burst` with pre-aligned crops; EXT auto-centre the phrase by OCR (`docmark.py`
  bbox) (P3).

### FR — Frame & device inserts

**FR1 · Photo inside a vintage CRT or Mac**
- **When to use:** programmer, era, "back then".
- **Recipe:** T 19.92. The photo on a Mac CRT with the name L stacked on the screen; white flash + push-in.
- **Seen in:** ✔ T, N.
- **Difficulty:** 1. **Build:** EXT `still.device: 'mac'|'crt'|'phone'|'tv'` (gap 20) (P2).

**FR2 · Old-TV scanline screen**
- **When to use:** news coverage of a person; archival broadcast feel.
- **Recipe** (Bhavya Shah):
  - Venetian blinds at 90°, width 14, feather 4 (completion 5).
  - Small slow circular wave-warp; blur 7; VR digital-glitch colour distortion 15; noise 20; CC vignette on the headline.
  - Optics compensation FOV 55 for curvature; posterize 15 fps; edge blur through an inverted feathered mask.
- **Seen in:** ✔ [GQcgeJukDLE](https://www.youtube.com/watch?v=GQcgeJukDLE).
- **Difficulty:** 1. **Build:** HAVE `texture: 'crt'`; EXT curvature + blinds (P3).

**FR3 · Phone / tweet / IG / news-broadcast frame**
- **When to use:** the person as seen online or on TV.
- **Recipe:** the photo as an avatar or post; a TV-news lower third.
- **Seen in:** ✔.
- **Difficulty:** 1. **Build:** HAVE UI kit; EXT `card: 'tv-news'` (generic channel bug) (P3).

**FR4 · Gold-frame painting on a wall + pull-back**
- **When to use:** "who it was for", legacy.
- **Recipe:** E8. Pull back to reveal the image as a framed painting watched by a cut-out man.
- **Seen in:** ✔ P.
- **Difficulty:** 1. **Build:** HAVE (`gold` + `shrink`).

**FR5 · Corner-pin onto a billboard or screen in stock footage**
- **When to use:** "his face was everywhere", Times Square, a TV in a bar.
- **Recipe:**
  - 4-corner pin on a tracked surface (planar or perspective tracker); screen glow / bloom.
  - 0.5–1 px blur and grain matched to the plate; a reflection pass at 10–20 % screen.
- **Seen in:** ✔ Lines To Designs screen replacement (482k + 183k).
- **Difficulty:** 3. **Build:** NEW `overlay.quad: [[x, y] × 4]` (static) or `quadTrack: json`, plus `tools/track.py`
  (OpenCV ORB + homography per frame) (P2).

**FR6 · Magazine cover / newspaper front page with the person**
- **When to use:** "he made the cover", "the papers called him…".
- **Recipe:** the photo fills the cover; headline + cover lines; slight tilt on paper with a shadow; marker highlight on
  one line.
- **Seen in:** ✔ Vox newspapers / typewriter scene; Flat Pack FX newspaper (167k).
- **Difficulty:** 2. **Build:** NEW `card: 'cover'`. **Use a generic masthead**: never a real outlet's logo or trade
  dress (impersonation) (P2).

### TR — Treatments

**TR1 · B&W / halftone escalation**
- **When to use:** the knife-twist clause; losers in B&W.
- **Recipe:** E6.
- **Seen in:** ✔ P, V.
- **Difficulty:** 1. **Build:** HAVE.

**TR2 · Duotone**
- **When to use:** a brand look; a chapter colour; "lock" on a person.
- **Recipe:**
  - Luminance mapped shadows → colour A, highlights → colour B, plus 8–12 % grain.
  - Metromedia N: green #A8D5A0 with a diagonal dark band; F: blue-grey power-of-ten burst.
  - **XR variant:** #0056b6 → #ffffff (QWR blue photos match the canvas, so photos never "slam" against the blue).
- **Seen in:** ✔ N, F; Motion Array retro-duotone presets.
- **Difficulty:** 1. **Build:** EXT `look.duotone: [shadow, highlight]` (`feComponentTransfer`) (**P1**).

**TR3 · Selective colour / subject-only grade**
- **When to use:** the hero vs the world; "everyone else was…".
- **Recipe:** the subject in colour with the world B&W or dimmed 40 %; or the reverse (a B&W subject on a red block).
- **Seen in:** ✔ V grades losers B&W; ? common.
- **Difficulty:** 2. **Build:** EXT `look.subject` and `look.world` (each a Look) composited through `media.matte` (**P1**).

**TR4 · Neon / glow outline on the person inside the photo**
- **When to use:** "this is the investor…", accusation, attention.
- **Recipe:** Ackman 1.38: a red 6 px stroke + 20 px glow pulsing round the person *inside* the full photo, 5 f fade.
- **XR variant:** a #f8fb06 stroke.
- **Seen in:** ✔ A; Smertimba "Object outline" 174k ×2.
- **Difficulty:** 2. **Build:** EXT: render the matte layer with `outlineFilter('glow')` over the plate (gap 34) (**P1**).

**TR5 · Fire / saber edge**
- **When to use:** scandal, rage, "burned".
- **Recipe:**
  - Auto-trace the alpha → mask → Saber "Inferno" with core = layer mask and a transparent composite.
  - B&W subject; fire / spark overlays; a black solid hides edge artefacts.
- **Seen in:** ✔ SunnyV2 (Jackie Chan), MagnatesMedia shield.
- **Difficulty:** 2. **Build:** NEW: SVG `feTurbulence` + `feDisplacementMap` on a glow of the alpha edge, animated seed (P2).

**TR6 · Rotoscope scribble / contour draw-on**
- **When to use:** hand-made emphasis; "him."; doodled crowns, horns or halos.
- **Recipe:**
  - The person's contour drawn on with trim-path 0 → 100 % in 10–14 f; stroke 4–8 px with glow.
  - Scribble style: 2–3 jittered passes (±3 px) re-drawn at 12 fps.
- **Seen in:** ✔ Premiere Gal glowing lines (598k), KRAZY "glowing rotoscope" (115k), Bryan Delimata glow outline (88k).
- **Difficulty:** 2. **Build:** NEW `tools/contour.py` (OpenCV `findContours` on the alpha → simplify → SVG path) +
  `annotations: {type: 'contour', path, style: 'neon'|'scribble'}` (**P1**).

**TR7 · Chromatic split / chromawarp portrait**
- **When to use:** unease, digital, mystery.
- **Recipe:** ±2–3 px RGB offset (LEMMiNO chromawarp; Thylmann's red/green flash).
- **Seen in:** ✔ T; Mapal (LEMMiNO).
- **Difficulty:** 1. **Build:** EXT `look.rgbSplit: px` (P2).

**TR8 · Screen-print poster (3–4 tones)**
- **When to use:** icon or propaganda framing.
- **Recipe:** posterize to 3–4 levels, then a duotone or tritone (the "Hope" poster look).
- **Seen in:** ? 
- **Difficulty:** 1. **Build:** EXT `look.posterize: n` (P3).

**TR9 · Censor pixelation / blur as texture**
- **When to use:** sensitive imagery, anonymity.
- **Recipe:** block ≈ 1/30 of the width (T); blur σ 20–40 px.
- **Seen in:** ✔ T.
- **Difficulty:** 1. **Build:** HAVE `look.pixelate`; EXT rect-limited (P2).

**TR10 · Grainy glow border on photo cards**
- **When to use:** LEMMiNO-grade polish on documents and photos.
- **Recipe:** roughen edges + deep glow 0.2 + turbulent displacement posterized to 3–6 fps + duplicated box blur.
- **Seen in:** ✔ Mapal.
- **Difficulty:** 2. **Build:** EXT `PaperItem.frame: 'glow-border'` (P3).

### ID — Identity cards & labels

**ID1 · Name reveal**
- **When to use:** see CO2 / T08.
- **Recipe:** paper → sticker cut-out, or a B&W portrait with "Meet" S + XL name stack.
- **Seen in:** ✔ 4/8.
- **Difficulty:** 1. **Build:** HAVE.

**ID2 · Nameplate / lower third with role and dates**
- **When to use:** every new person after the hero; historical figures ("Anthony Drexel, 1826–1893").
- **Recipe:**
  - Name L; role S below; years or life dates in tabular figures; an optional circle avatar.
  - Slides 6 f in from the photo's side and holds ≥ 1.5 s.
  - Vox puts the caption *under* the photo inside the frame in small dark grey.
  - XR variant: Akira caps on a white or black bar. Metromedia variant: Helvetica bold on charcoal.
- **Seen in:** ✔ Envato "avatar lower thirds"; Vox (Nuclear Media).
- **Difficulty:** 1. **Build:** NEW `card: 'nameplate'` or `PaperItem.caption` (pack-styled) (**P1**).

**ID3 · Dossier / case file / ID card / mugshot**
- **When to use:** surveillance, crime and investor stories; "who is he really?".
- **Recipe** (our proposed values; no tutorial gives numbers):
  - The photo paper-clipped to a manila card; typed fields (NAME, BORN, ROLE, NET WORTH, STATUS) with a typewriter
    reveal at 2 f/char.
  - A rubber-stamp slam ("FIRED", "CLASSIFIED", "BILLIONAIRE"): scale 1.6 → 1.0 in 4 f, rotate −8°, red #d8141c in
    multiply, 1-frame shake + thud SFX.
  - A mugshot variant uses a height chart behind the cut-out.
- **Seen in:** ✔ Denys Zhylin masterclass ("tags and ID card"), Evidence Boards packs; ? doc use.
- **Difficulty:** 2. **Build:** NEW `card: 'dossier'` with `fields`, `stamp: {text, at, color}` (**P1**; fits the
  Palantir / Anduril-type stories).

**ID4 · Freeze-frame character intro**
- **When to use:** footage exists but the person is one of many; short-form intros.
- **Recipe** (Snatch style):
  - The footage freezes on a frame with a 1-frame white flash.
  - The world desaturates and dims (we suggest 50–60 %); the subject (matte) stays in colour with a thin outline.
  - The name slams XL with the role S; holds 0.8–1.5 s, then resumes with a whoosh.
- **Seen in:** ✔ Enam Alamin (490k), The TecNIL (456k), Media Magnet, duekneel (126k); lemo-opuscar "freeze-and-question"
  (punch 1.0 → 1.12, saturation 45 %, corner brackets).
- **Difficulty:** 2. **Build:** EXT `footage.freeze: {at, hold, world: 'bw'|'dim'|'duotone'}` using the existing
  `matte.py` for the one frame (**P1**).

**ID5 · Facial-recognition / surveillance HUD**
- **When to use:** surveillance, data, "they knew who he was".
- **Recipe:** face-box corner brackets snap in; a 478-point landmark mesh appears dot by dot (2 f per row); a scanning
  line; readouts ("MATCH 98.7 %", ID #) typed on.
- **Seen in:** ✔ Videolancer face-scan presets; "Advanced face scanning (no plugins)".
- **Difficulty:** 2. **Build:** MODEL `faces.py` → `annotations: {type: 'face-scan', face: 0}` (P2).

**ID6 · Profile / social cards**
- **When to use:** online persona.
- **Recipe:** ig-profile, tweet, wiki, list rolodex.
- **Seen in:** ✔.
- **Difficulty:** 1. **Build:** HAVE.

**ID7 · Status slab or stamp on any photo**
- **When to use:** fate words ("arrested", "ousted").
- **Recipe:** the ID3 stamp over any shot.
- **Seen in:** ? 
- **Difficulty:** 1. **Build:** EXT via the ID3 stamp as an overlay type (**P1** with ID3).

### RC — Roll calls, grids & lineage

**RC1 · Name → face roll call**
- **When to use:** lists of people or companies.
- **Recipe:** D4. 8–22 f per face, cut on the name onset.
- **Seen in:** ✔ 6/8.
- **Difficulty:** 1. **Build:** HAVE.

**RC2 · Avatar pop-around**
- **When to use:** "every CEO is afraid of him".
- **Recipe:** Ackman 1.70: ~8 portrait tiles pop around the subject at 50 ms intervals, each preceded by a 1-frame white
  rectangle.
- **Seen in:** ✔ A.
- **Difficulty:** 1. **Build:** HAVE paper items; EXT `pop: 'flash'` (gap 36) (P2).

**RC3 · 3D cut-out board with connector lines**
- **When to use:** "8 people who…", a cast.
- **Recipe** (SunnyV2):
  - Cut-out faces on a dark-red solid; all 3D; camera parented to a null.
  - Each image drops in over 45 f (steep curve) with opacity 0 → 100 over 30 f, rotated slightly.
  - Curved 10 px round-cap connector lines, trim-path 0 → 100 % in 45 f, coloured to match each picture + glow, with
    transform `wiggle(1,6)`.
  - Stagger 30 f on the top row, 15 f on the bottom row; the camera null pans L → R over 2 s, then to the bottom row
    (5 s total).
- **Seen in:** ✔ Neeko [3c7Z99sLi_s](https://www.youtube.com/watch?v=3c7Z99sLi_s).
- **Difficulty:** 2. **Build:** EXT `space`: `links: [i, j][]` (trim-path draw) + item `outline` (P2).

**RC4 · Face-aligned flipbook**
- **When to use:** "the same man, 20 years", aging, many press photos of one person; a rhythm device.
- **Recipe:**
  - Every photo similarity-warped so the eye centres land on fixed points (x 0.44 / 0.56, y 0.42).
  - 2–4 f per photo, accelerating; one push 1.00 → 1.04 across the run; optional year chip.
  - Optional B&W → colour as the years pass.
- **Seen in:** ? widely used in reels; no tutorial found with numbers.
- **Difficulty:** 2. **Build:** MODEL `faces.py` + NEW `kind: 'flipbook'` (or `burst` + `align: 'eyes'`) (**P1**).

**RC5 · Elimination grid**
- **When to use:** "one by one they left"; co-founders gone.
- **Recipe:** a grid of faces; on each name the tile desaturates, a red X draws in 6 f with a 1-frame flash; survivors
  stay in colour.
- **Seen in:** ? 
- **Difficulty:** 1. **Build:** HAVE `split`/`mosaic` + `annotations` cross; EXT per-tile `look` (P2).

**RC6 · Lineage / network / org chart**
- **When to use:** "the PayPal mafia", a family tree, a cap table.
- **Recipe:** circular face crops; lines draw between them; T's creator network uses dotted curves.
- **Seen in:** ✔ T 72.7.
- **Difficulty:** 1. **Build:** HAVE `diagram` with image nodes; EXT face-centred circle crops via `faces.py` (P2).

**RC7 · Growing mosaic**
- **When to use:** "hundreds of kids".
- **Recipe:** cards multiply outward from a cluster (N 42.2).
- **Seen in:** ✔ N.
- **Difficulty:** 1. **Build:** HAVE (approx) (P3).

**RC8 · 4-up grid**
- **When to use:** QWR house look; pairs and crews.
- **Recipe:** 2 × 2 photos on #0056b6 with gutters.
- **Seen in:** ✔ XR.
- **Difficulty:** 1. **Build:** HAVE `split 2x2` (blue gutters EXT).

### FF — Face focus

**FF1 · Face-centred punch-in / step-zoom**
- **When to use:** the emotional word; a reaction.
- **Recipe:** a step-zoom onto the face; cap 1.15×.
- **Seen in:** ✔ 0–2 per reel.
- **Difficulty:** 1. **Build:** HAVE `camera.steps`; EXT `target: 'face'|'eyes'` from `faces.json` and auto
  `media.focus` (**P1**).

**FF2 · Spotlight one person in a group photo / reticle lock**
- **When to use:** "and one of them was…".
- **Recipe:**
  - Others dimmed to 35–45 % and blurred 4–6 px (proposed values); the subject sharp with a thin outline.
  - Metromedia N: a frosted square reticle flies and rotates over a 2-f burst, lands, and becomes a white crop frame;
    rack focus over 2 f; duotone.
- **Seen in:** ✔ N 0.0–1.84, 58.72–60.32.
- **Difficulty:** 2. **Build:** EXT `look.spot: {rect | face: n, dim, blur}`; the per-person rect comes from `faces.py`
  boxes or SAM 2 (**P1**).

**FF3 · Magnify circle (freeze, circle, magnify)**
- **When to use:** a detail in a photo (a badge, a face in the crowd).
- **Recipe:** a 2.5 px red circle drawn clockwise in 0.5 s (ease-out cubic); a leader line and label at 60 %; a ×2 loupe
  cropped from the same pixels.
- **Seen in:** ✔ lemo-opuscar.
- **Difficulty:** 2. **Build:** NEW overlay `loupe: {at, rect, zoom}` (P2).

**FF4 · Eye close-up and eye tricks**
- **When to use:** "he saw it coming", menace, anonymity.
- **Recipe:** the eye-slice glitch (6 f of displaced cyan eye strips, A 3.25); a black eye bar; glowing red eyes
  (radial glow on the eye points, A).
- **Seen in:** ✔ A.
- **Difficulty:** 2. **Build:** MODEL `faces.py` eye rects → overlays / annotations (P2).

**FF5 · Silhouette mystery → reveal**
- **When to use:** "one man you've never heard of", a hidden founder.
- **Recipe:** the subject matte filled #111 (or the pack's ink) over the real plate, a "?" XL beside it for 0.5–1 s; then
  the photo dissolves out of the silhouette over 6–8 f (a white rim at the crossover).
- **Seen in:** ? classic trope; no tutorial with numbers.
- **Difficulty:** 1. **Build:** EXT `look.silhouette: {color, until}` using `media.matte` (**P1**).

**FF6 · Pixelate / blur → reveal**
- **When to use:** an identity reveal.
- **Recipe:** pixel block 40 → 1 or blur 30 → 0 px over 10–15 f, limited to the face.
- **Seen in:** ✔ T (censor).
- **Difficulty:** 1. **Build:** HAVE whole frame; EXT rect + animated block size (P2).

**FF7 · Sketch ↔ photo comparison**
- **When to use:** suspects, "does he look like…", then and now.
- **Recipe:** two faces side by side, eye-aligned, with a wipe divider or an alternating 6 f flicker.
- **Seen in:** ✔ LEMMiNO D.B. Cooper 22:29.
- **Difficulty:** 1. **Build:** HAVE `split 1x2`; EXT eye alignment (`faces.py`) (P2).

### PU — Puppet & animated photo

**PU1 · Talking photo (audio-driven mouth)**
- **When to use:** a historical figure "speaking" a paraphrase; comic asides.
- **Recipe** (Johnny Harris's Columbus, Boone Loves Video):
  - Cut out the portrait.
  - Duplicate it; mask the mouth and chin (feather 5); on the base layer invert the same mask, slightly shrunk, so a
    dark mouth gap shows.
  - Parent the mouth layer to the head.
  - Audio → keyframes on the VO; Y position = slider × gain (amplitude 0–30 stretched to ~100 at 4K ≈ 3–4 % of face
    height).
  - Motion blur on.
- **Seen in:** ✔ [vLpSeMlfZ60 @6:05](https://www.youtube.com/watch?v=vLpSeMlfZ60&t=365s); Crescent Tech (197k), Roadrunner, SmashMashTV.
- **Difficulty:** 2. **Build:** NEW `overlay.puppet: {mouth: rect from faces.json, gain}` driven by Remotion
  `getAudioData` / `visualizeAudio` of the VO (P2). **Keep it obviously stylised.**

**PU2 · Breathing / blink / head turn**
- **When to use:** a portrait held for > 3 s.
- **Recipe:** AE puppet pins (Will Carmack 166k); DUIK rig of eyes, head and hands (Mohit G. Napoleon); or LivePortrait
  retargeting.
- **Seen in:** ✔ [dp-oGZggeCQ](https://www.youtube.com/watch?v=dp-oGZggeCQ).
- **Difficulty:** 3. **Build:** NEW mesh warp in WebGL (P3). LivePortrait code is MIT, **but its InsightFace models are
  non-commercial**, so swap the detector to MediaPipe as ComfyUI-LivePortraitKJ does before any commercial use (P3).

**PU3 · Head-lid meme reveal**
- **When to use:** "what's in his head".
- **Recipe:** P 15.5. The skull top lifts ~140 px (≈ 13 % of the height) in 8 f with ease-out, with a meme stack inside
  the head mask.
- **Seen in:** ✔ P.
- **Difficulty:** 2. **Build:** EXT: two-layer still (gap 24); `faces.py` gives the forehead line (P3).

**PU4 · Face swap into a film still**
- **When to use:** "the godfather of…".
- **Recipe:** offline, baked into the clip.
- **Seen in:** ✔ P 44.0.
- **Difficulty:** 3. **Build:** MODEL FaceFusion (custom licence) offline (P3). **Disclosure + legal review**; avoid for
  claims.

**PU5 · AI image-to-video portrait**
- **When to use:** set dressing; a reconstructed historical scene, labelled.
- **Recipe:** 3–5 s of subtle motion (blink, head turn, smoke, wind) from one still; keep it short and cut inside it.
- **Seen in:** ✔ AI-doc tutorials (Hailuo "Make Magnates Media documentaries", Higgsfield layer separation).
- **Difficulty:** 3. **Build:** MODEL offline: Wan 2.2 I2V (Apache-2.0) or commercial APIs (P3). **Realistic motion of a
  real person needs YouTube's "altered or synthetic" disclosure.**

**PU6 · Lip cut-out montage**
- **When to use:** song inserts.
- **Recipe:** T 75.0. Lip clip changes per syllable.
- **Seen in:** ✔ T.
- **Difficulty:** 1. **Build:** HAVE.

### TX — Text–photo interplay

**TX1 · Text behind subject**
- **When to use:** a one-word verdict or name.
- **Recipe:** B14. XXL at 40–75 % of the width; the head occludes part of a letter; opacity over 6 f.
- **Seen in:** ✔ S, T, N; CapCut tutorials 836k + 401k.
- **Difficulty:** 1. **Build:** HAVE (`behind` + matte).

**TX2 · Name sandwich**
- **When to use:** intro of a key person.
- **Recipe:** photo → giant name → the pop-out cut-out (CO4) over the name; the name tracks wide, centred on the chest.
- **Seen in:** ✔ Motion Nations Image Pop.
- **Difficulty:** 2. **Build:** EXT: CO4 + `behind` over a paper or inset item (**P1** with CO4).

**TX3 · Knock-out word with the person inside**
- **When to use:** a name as a poster; QWR look.
- **Recipe:** the photo inside the letters (A "money," engraving).
- **Seen in:** ✔ A; XR.
- **Difficulty:** 1. **Build:** HAVE `fill: 'knockout'`.

**TX4 · Pull-quote card with portrait**
- **When to use:** a real quote you can't play as audio.
- **Recipe:** a B&W portrait on the right 40 %; quote in serif on the left, L/M; attribution S; giant quote marks at
  20 % opacity; words build on VO onsets.
- **Seen in:** ? common in essays.
- **Difficulty:** 1. **Build:** NEW `card: 'quote'` (**P1**).

**TX5 · Locked caption over a face carousel**
- **When to use:** a group described by the words.
- **Recipe:** B11.
- **Seen in:** ✔ 4/8.
- **Difficulty:** 1. **Build:** HAVE.

**TX6 · Silhouette filled with text**
- **When to use:** "what the internet said about him".
- **Recipe:** the subject matte as a mask over scrolling tweets or headlines.
- **Seen in:** ? 
- **Difficulty:** 2. **Build:** NEW (P3).

**TX7 · Attribute callouts pinned to the person**
- **When to use:** "genius, billionaire, playboy".
- **Recipe:** labels with thin leader lines to the head, hand or chest, each landing on its word.
- **Seen in:** ✔ flank layouts in P.
- **Difficulty:** 1. **Build:** HAVE flank; EXT `annotations: 'leader'` (P2).

### SC — Stock + photo compositing

**SC1 · Person into a stock scene**
- **When to use:** "he walked into Goldman's office" with no footage of it.
- **Recipe:** the cut-out in a moving stock plate; match horizon and lens; contact shadow; grade-match; light wrap; a
  1–2 % float; the camera move applied to the plate only.
- **Seen in:** ✔ MagnatesMedia (flag MP4 behind a masked person); ? common.
- **Difficulty:** 2. **Build:** HAVE overlays on footage; EXT `shadow` / `match` (P2).

**SC2 · Background / sky replace behind a person**
- **When to use:** place words.
- **Recipe:** = CO1.
- **Seen in:** ✔.
- **Difficulty:** 1. **Build:** HAVE.

**SC3 · Photo onto a screen or billboard in stock**
- **When to use:** see FR5.
- **Recipe:** = FR5.
- **Difficulty:** 3. **Build:** NEW (P2).

**SC4 · Scale tricks**
- **When to use:** see CO7.
- **Recipe:** = CO7.
- **Difficulty:** 2. **Build:** P2.

**SC5 · Anonymous stock stand-in**
- **When to use:** "a German programmer", "investors", backs of heads.
- **Recipe:** a suited figure from behind or in silhouette (T 4.84 ballroom); B&W or silhouette treatment signals "not
  literally him".
- **Seen in:** ✔ T.
- **Difficulty:** 1. **Build:** HAVE. Sourcing rule: never present a stand-in as the real person.

**SC6 · Real photo inside a stock or AI environment**
- **When to use:** "his portrait hung in every office".
- **Recipe:** the photo as a framed print on a stock wall or on a phone in a stock hand.
- **Seen in:** ✔ P 74.75 (gold frame).
- **Difficulty:** 2. **Build:** HAVE overlays + FR5 later.

**SC7 · Pop-culture twin**
- **When to use:** "he's basically…".
- **Recipe:** A3.
- **Seen in:** ✔ P, A, T.
- **Difficulty:** 1. **Build:** HAVE.

---

## 5. Engine mapping: what to build, in order

### 5.1 New offline tools (models)

| Tool | Model / method | Licence | Output | Unlocks |
|---|---|---|---|---|
| `tools/faces.py` | **MediaPipe Face Landmarker** (478 pts + blendshapes) | Apache-2.0 | `faces.json` per image or clip: boxes, eye centres, mouth box, landmarks, yaw | FF1, FF2, FF4, FF7, RC4, RC6, ID5, PU1, PU3, CO8 |
| `tools/parallax.py` | BiRefNet subject (have) + optional **SAM 2** planes + **LaMa** inpaint (or OpenCV Telea fallback) | MIT (BiRefNet / rembg), Apache-2.0 (SAM 2, LaMa) | `bg.png`, `mid.png`, `fg.png`, `meta.json` | PX1, SC1, MR4 |
| `tools/depth.py` | **Depth Anything V2 Small** | Apache-2.0 (Small only; Base+ are CC BY-NC-4.0) | 16-bit depth PNG | PX3 |
| `tools/contour.py` | OpenCV `findContours` on the alpha → RDP simplify → SVG path | (OpenCV Apache-2.0) | `path.svg` / JSON | TR4, TR5, TR6, MR3 |
| `cutout.py` options | `--border 7` (dilated sticker border outside the mask), `--keep-size` (same canvas as the source photo) | — | PNG | CO2, CO4, TX2 |
| `tools/track.py` (P2) | OpenCV ORB + homography per frame | Apache-2.0 | quad corners per frame | FR5, SC3 |
| i2v (P3) | Wan 2.2 I2V | Apache-2.0 | MP4 | PU5 |

**Avoid:**
- DepthFlow (AGPL-3.0);
- 3d-ken-burns (CC BY-NC-SA);
- LivePortrait's InsightFace models (non-commercial);
- FaceFusion (custom licence; review first);
- Depth Anything V2 Base/Large/Giant (NC).

### 5.2 Schema and engine changes (proposals against `types.ts`)

**P1** (do first; each ≤ 1 day unless noted)

1. **`kind: 'parallax'`**:
   ```ts
   {kind: 'parallax'; layers: {src: string; depth: number; blur?: number | [number, number]}[];
    move?: 'push' | 'pull' | 'drift-l' | 'drift-r' | 'orbit'; amount?: number /* default 0.12 */}
   ```
   - Foreground scale = 1 + amount × depth.
   - Lateral offset ∝ depth; background blur ramp; easing `cubicInOut`.
   - 2D `overlays` stay on top.
   - Clamp to the 1.15 cap.
   - Cost: 2–3 days with the tool.
2. **`look` additions:**
   - `duotone: [string, string]`;
   - `spot: {rect?: [l, t, w, h]; face?: number; dim?: number; blur?: number; r?: [number, number]}`;
   - `silhouette: {color?: string; until?: number}`;
   - `subject` and `world` (nested `Look` composited through `media.matte`);
   - `fps: 12 | 14` (stepped motion);
   - `depth3d: {map: string; move: 'dolly' | 'orbit' | 'zoom'; amount?: number}` (WebGL; 2 days).
3. **Matte outline on full photos.** `media.outline?: 'thin' | 'glow' | 'neon'` draws the matte's edge over the plate
   (TR4). `annotations` type `'contour'` with `path` + `style: 'neon' | 'scribble'` draws on (TR6).
4. **Pop-out.** `PaperItem.popout?: string` and `inset.popout?: string`: the same-size cut-out drawn above the frame,
   clipped below the frame's top edge. Phrases with `behind: true` sit between (TX2).
5. **Cards** (pack-aware, so the XR blue + Akira look comes for free):
   - `nameplate {name; role?; years?; avatar?; side?}`;
   - `dossier {photo; name; fields: {k; v}[]; stamp?: {text; at; color?}}`;
   - `quote {photo; text; who; at?}`.
   - A stamp is also usable as an `overlays` item: `overlay.stamp: {text}`.
6. **Freeze.** `footage.freeze?: {at: number; hold: number; world?: 'bw' | 'dim' | 'duotone'; matte?: string}`: one
   frame and one matte (ID4).
7. **Entries for stills and paper items.** `enter?: 'slide-blur' | 'pop' | 'develop'` (CB3) and
   `frame: 'rough' | 'torn' | 'glow-border'` (CB2, TR10). A projector-click SFX take goes into `make_sfx.py`.
8. **Face targets.** `camera.target?: 'face' | 'eyes' | 'mouth'` and `media.focus: 'face'` read `faces.json` next to the
   asset (FF1). `kind: 'flipbook' {items: Media[]; align: 'eyes'; frames?: number[]}` (RC4).

**P2**
- `transition: 'matte' | 'silhouette' | 'tear'` + `matteSrc`, using a procedural ink matte (MR2–MR4).
- `space` upgrades: depth of field (`keys[].focusZ`), item `outline` / `shadow`, group `rotY`, `links: [i, j][]` drawn
  with trim paths (PX2, CO5, RC3).
- `overlay.quad` / `quadTrack`, `shadow: 'contact'`, `match: true` (FR5, SC1, CO7).
- `overlay.puppet` (audio-driven mouth) (PU1).
- `annotations` `'face-scan'`, `'leader'`; overlay `loupe` (ID5, TX7, FF3).
- `still.device` (FR1); `card: 'cover'` with a generic masthead (FR6).
- `paper.links` strings (CB4); `paper.tone: 'desk'` (CB6).
- `look.rgbSplit`; rect-limited `pixelate`; per-tile looks in grids (RC5).

**P3**
- `anim: 'rock' | 'bob'`;
- head-lid;
- face swap;
- mesh-warp puppet;
- AI i2v;
- outpaint;
- posterize;
- text-filled silhouette;
- burn plates;
- curvature and blinds for CRT;
- OCR auto-centred name flipbook.

### 5.3 Defaults to add to patterns.md once built

**Source:** *measured* = on the 9 approved reference windows (`people-graphics_measured_2026-10-22.md`; visible
durations, so give ease-outs ≈ 1.5× when building); *estimated* = from tutorials, not seen in a pinned clip yet.

| Device | Defaults | Source |
|---|---|---|
| Pop-out portrait | photo cuts in at 115 % → 100 % in 0.27 s, expo-out; letters assemble on the same 0.27 s; cut-out breaks the top edge by 25–35 % of the photo's height; order photo < name < cut-out; marker loop ≈ 36 px at 1080p, one colour per person; hold 1.2 s, beat 2.3 s | measured (R14) |
| Marker circle | starts at 1 o'clock, counter-clockwise, closes in 0.67 s, overshoots 0.33 s; red marker 18–24 px | measured (R16) |
| Dossier card | portrait ≈ 17 % of width, 4 px border in the pack accent; facts typed on their VO words at ≈ 35 chars/s; evidence insert grows from a point in 0.5 s; quote mode blur 8 px + dim 0.5 | measured (R07b) |
| Trait icons (no photo) | one per trait every ≈ 1.2 s; entry scale-from-0 0.47 s ease-out; exit 3 f slide + motion blur; keep drifting | measured (R07a) |
| Roll-call tiles | fade + scale 0.9 → 1 in 0.17 s; stagger on the name words (0.5–0.8 s); tilt ±3–5°; white border 4 px; cables between tiles | measured (R01) |
| Map icon person | head ≈ 2–3 % of width travels the route; ×3 on arrival with badge + speech bubble typed at ≈ 30 chars/s | measured (R05) |
| Typed box label | per-letter type-on 6–14 chars/s; hold 2 s; fade | measured (R13) |
| Slide-blur entry | 8 f; 8 % rise; blur 10 → 0 px; click SFX at −18 dB. (Measured exit counterpart: 3 f slide + blur, R07a) | estimated |
| Parallax | 3 s; amount 0.12; background blur 0 → 6 px; one per 20–30 s of long-form; ≤ 2 per reel. (R13 / R01 pans were too slow to measure an amount) | estimated |
| Duotone | XR #0056b6 / #ffffff; Metromedia charcoal #151515 / paper #f2f2f0 | estimated (not in a pinned clip) |
| Spotlight | dim 0.4, blur 5 px, thin outline on the subject. (Closest measured: R07b quote focus, blur 8 px + dim 0.5) | estimated |
| Freeze intro | hold 1.0 s; world bw + dim 0.5; name XL + role S | estimated (R15 not downloaded) |
| Stamp | 4 f slam, −8°, 1 f shake, thud | estimated |
| Flipbook | 3 f per face, accelerating to 2 f, eyes locked | estimated |
| Stepped motion (12–14 fps) | none observed in any pinned clip or the Metromedia baseline — don't default to it | measured (absence) |

### 5.4 Guardrails (legal / ethics)

- **Disclosure.** YouTube requires disclosure of realistic altered or synthetic content. Its examples include "digitally
  altering content to replace the face of one individual with another's" and "synthetically generating a person's
  voice".
  - Exempt: clearly unrealistic or animated content, colour adjustment, and special effects "like background blur or
    vintage effects" ([YouTube blog](https://blog.youtube/news-and-events/disclosing-ai-generated-content)).
  - So: parallax, duotone, cut-outs and the comic Columbus mouth = no disclosure. Realistic AI motion, lip-sync or face
    swaps of a real person = disclose, or don't do it.
- **Defamation and false light.** Horns, red eyes, "FIRED" stamps and mugshot boards make an implied claim. Use them
  only for public figures, tied to a sourced fact in the VO, and clearly as commentary.
- **Photo rights.**
  - Prefer Wikimedia Commons / Flickr CC (with attribution), official press kits and government works.
  - Press-agency photos (Getty / AP) are a risk even with heavy animation; the MagnatesMedia ↔ Business Casual dispute
    shows parallax animation itself gets claimed.
  - Fake magazine covers use generic mastheads only.
- **Stand-ins.** Never caption a stock person as the real one (SC5).

---

## 6. Reference videos to approve (for section-only downloads and frame-by-frame study)

Windows are ≤ 30 s. ✔ means the window is pinned by a transcript line or a tutorial's source timestamp; ~ means it is
pinned by a chapter title or a tutorial demo and needs a quick look before cutting.

| # | Video | Window(s) | Why / what to measure | Categories | Pin |
|---|---|---|---|---|---|
| R1 | SunnyV2: YouTubers Who Ruined Their Image With 1 Single Video, [k2iTmdU0fyM](https://www.youtube.com/watch?v=k2iTmdU0fyM) | 0:00–0:20 | 3D cut-out board on red, connector lines, camera null pan (Neeko recipe) | CO, RC, PX | ✔ |
| R2 | SunnyV2: The Tragic Tale of Jackie Chan's Son, [xviKJbnSols](https://www.youtube.com/watch?v=xviKJbnSols) | 0:00–0:25 | B&W cut-out with a fire / saber edge, name text | TR, ID | ~ |
| R3 | MagnatesMedia: The Disturbing History of Coca-Cola, [ELu8y6eK-0g](https://www.youtube.com/watch?v=ELu8y6eK-0g&t=55s) | 0:55–1:20 | Rocking B&W cut-out rows, glowing outline logo, wave transitions. **Measured: not in this window** — it shows film-gate archive projection, light leaks, burns and letter-reveal titles instead (`people-graphics_measured_2026-10-22.md`) | CO, TR, MR | ✔ |
| R4 | Patrick Cc: Lil Dicky's Fake Rap Career…, [85H41sjLWOE](https://www.youtube.com/watch?v=85H41sjLWOE) | 0:00–0:25 | Cut-out trio in 3D with Y swivel, emoji pops, gradient wipe | CO, RC, SC | ✔ |
| R5 | Johnny Harris: The Origins of European Imperialism, [vLpSeMlfZ60](https://www.youtube.com/watch?v=vLpSeMlfZ60&t=355s) | 5:55–6:20 | Talking Columbus (audio-driven mouth) inside a collage | PU, CB | ✔ |
| R6 | Johnny Harris: Why People Think the FBI Killed MLK, [TfIQNTZIktw](https://www.youtube.com/watch?v=TfIQNTZIktw&t=1436s) | 23:56–24:26 | Physical photos / documents of the assassin, slide-blur entries, textures | CB, FR, TR | ~ |
| R7 | LEMMiNO: The Search For D. B. Cooper, [CbUjuwhQPKs](https://www.youtube.com/watch?v=CbUjuwhQPKs&t=350s) | 5:50–6:20 and 22:25–22:55 | A person with **no photo**: composite sketches; sketch vs suspect comparison; grainy glow borders | ID, FF, TR | ✔ |
| R8 | James Jani: The Fake Genius ($30B fraud), [w3EYKuFGJ5c](https://www.youtube.com/watch?v=w3EYKuFGJ5c&t=485s) | 8:05–8:35 and 28:25–28:55 | Hero intro from press photos; team roll call | CO, ID, RC | ~ |
| R9 | Business Casual: J.P. Morgan Documentary, [5jjdErDkDZE](https://www.youtube.com/watch?v=5jjdErDkDZE) | 0:00–0:30 | 4–5-plane photo parallax (vs MagnatesMedia's 2) | PX | ~ |
| R10 | Metro Media House (YouTube long-form): Nothing's SECRET strategy to BEAT Apple, [gLaAgDbP-PQ](https://www.youtube.com/watch?v=gLaAgDbP-PQ&t=62s) | 1:02–1:30 | The house style at long-form length on "it all starts with one person… Carl Pei" | ID, CO, TX | ~ |
| R11 | Shivanshu Agrawal (Hindi): How Ambanis Became So Rich?, [79wvIU2XZjM](https://www.youtube.com/watch?v=79wvIU2XZjM) | 0:00–0:30 | Hindi MagnatesMedia-style 3D photo scenes, 3.8M views | PX, CO | ~ |
| R12 | Live Hindi: 0 to 75000 Crore, Dhirubhai Ambani, [26zMjgVhQ84](https://www.youtube.com/watch?v=26zMjgVhQ84) | 0:00–0:30 | Faceless Hindi biography from stills, 6.8M views (style unverified: drop if it's plain Ken Burns) | PX, TR | ~ |
| R13 | Mohit G.: Napoleon Project breakdown, [dp-oGZggeCQ](https://www.youtube.com/watch?v=dp-oGZggeCQ&t=15453s) | 4:17:33–4:18:03 (final render) | Best-in-class painting puppet: layered, rigged eyes / head / hands, 3D camera | PU, PX | ✔ |
| R14 | Motion Nations: Image Pop Effect, [5i8ly1RcGPM](https://www.youtube.com/watch?v=5i8ly1RcGPM) | 0:00–0:20 | Out-of-bounds pop-out with the name sandwiched | CO, TX | ✔ |
| R15 | Enam Alamin: Character Introduction Freeze (Snatch), [j_UOvUeZEjI](https://www.youtube.com/watch?v=j_UOvUeZEjI) | 0:00–0:25 | Freeze-frame character intro timing | ID | ~ |
| R16 | AEffecto: How To Edit Viral Documentaries Like VOX, [Ii3MVHwECys](https://www.youtube.com/watch?v=Ii3MVHwECys) | 0:00–0:29 (demo) | Polaroids, red thread, red marker circle, ink reveal, torn-paper text, Vox texture stack | CB, MR | ✔ |

**Total:** 16 videos, 18 windows, **492 s (8 min 12 s)**:
- R1 20, R2 25, R3 25, R4 25, R5 25 s;
- R6 30, R7 60, R8 60, R9 30, R10 28 s;
- R11 30, R12 30, R13 30, R14 20, R15 25, R16 29 s.

**Mix:**
- 11 channel long-forms: SunnyV2 ×2, MagnatesMedia, Patrick Cc, Johnny Harris ×2, LEMMiNO, James Jani, Business
  Casual, Shivanshu, Live Hindi;
- 1 Metromedia long-form;
- 4 tutorial demos that isolate one device.

**Short-form baseline, already on disk** (`study/reels/`, no download needed; frame-step these alongside):
- P DclpjyxhKF6 0.83–9.90 (world swap → sticker name) and 15.50–17.38 (head lid);
- A DdHKc5GBqT- 0.00–5.00 (neon outline, CEO tiles, horns) and 12.68–18.48 (colour block, investigation board);
- N Da5jDu6twVc 0.00–1.84 and 58.72–60.32 (reticle lock, duotone);
- T DannngAtLyY 19.92–21.04 (photo in a CRT);
- S Dasq8-6tbt9 30.40–32.78 (text behind subject).

**Excluded because the source is unavailable:** MagnatesMedia's J.P. Morgan and Andrew Carnegie videos (removed). The
J.P. Morgan clip survives inside Matty Love's breakdown [xhKdizj81BU](https://www.youtube.com/watch?v=xhKdizj81BU) at
0:00–0:46 if a substitute is wanted.

---

## 7. Sources

**Breakdowns and tutorials (YouTube):**
- MagnatesMedia: Matty Love [xhKdizj81BU](https://www.youtube.com/watch?v=xhKdizj81BU), [IlliASEc1tU](https://www.youtube.com/watch?v=IlliASEc1tU); Neeko [j7KwXhfd4Lg](https://www.youtube.com/watch?v=j7KwXhfd4Lg); AEffecto [uoK-ZNmOVjM](https://www.youtube.com/watch?v=uoK-ZNmOVjM); Think In Motion [F_yLWmSRfdo](https://www.youtube.com/watch?v=F_yLWmSRfdo).
- SunnyV2: Neeko [3c7Z99sLi_s](https://www.youtube.com/watch?v=3c7Z99sLi_s), [RYBG4AXwFLQ](https://www.youtube.com/watch?v=RYBG4AXwFLQ), [Bhd61Czy2Wc](https://www.youtube.com/watch?v=Bhd61Czy2Wc); Adrian Fogarty [xja6HwNHl1M](https://www.youtube.com/watch?v=xja6HwNHl1M).
- Patrick Cc: Matty Love [CgsseS3f0KA](https://www.youtube.com/watch?v=CgsseS3f0KA).
- Moon: Matt Davies [xCZoABT5kH0](https://www.youtube.com/watch?v=xCZoABT5kH0).
- Internet Anarchist: Mathew Graphic [W6AT_TAQjX0](https://www.youtube.com/watch?v=W6AT_TAQjX0).
- Johnny Harris: Boone Loves Video [YCk-F5Ok2VQ](https://www.youtube.com/watch?v=YCk-F5Ok2VQ); Denys Zhylin [DwTEZukgMmk](https://www.youtube.com/watch?v=DwTEZukgMmk); Motion Array [nZrPVUzYHKE](https://www.youtube.com/watch?v=nZrPVUzYHKE).
- Vox: Nuclear Media [4E_eUUOQMfQ](https://www.youtube.com/watch?v=4E_eUUOQMfQ); Mapal [F7A503llNBA](https://www.youtube.com/watch?v=F7A503llNBA); AEffecto [Ii3MVHwECys](https://www.youtube.com/watch?v=Ii3MVHwECys).
- LEMMiNO: Mapal [UXs8FUu4Ako](https://www.youtube.com/watch?v=UXs8FUu4Ako).
- Parallax: Pavel Supanenka [Myv6kIyaoYc](https://www.youtube.com/watch?v=Myv6kIyaoYc).
- Pop-out: Motion Nations [5i8ly1RcGPM](https://www.youtube.com/watch?v=5i8ly1RcGPM).
- Screens: The Bhavya Shah [GQcgeJukDLE](https://www.youtube.com/watch?v=GQcgeJukDLE).
- Painting puppet: Mohit G. [dp-oGZggeCQ](https://www.youtube.com/watch?v=dp-oGZggeCQ).
- Indian channels: TechSetCut [HHV9Hm7KMEE](https://www.youtube.com/watch?v=HHV9Hm7KMEE); Tausif Khalid [KvH3Hd0qR6c](https://www.youtube.com/watch?v=KvH3Hd0qR6c); EZEdit [OTVbY0Rwxc4](https://www.youtube.com/watch?v=OTVbY0Rwxc4).
- Metromedia style taught: Edit With Madhav [FVW5lYSdDMc](https://www.youtube.com/watch?v=FVW5lYSdDMc).
- AI documentary tools: [e2vSFGHl3eU](https://www.youtube.com/watch?v=e2vSFGHl3eU), [EgerttNnwik](https://www.youtube.com/watch?v=EgerttNnwik).
- Search listings used for tutorial-demand counts: freeze intros, text behind person, outline effects, head bop, screen
  replacement, collage (view counts as listed in §2–§4).

**Articles:**
- [Motion Array: Johnny Harris tips](https://blog.motionarray.com/learn/premiere-pro/edit-documentary-in-premiere-pro/)
- [RNDR newsletter: 5 visuals](https://rndr.beehiiv.com/p/5-visuals-next-video-ead0)
- [PetaPixel 2.5D parallax](https://petapixel.com/2017/08/09/give-still-photos-2-5d-parallax-effect-photoshop/)
- [ProVideo Coalition parallax](https://www.provideocoalition.com/animating-parallax-images-in-after-effects-and-apple-motion/)
- [UCSD: parallax and puppetry](https://knit.ucsd.edu/digital/2015/07/02/animating-still-photos-parallax-and-puppetry)
- [Picsart big-head trend](https://picsart.com/blog/big-head-edit-trend/)
- [AEJuice collage + Roto Brush](https://aejuice.com/blog/how-to-make-a-video-collage-in-after-effects)
- [OutlierKit faceless business channel teardown](https://outlierkit.com/resources/faceless-business-documentary-channels/)
- [Envato avatar lower thirds](https://elements.envato.com/avatar-lower-thirds-F85UCTG)

**Policy and licences:**
- [YouTube altered / synthetic content disclosure](https://blog.youtube/news-and-events/disclosing-ai-generated-content)
- LivePortrait LICENSE (MIT + InsightFace non-commercial note)
- Depth Anything V2 README (Small Apache-2.0, others CC BY-NC-4.0)
- SAM 2 README (Apache-2.0)
- 3d-ken-burns README (CC BY-NC-SA)
- DepthFlow (AGPL-3.0)
- Wan 2.2 README (Apache-2.0)
- MediaPipe LICENSE (Apache-2.0)
- LaMa LICENSE (Apache-2.0)
- rembg / BiRefNet (MIT)
- ComfyUI-LivePortraitKJ (MIT; MediaPipe alternative to InsightFace)

**Our files:** `study/beats/*.md`, `~/.claude/skills/docu-reel/references/patterns.md` (A2, A7, B11, B14, C1, C8, C9,
D4, E6–E8, gaps 19, 20, 24, 25, 28, 34, 36), `study/research/xposts_2026-10-22.md` (lemo-opuscar ceilings, freeze /
circle / magnify, 7 px border), `engine/src/types.ts`, `engine/src/style/packs.ts` (xr pack).
