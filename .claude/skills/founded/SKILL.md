---
name: founded
description: Make a finished founder-story reel in the @founded look - one calm low voice at about 3 words a second, a new picture every 0.7 s, white two-face captions (bold grotesk key words + thin italic serif connectors) built word by word, a low-key warm grade with an RGB fringe and scanlines, red slates, white logo cards, serif money counts and Claude-made motion pieces - edited in Kino with the house kit and rendered locally. Use whenever someone asks for a "founded-style" or "@founded" reel, a founder or company story reel in 9:16 or 16:9, or says "like the Dario / the queue / the blob film", even without naming this skill.
---

# @founded reels

The house's third measured look, after Metromedia (`docu-reel`) and Edo (`edo-*`). It was measured from 4 @founded reels in Nov 2026 and used for three films:
- **Dario Amodei** (9:16).
- **Anthropic - the queue** (9:16).
- **Anthropic IPO - the blob** (16:9, written in the Edo voice).

Read `study/founded/STYLE.md` for the numbers. This file is how to make one.

House rules (no AI generation, no paid Kino tools, licences, fact checks) are in the repo's `CLAUDE.md`. They apply here.

**v2 is coming.** The owner wants the house's own look on top of this one:
- **Keep:** the caption placement and the rhythm.
- **Replace:**
  - the red with the brand colour;
  - the stepping caption re-centre with smooth motion;
  - the motion pieces with design-led founder and HQ photo treatments.

Until the v2 kit lands, show the owner 2-3 style frames before building a full reel.

## The look in ten lines
1. **Voice:** one calm, low voice, continuous, 2.85-3.1 words/s, no pause over 0.35 s.
   - Artlist voices: "Focus" (film 1), "Gloom" (film 2) or "Explore" (Edo films).
2. **Cuts:** median shot 0.67-0.85 s, every cut on a word onset. Keep a few flash shots (0.2-0.4 s) on list beats and at most about 2 holds of 2 s or more a minute.
3. **Captions:** white, centred, 2-5 words per phrase, built word by word as spoken; the line re-centres.
   - Key nouns and numbers in bold grotesk (TeX Gyre Heros Bold); connecting words in thin italic serif (Instrument Serif Italic).
   - 9:16: `y = 49` (% of the height). 16:9: `y = 91`.
4. **No box and no shadow plate on captions.** Pick and frame footage so a dark, calm area sits behind the words; use `dark` captions on white cards.
5. **One red box** (#DF052A, white serif italic) for the single key phrase of a section.
6. **Money counts:** a serif italic number counting up, with a small bold caps unit ("BILLION").
7. **Grade:** low-key and warm, blacks about 16, highlights capped near 200 so the white type is always the brightest thing; light vignette.
8. **Finish over everything:** an RGB fringe of 1-2 px plus static scanlines (about 7.4 px period) and fine grain.
9. **Punctuation:**
   - full-frame red slates;
   - white cards with one company logo;
   - a black slate with one caption, used rarely (it can read as a broken video on a phone);
   - an inverted cyan "photo window" over a face.
10. **Footage:** cinematic, shallow focus, practical or golden light. Use literal footage of the thing being said, not a metaphor cliché (see "What the reviews taught us").

## The kit
`kit/founded/founded.tsx` is the Kino source of the kit. Copy it into the Kino project next to `App.tsx`.

| Component | What it does |
|---|---|
| `Shot` | Footage or still, cover-fit around `cx`/`cy`. It does a slow push or pull, a `punch` step-zoom at a frame, a `win` photo window, and has `orx`/`cy` origin and `dim`. The grade is built in. |
| `Cap` | Word-by-word caption. `words: [{t, b, at}]`, where `b` means bold; `box` makes the red box, `dark` sets ink on white. |
| `Name` | "pre + NAME" caption for a person's name. |
| `Slate` | Full-frame colour slate (`RED`, black). |
| `Card` | White card with one logo. |
| `Count` | Money count-up with a unit. |
| `Paper` | Document receipt with drawn marks (box or line). |
| `NameTag`, `Year` | Small name and context tag; year stamp. |
| `Finish` | The fringe, scanlines and grain layer. Put it once, on top of everything. |
| `GradeLayers` | Used inside `Shot`. Kino isolates root Sequences, so a separate blend layer paints black: the grade must live inside each Shot. |

**Fonts:** import `kit/fonts/texgyreheros-bold.otf` and `kit/fonts/InstrumentSerif-Italic.ttf` into the Kino team library. Then replace the two `kino:<id>` font URLs at the top of `founded.tsx` with your library ids.

## How to make one
Every reel lives in `reels/<slug>/`. Create it with the Edo tool so the folders match (`01-topic` … `08-post`):
```
.venv/Scripts/python.exe -I .claude/skills/edo-pipeline/scripts/reel.py new <slug> "<working title>"
```
1. **Topic and facts.** Write `01-topic/FACTS.md` with a source for every number. Check every figure against the primary source on the day you voice it; films 1-2 shipped with numbers that went stale within days.
2. **Script.** Narration at about 140-210 words for 50-75 s.
   - Use the Edo house voice (`edo-script`, `edo-shared/house-guide.md`) for hook, pivot and payoff. Lint it with `edo-script/scripts/lint_script.py`.
   - Write the hook so it stops a scroll in the first 1.5 s: the strongest image plus the strongest claim. Don't open on a ticker or a generic skyline.
3. **Voice.** Generate it with the Artlist MCP (Eleven v3 or Cartesia Sonic 2), never through Kino.
   - Get word timings with `engine/tools/align_known.py` (spelled-out text; WhisperX mis-times number words).
   - Then `edo-voiceover`'s tighten step, to land near 3 words/s.
4. **Pictures.** Pick per word with the `stock-picker` skill and log every source in `CREDITS.md`.
   - Real clips (interviews, podcasts) need approval and a pinned source and time.
   - For 9:16, source vertical-native footage first; pan a horizontal clip that has to stay, never centre-crop it.
5. **Motion pieces.** Build them with `motionmaxxing` (`mm/<slug>/<piece>/index.html`): logo collages, founder cut-out collages, counts on real objects, a money loop with one coin travelling.
   - Render to mp4 (`CHROME_PATH` must point at Chrome) and import into Kino as media.
   - A changed piece gets a new file name and a new import.
6. **Storyboard to Kino.** A Python generator turns word timings plus a shot list into Kino `App.tsx` (unrolled Sequences, each cut one frame before its word).
   - Copy the nearest example and edit its `M` (media ids) and `S` (shots) tables:
     - `reels/anthropic-queue/build/storyboard.py` (9:16, cards, red and black slates, mg);
     - `reels/anthropic-ipo/06-cut/storyboard3.py` (16:9, mix track, motion-piece anchors, reframes).
   - Set `KINO_APP` to the `App.tsx` path in **your own** project's `mountDir` (from Kino's `getCurrentKinoContext`). The generators refuse to run without it, so nobody overwrites a live film.
   - Film 1's `App.tsx` was hand-edited after generation, so never regenerate it from `storyboard.py`. The exact Kino sources of all three films are in each reel's `kino/` folder.
7. **Render locally.** Kino's own export runs about 2 s a frame. From `engine/`:
   ```
   node tools/kino-founded-render.mjs <kino mountDir> <media_files.json> <name> <total frames> [--size=1920x1080] [--scale=0.5] [--frames=a-b]
   ```
   - `media_files.json` maps Kino media ids to local files or proxy URLs. Get it with Kino's `getMediaFile` in batches of 32.
   - The bridge cuts each Shot window to a 24 fps clip, swaps in OffthreadVideo and shims fonts and `useMediaDimensions`.
8. **Master** to -14 LUFS and true peak -1.5 dB, and make a phone copy: `reels/dario-trillion/build/master.sh <raw.mp4> <out base>`. Set the TP target to -1.5 if the measured peak lands above -1.
9. **Check before anyone sees it.**
   - `engine/tools/critic/analyze.py` and `report.py --refs-dir study/founded/critic`: cut rate, flash shots, holds, motion in shot, colour, cuts on onsets, against the 4 references.
   - Look at stills of every graphic and every white-object shot: white captions vanish on white boards and red strips.
   - Watch it once on a phone with sound.

## What the reviews taught us (Nov 2026)
- **Kill clichés.** Poker chips for odds, a pocket watch for years, a handshake for a deal, a rotary phone, a gavel, Edison bulbs, a night crowd, a kerb shot to end. Show the literal thing: the product on screen, wafers, data centres, the real filing.
- **No wrong-context stock.** A ticker naming another company, papers in the wrong script for a US filing, brand signs in frame, news chyrons or channel logos.
- **Cut faster than feels natural.** Films 2 and 3 cut at about 40 a minute; the references run 61-164.
- **Motion pieces must keep moving through every hold.** A slow camera drift and parallax at minimum.
- **Make the idea readable with the sound off.** A loop must show one dollar travelling round; a "blob" must visibly be made of compute; a founders' collage needs equal head sizes and name tags.
- **Endings.**
  - End on the strongest designed image with a short hold, never a cut to black with a silent tail.
  - Trim the tail to under 0.5 s of silence.
- **Audio joins.** When a real clip meets the voice-over, crossfade 2-4 frames and match room tone; the paid Gemini review heard every hard join.
- **Glitch fixed in the kit:** `Cap` must not render the red box before its first word appears.

## Files
- `study/founded/`: STYLE.md, critic JSONs and transcripts of the 4 references. The videos are not in the repo; ask the owner.
- `kit/founded/founded.tsx`: the kit. `engine/kino-founded/<film>/src/`: bridge mirrors (generated, safe to delete).
- `reels/dario-trillion/`, `reels/anthropic-queue/`, `reels/anthropic-ipo/`: the three films, with scripts, generators, facts and credits.
- `reels/_reviews/`: the overnight notes and the full review of the three films.
