# AGENTS.md: docu-reel engine (Metromedia-style documentary videos)

Instructions for any coding agent working in this folder (Kimi, Codex, Claude Code…). This is a Remotion 4 project
that makes finished 16:9 documentary reels in the style of @metromedia.house:
- a voiceover at ~3.1 words/s;
- a new picture every 0.5–1 s;
- word-by-word kinetic captions sized by meaning;
- real archive "receipts", stock and built motion graphics;
- a matte grade, mastered to −14 LUFS.

## Read these before planning or editing a video
The style rules live outside this folder (Claude skill format). Read them; don't re-derive the style.
1. `.claude\skills\docu-reel\SKILL.md`: the 10-step workflow (brief → script → receipts → voice →
   storyboard → sourcing → build → stills → QA and critic → final).
2. `.claude\skills\docu-reel\STYLE.md`: the measured Metromedia spec (pacing, type, finish).
3. `.claude\skills\docu-reel\references\craft-rules.md`: what makes a cut feel finished (rhythm swing,
   cut offsets, zoom ceiling ×1.15, reading time, mix).
4. In the same `references\` folder:
   - `script.md`: hook formula, structure;
   - `word-to-visual.md`: one picture per 1–3 words;
   - `sourcing.md`, `patterns.md`.
5. Evidence and numbers: `.\study\REPORT.md` and `study\critic\BASELINE.md`.
6. Animated, motion-graphics beats: `.claude\skills\motionmaxxing\SKILL.md`.
   The owner rates this look above plain Metromedia for animation.

If you can't read outside this folder, copy those two skill folders in first. Treat the copies as read-only.

## Where things are
- `src\`: Remotion components.
  - `Captions.tsx`: kinetic captions.
  - `Reel.tsx`: shot layer.
  - `shots\`: footage, cards, maps, the atom card.
  - `fx\`: transitions, tags, finish.
- `src\style\packs.ts`: the style packs. `metromedia` is the default; `xr` and `edo` are alternatives. One pack per video.
- `src\types.ts`: the storyboard schema. Every shot, caption, SFX and music field is documented here.
- `templates\library.json`: 69 beat templates. `tools\templates.mjs` holds the macros a `build.mjs` uses (`S`, `ph`, `w`, `finish`).
- `tools\`: the pipeline (see Commands).
- `public\projects\<slug>\`: one folder per video.
  - Holds `script.txt`, `FACTS.md`, `build.mjs` (the edit, as code), `storyboard.json`, `voice.mp3`, `words.json`,
    `receipts\`, `artlist\`, `ai\`, `music\`, `sfx\`, `mm\`, and the credit files.
- Reference builds to copy from:
  - `public\projects\chip-race\build.mjs`: the latest. Cinematic, archive-heavy, with motionmaxxing beats; its
    `HANDOFF.md` lists every tool and version.
  - `public\projects\vibe-30\build.mjs`: fast cuts, per-shot caption placement, a built atom animation.
  - `public\projects\gta-hook\build.mjs`: the locked 7-second hook, slow and readable.
- Motion-graphics sources: `.\mm\<slug>\film\index.html` (GSAP runtime from the motionmaxxing skill).
- Artlist master library: `<shared media drive>/stock-library\artlist\` (`INDEX.md` maps each file to the shots using it).

## Commands (run from this folder)
| step | command |
|---|---|
| voice → word timings | `node tools/voice-from-file.mjs <slug> <voice file> --wps 3.0 --hold <wordIndex>:<seconds>,…` |
| find / download a YouTube receipt | `node tools/receipts.mjs <slug> find "<query>"`, then `get <url> <from>-<to> <name>` |
| audition YouTube without downloading | `..\.venv\Scripts\python.exe -I tools/yt_storyboard.py <outdir> <url>…` |
| build the storyboard | `node public/projects/<slug>/build.mjs` (prints a lint table; fix its WARNs) |
| check a frame | `npx remotion still src/index.ts Reel out/f.png --props=out/<slug>.props.json --frame=<n> --scale=0.5` |
| preview | `npm run studio`, composition "Reel", props `{"slug":"<slug>"}` |
| half-res draft | `node tools/finish.mjs <slug> --draft` |
| final render + −14 LUFS master | `node tools/finish.mjs <slug>` → `out/<slug>.mp4` |
| QA | `node tools/qa.mjs out/<slug>.mp4 public/projects/<slug>/words.json` |
| machine critic | `…python.exe -I tools/critic/analyze.py out/<slug>.mp4 --name <slug> --words … --storyboard …`, then `tools/critic/report.py` |
| typecheck after engine edits | `npx tsc --noEmit` |

Environment:
- Node 24 and FFmpeg 9 on the PATH.
- Python with `-I` from `the repo's .venv`.
- For the motionmaxxing renders, set `CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe`.
- API keys only as environment variables. Never ask for them in chat and never write them into files.

## House rules (the owner's verdicts. Follow them)
- **Captions:**
  - Readable beats crazy. M (72 px) is the smallest size.
  - Words land in place (`captionEase.reflow: false`): no re-centring, no drop shadows.
  - Colour by plate: white on dark, black ink on bright, a yellow highlighter on busy, solid black or red bars for
    punch lines.
  - Place them around the subject (flank a face, stack at an edge, sit beside a phone), never on a face or screen.
  - Change the placement shot to shot.
- **Pace:**
  - Tempo belongs to the film. Measure the reference's first 10 s.
  - Keep a good voice untouched and add breathers with `--hold`. Give every breather a visual beat (a stamp, a push,
    a dive).
  - Step-zooms on beat words count as cuts.
- **Footage:**
  - Real, famous, specific receipts beat generic stock. Audition every clip on its beat; a downloaded clip isn't
    automatically a used one.
  - Never reuse shots from an edit the owner rejected.
  - Never repeat a built device inside a segment.
- **Type:** one type system per video. The Metromedia pack is Helvetica Bold (TeX Gyre Heros), with serif italic only
  for a reflective word.
- **Facts and honesty:**
  - Fact-check every number, date and quote into `FACTS.md`.
  - Label AI footage on screen ("AI reconstruction").
  - Never caption a stock actor as a real person.
  - Log every source in `RECEIPTS.md`, `CREDITS.md` and `ARTLIST_CREDITS.md`.
- **Ask the owner first:** before downloading new YouTube receipts (one batch approval is fine), before spending AI
  credits, and for the voice. Always offer options; the owner usually picks an Artlist voice ("Gravity" or "Gloom").
- **Disk:** never keep raw masters in `public\`. Remotion copies all of `public\` on every render.
- **Check with stills, not renders.** One draft, one final. Fix root causes in `src\` once, not per project.
- **Licence:** Remotion is free for teams of three or fewer people. Artlist assets are licensed to the owner's
  subscription and used only in their projects.
