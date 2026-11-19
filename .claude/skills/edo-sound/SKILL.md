---
name: edo-sound
description: Post stage 8a of the edo reel machine. Designs the reel's sound. It picks one dark music bed and plans its drop to silence under the pivot slate and slam back from the track's fullest section (or a continuous bed). It sets how far under the voice the bed sits in each section and places every SFX hit on the picture: low hits on money counts and titles, a drop on the hook, a reverse whoosh into each Lift-out, with a density guard. It hands the user a one-page cue sheet. Use after the first cut and captions exist, or when the user says "add music", "sound design", "SFX", "the music is wrong", "too many whooshes", or wants a different bed.
---

# edo sound

Reads `06-cut/cutplan.json`, `04-visuals/shotlist.json`, `03-voice/beats-timed.json` + `words.json`,
`07-captions/type-events.json`. Writes `08-post/audioplan.json` (for edo-mix-master) and `08-post/SOUND.md`
(the cue sheet the user approves). Ground truth: `edo-shared/style-bible.md` → Sound.

Who does what (`edo-shared/roles.md`):
- **plan_sound.py** places every cue by rule, from the cut and the type events (numbers, not taste).
- **Claude** chooses the bed with the user, listens through the preview WAV from mix.py, and adjusts.
- **Artlist MCP** (`search_music`, `search_sfx`, `get_track`) finds new beds and effects by mood, BPM and length.
  Downloading counts against the user's plan, so **download only after the user picks** (`download_track`).
- **Kino** isn't needed here (0 calls). Its library already holds the core hits and the Dark Dimensions bed, and
  their ids are in `library.json`.
- **The user** approves the bed and the cue sheet.

## 1. The library
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-sound/scripts/sound_library.py"
```
This indexes `edo-sound/library.json`:
- **SFX by role:** drop, thud, hollow, boom, whoosh, whoosh_reverse, whoosh_thin, whoosh_fast, depth_hit,
  metal_title, click, shutter, printer, coin, glitch. Each has its transient frame, so hits land on the frame.
- **Beds:** the 4 local Artlist beds plus Dark Dimensions. Each has its loudness and the start of its fullest
  20 s section ("build"), which is where the slam-back starts.
- **Kino ids** for files already in Kino.

To add a new file: `--add <file> <role>`. After importing it to Kino: `--kino <role> <mediaId>`.

## 2. Pick the bed (with the user)
What edo uses: a dark, minor, low-tempo bed (~70–95 BPM) that **builds in layers** and never competes with the
voice. No vocals, no bright synth leads, no drops in the first 60 s. Candidates:
- In the library: `darkdimensions` (proven on the Fei-Fei cut), `Rick Abbott - Fog Choke`, `Gal Lev - Left Behind`,
  `Semo - Countdown`, `Theatre of Delays - Pulse`.
- New beds: Artlist `search_music` with `vocals: "INSTRUMENTAL"`, `bpmMin: 70`, `bpmMax: 95`, a duration at least the
  reel's length + 60 s, and a query like "dark tension documentary minimal pulse". Show the user 3–5 with preview
  links. After they pick: `download_track` (wav), save to `<shared media drive>/stock-library/artlist/music/`,
  then re-run `sound_library.py`.
Never use copyrighted songs (Hans Zimmer, film scores, pop). Those were removed from past projects for that reason.

## 3. Plan
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-sound/scripts/plan_sound.py" "<reel>" --music "<bed name>" [--style drop|continuous] [--slam <seconds into the track>]
```
- **`drop`** (default when the cut has a pivot slate): the bed cuts under the black slate and slams back on the first
  word after it, from the track's build section, with a low `depth_hit`. Palantir and the US–China reel did this.
- **`continuous`**: no drop. The 853K PayPal reel's bed never stopped and just built.
- **Bed gaps under the voice:** hook 4 dB (music a little forward), body 6 dB, a pull-back to 7.5 dB just before the
  pivot, 2.5 dB for the slam, 5.5 dB under the CTA, then up to 1.5 dB as the last word ends, holding to the final frame.
- **Hits:** drop on the hook (−14 dB vs voice), thud when a money/count lands (−13), hollow on a coined title (−12),
  thud on years and wordmarks (−15/−16), depth_hit on the slam (−9), and a reverse whoosh cresting as each Lift-out page
  falls back (−20).
- **Density:** never two hits within 1.5 s, at most about 1 per 4 s. Higher priority wins: hook, slam, money, title.
Show the user `SOUND.md` (one screen) and set the stage `needs-approval`. Their changes go into `audioplan.json`
(edit hits or gaps directly) or a re-run with other flags.

## 4. Listening check before Kino
`edo-mix-master/scripts/mix.py <reel> --wav` writes `08-post/mixsim.wav`, the whole mix at −14 LUFS. Listen to it,
or have the user listen, before spending Kino calls. Things to listen for:
- a hit that sounds like a sound effect instead of weight;
- a whoosh on a cut that already has motion;
- the bed swelling over a dense line.

## Roadblocks
| Problem | Fix |
|---|---|
| Bed too short for the reel | the planner moves the slam start earlier; else pick a longer bed (duration filter) |
| Hits feel cheesy or literal | fewer hits (density), lower dB, swap `thud` for `hollow`; edo's hits are felt, not heard |
| Music fights the voice in one section | raise that section's gap in `audioplan.json` (`music.gap`), re-run mix.py |
| No good bed in the library | Artlist search (preview only), the user picks, then download; or ask the user for their own |
| Artlist download limit / no subscription | don't download; use the library or Kino's existing beds; a non-subscriber gets watermarked MP3 (unusable) |
