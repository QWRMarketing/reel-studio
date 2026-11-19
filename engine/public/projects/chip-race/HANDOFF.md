# HANDOFF — "The chip race India started first", part 1 (made 2026-10-29)

70 s, 16:9 1920×1080, 25 fps, mastered to −14 LUFS. A Metromedia-style documentary cut built with Remotion, with three
motion-graphics beats from the motionmaxxing skill. Everything lives on Yash's Windows machine.

## The video
- Master: `.\engine\out\chip-race.mp4` (210 MB)
- Share copy: `.\engine\out\chip-race_share.mp4` (20 MB)
- Drive: `G:\My Drive\2026-10 October\Content\Chip race - India started first - Part 1 - 2026-10-29.mp4`
  - https://drive.google.com/file/d/145AG9cLImj44HQMjSX0OYZ7f8yvU_9kS/view
  - Owner-only until shared.

## Project folder: `.\engine\public\projects\chip-race\`
| file / folder | what |
|---|---|
| script.txt | the user's script, 17 lines, 174 words (recorded as written) |
| FACTS.md | fact-check of every claim with sources; two lines are disputed ("two years behind", "nobody knows how it started") |
| build.mjs | builds storyboard.json: 57 shots, captions, music and SFX (run `node public/projects/chip-race/build.mjs`) |
| storyboard.json | what Remotion renders |
| voice_raw.mp3 → voice.mp3, words.json | Artlist AI voice "Gravity" (American, Pro Studio); paced and force-aligned word timings |
| auditions/ | the five voice auditions (Gravity US, Gravity Indian, Shadow, James, Jon) |
| receipts/ | YouTube archive windows R1–R8; R1c has the CTS watermark removed (ffmpeg delogo) |
| ai/ | AI1_fire_ext.mp4, AI2_fire_int.mp4: Artlist AI (Veo 3.1 Lite) fire reconstructions, labelled on screen |
| artlist/ | S1–S20.c.mp4: 20 Artlist stock clips, conformed to 1080p25 |
| music/left_behind.wav | Gal Lev, "Left Behind" (Artlist) |
| sfx/ | AL_vhs_rewind, AL_housefire, AL_firerumble (Artlist); other SFX come from `projects/vibe-code/sfx/` |
| mm/ | MM1_gap, MM2_same, MM3_crore: the three motionmaxxing beats |
| RECEIPTS.md, ARTLIST_CREDITS.md, CREDITS.md | every source, window, licence and credit |

## Other folders
- Engine (Remotion project; run commands from here): `.\engine`
  - `src/` holds the components.
  - `tools/` holds the pipeline scripts.
- Motion-graphics source: `.\mm\chip-race\film\`
  - `index.html`, the GSAP runtime, fonts, `media/` stills.
  - `final.mp4` is the three beats back to back; `look/` holds the gate reports.
- Artlist master library: `<shared media drive>/stock-library\artlist\{footage,music,sfx}`, indexed in `INDEX.md`.
- YouTube audition sheets: `.\aud-chip\`
- Python env (WhisperX, PIL, critic): `the repo's .venv`. Run Python with `-I`.
- Style study and critic baseline: `.\study\` (REPORT.md, critic/BASELINE.md)

## Skills used
- **docu-reel** (`.claude\skills\docu-reel\`): the Metromedia-style workflow. SKILL.md, STYLE.md, and
  references/craft-rules.md, script.md, sourcing.md, word-to-visual.md.
- **motionmaxxing** (`.claude\skills\motionmaxxing\`): the three animated beats.
  - Runtime: `runtime/motion.js` on GSAP.
  - Scripts: `scripts/render.mjs` (needs `CHROME_PATH`), `scripts/look.py` (gates G0–G3), `scripts/lint.mjs` (G5).

## Pipeline scripts (in `engine\tools\`)
- `receipts.mjs`: finds and downloads YouTube windows (yt-dlp).
- `yt_storyboard.py`: new this project. Auditions YouTube videos from their storyboard thumbnails, with no download.
- `voice-from-file.mjs` + `align_known.py`: pacing, breathers (`--hold`) and WhisperX forced alignment.
- `templates.mjs`, `plan-kit.mjs`: shot and caption helpers, loudness, lint.
- `finish.mjs`: render plus −14 LUFS master (`--draft` = half resolution).
- `qa.mjs`: house QA numbers.
- `critic/analyze.py` + `critic/report.py`: compare the cut against 8 Metromedia reference reels.
- `artlist-mcp/`: the local "artlist-stock" MCP (stock_pick, stock_ingest, stock_quota).

## Connectors and MCPs
- **Artlist official MCP** (https://mcp.artlist.io/mcp):
  - list_voices and generate_voiceover (Gravity);
  - generate_video (Veo 3.1 Lite, 400 credits per 4 s clip);
  - search_music, search_sfx and download_track. Download links expire within about a minute, so fetch at once.
- **artlist-stock** (local MCP): files Artlist downloads into the library and the project.
- **Claude in Chrome**: searches artlist.io and clicks Download → HD in the user's logged-in browser, one clip at a time.
- **Google Drive connector**: upload and search. It can't change sharing.
- A general-purpose subagent did the fact-check.

## Open-source tools and libraries
| tool | version | use |
|---|---|---|
| Remotion | 4.0.537 (React 19.1, TypeScript) | the video engine |
| GSAP | 3.12.5 | motionmaxxing runtime |
| yt-dlp | 2026.08.19 | receipts |
| FFmpeg | 9.0.2 | conform, delogo, trims, loudness, encodes |
| WhisperX | — | forced alignment (wav2vec2) |
| Pillow | — | contact sheets |

Assets: TeX Gyre Heros (font) and ambientCG Paper001 / Concrete034 textures (CC0).

## How to rebuild
From `.\engine`:
1. `node public/projects/chip-race/build.mjs`
2. `node tools/finish.mjs chip-race` (writes `out/chip-race.mp4`)
3. `node tools/qa.mjs out/chip-race.mp4 public/projects/chip-race/words.json`

The motion beats rebuild separately:
1. In `docu-reel\mm\chip-race\film` run `node <skill>/scripts/render.mjs index.html final.mp4`.
2. Cut it at 0–3.68 s, 3.68–6.92 s and 6.92–9.44 s into `mm/MM1_gap.mp4`, `mm/MM2_same.mp4` and `mm/MM3_crore.mp4`.

## Rules the next session should know
- Never type passwords or keys. Ask before using new YouTube receipts.
- Disclose AI footage on screen. Never caption a stock actor as a real person.
- Keep raw masters out of `public/`.
- The voice is always chosen with the user. Artlist voices first: they picked Gravity here, and Gloom before.
- Captions use M as the smallest size, are coloured to suit the shot behind them, and never drop-shadow.
