---
name: edo-first-cut
description: Stage 6 of the edo reel machine. Builds the first cut in Kino from the reel's files: it creates a 1440×1080 30 fps project, imports the voice-over and every approved asset in one call, and generates the whole timeline as code into Kino's project folder (0 MCP calls). That covers unrolled clips on edo's measured rhythm, hard cuts, gentle pushes, the motion pack (default "metro": the Metromedia caption system with emphasis by size, white / acid-green money / one red enemy name, a near-black slam pivot, matte colour footage under grain; "editorial" with the HUMBL theme and "edo" are selectable), placeholders for missing shots and big type from the pack. It then checks pacing against the style bible and reviews stills. Use when the shots are approved (or to make an animatic before they are), when the user says "build the cut", "put it in Kino", "rebuild", "the pacing feels off", or after any timing or asset change.
---

# edo first cut (Kino)

Reads `03-voice/vo.wav`, `04-visuals/shotlist.json` (+ receipts' assets), optional `07-captions/captions.kino.json` and
`type-events.json`. Writes `06-cut/kino.json`, `cutplan.json`, `metrics.json`, `CUT-REVIEW.md`, and `App.tsx` + kit
files in the Kino mount. Proven end to end on 2026-11-06 (smoke project `Z5TGonhMIs`, 5 calls).

Who does what (`edo-shared/roles.md`):
- **Scripts** decide timing and write code: `plan_shots.py` already set the cuts, `build_kino.mjs` turns them into
  `App.tsx`.
- **Kino** creates the project, holds the media, renders previews and screenshots, and lets the user scrub and tweak.
- **Claude** reviews stills against the style bible and fixes the reel's files (never `App.tsx` by hand).
- **The user** watches the cut in Kino and leaves notes as Kino comments.

Kino budget for this stage: about 6–8 calls (`edo-shared/kino-reference.md` §5). Every Kino call below can go through
the MCP tool or `python -I edo-shared/scripts/kino.py call <tool> '<json>'`. Count calls in LOG.md.

## Recipe
1. **Project (2 calls, first build only):** `createProject {projectName: "<reel title>", width: 1440, height: 1080,
   fps: 30}`, then `getCurrentKinoContext {projectId}` for `mountDir`. If create times out, `listProjects` before
   retrying (duplicates are the common failure).
2. **Import (1 call):**
   ```bash
   .venv/Scripts/python.exe -I ".claude/skills/edo-first-cut/scripts/import_media.py" "<reel>" --project <projectId> --mount "<mountDir>"
   ```
   VO + every approved asset in one `addMediaToKino`, ids and sizes into `06-cut/kino.json`. Re-runs import only new
   files. Videos must already be H.264 30 fps (visual-hunt conforms them; HEVC decodes badly in Kino).
3. **Generate (0 calls):**
   ```bash
   node ".claude/skills/edo-first-cut/scripts/build_kino.mjs" "<reel>"   # --kit to refresh kit files, --style=edo for the old pack
   ```
   It prints pacing against the mode's band and lists placeholders. Kino syncs the mount automatically.
   - **The pack** (`kit/kino-template/styles/README.md`) comes from `06-cut/kino.json` `"style"`: `metro`
     (default), `editorial` or `edo` (the old kit). Metro reel settings go under `"metro"`: `enemy`, `reflect`,
     `title`, `logos`.
   - **The theme** (editorial only) comes from `"theme"`: `humbl` (default) or `agi`. The build writes the mount's one-line
     `editorial/style.ts`.
   - **`"look"`** is a grade: `color` by default, `lowkey`, `none`, or `mono` only on request. `"dots"` above 0 turns
     the AGI dot screen on.
   - **On a pack switch,** re-run `phrases.py`, then run the build with `--kit` once.
   - **edo pack extras.** A gfx shot with `gfx.file` draws a reel page (`06-cut/<file>.tsx`, mounted as `/reel/<file>.tsx`);
     the edo kit keeps the page names those files import (`FONT`, `PAPER`, `INK`, `RED`, `NIGHT`, `Page`, `Pawn`, `Stat`
     with `size`/`color`/`suffix`/`text`). Subtitles per shot: a shot's `"cap"` is `"hide"`, `"low"` (top 70%, inside
     the y 0.60–0.80 band motion inserts keep free), a number (y centre) or a style object; kino.json `"caps":
     {"motion": "low", "<kind>": …}` sets defaults. A phrase crossing a cut jumps at the cut. A built motion insert
     (`"motion": true`) gets no grade and no push.
4. **Check (1–2 calls):** one `projectScreenshot` with up to 10 times (hook, reveal, a money beat, a receipt, the pivot,
   the CTA). If `mountStatus.error` is set, fix the reported file. Optional: `getEffectiveTranscript {format:"json"}`
   should read as the VO only (a receipt clip with audio shows up there, and should).
5. **Review** in `CUT-REVIEW.md`: per still, does it match the shot's want, is the face/subject clear of the caption
   band, is anything blown or crushed? Fix the reel's files (shotlist `asset.crop {cx, cy, z}`, `dim`, `push`, a
   different asset), rebuild (0 calls), and take one more screenshot sheet only for what changed.
6. Tell the user it's ready to watch in Kino, with the project link `https://kino.ai/?project=<id>`. Their notes come
   back as Kino comments (`timelineGet` shows them) or in chat.

## What the generator does (so you know what to change where)
| Look | Where it comes from | Change it in |
|---|---|---|
| Cut points and shot lengths | `shotlist.json` t0/t1 (plan_shots) | re-run plan_shots, or edit t0/t1 |
| Push on every shot (×1.05 edo / ×1.06 editorial, every third drifts out) | generator | edo: `push` per shot (0 = locked off); editorial: `pushDir` 1 / -1 / 0 |
| Grade on footage | edo: generator `GRADE` (low-key: exposure −0.29, contrast 1.08, sat 0.7). Editorial: `styles/editorial/style.ts` `GRADES.color` (exposure −0.06, contrast 1.07, highlights −0.12, sat 0.9) | per reel: `kino.json` `look`/`grade`; per shot: `look`, `grade`, `dim` (editorial `mono` {lo, hi, g} only for B&W opt-in) |
| Speaker shallow-focus falloff (editorial) | `shot.focus {focus: [x, y], fw, fh, inner, soft, dark}` in source fractions | shotlist |
| Quote name tag and the quote's own words (editorial) | `shot.quote {name, detail, words: [[text, reelSec]], serif, red}` or a sidecar `<clip>.json` | shotlist |
| Graphics page (editorial menu: LogoRow, LineChart, ReceiptPrint, SliceCircle, IconCards, MontageGrid, TilePunch, PortraitQuote, SplitBar, CountPage) | `kind: "gfx", gfx: {use, props}`; props in reel seconds, asset paths, `words: "vo"` | shotlist; components in `styles/editorial/gfx.tsx`, menu in `MENU.md` |
| Crop/reframe (faces, removing bugs/logos) | `asset.crop {cx, cy, z}` in source pixels | shotlist |
| Clip in-point | `asset.in` (seconds in the source) | shotlist |
| Receipt clips with their own audio | `asset.audio: true` | shotlist |
| Pivot: edo = black slate. Editorial `Pivot`: HUMBL = a glitch-in on the dark slab with a blue glow, the line in glass pills, its last word (or `punch`) slammed in as the iridescent serif; AGI = paper and a red punch. | `kind: "slate"` (+ `punch: "<word>"`) | shotlist |
| Page receipts | `LiftOut` (chosen look): consecutive shots of one page merge into one Lift-out; the marker lands when the VO says the phrase; pages without a captured sentence fall back to plain | `kino.json` `receiptLook` (`"plain"` to opt out), `asset.sentence` / `asset.phrase` to override, `kit/kino-template/edo/receipts.tsx` + `tokens.ts` `LIFTOUT` |
| Money count, year stamp, coined title, wordmark | `07-captions/type-events.json` → edo kit `Stat`, `YearStamp`, `CoinedTitle`, `WhiteMark`; editorial `Count`, `SerifWord`, `Punch`, `LogoRow`, `StrikeWord` | edo-captions |
| Subtitles | `07-captions/captions.kino.json` → edo `MinimalCaptions`; editorial `EditorialCaptions` (FilmLine, reflowed around counts, quotes, the pivot and word pages) | edo-captions |
| Grain over everything (+ vignette on footage; dot screen only if `dots` > 0 in editorial) | kit `Finish` | `kit/kino-template/edo/kit.tsx`, `styles/editorial/kit.tsx` |
Transitions: hard cuts everywhere (edo measured). The only extras are a fade to black over the last ~0.4 s and, if a
beat asks for it, a 4–6 frame whip or blur-in on big type, authored in the kit, not as a habit.

## Pacing check
`metrics.json` must sit in the mode's band (style-bible §3): case file 75–97 cuts/min, median 0.43–0.68 s;
investigation 47–70 cuts/min, median 0.73–0.85 s. If not:
- Too slow: re-run `plan_shots.py --force` (it self-calibrates), or split long literal shots into 2–3 re-crops.
- Too fast: merge flash shots outside lists; give receipts 2–3 re-crops instead of 5.
- Holds feel dead: a hold needs motion (push, a type event, or a re-crop at the next word onset).
Then re-check by eye: rhythm numbers can pass while one beat still drags.

## Roadblocks
| Problem | Fix |
|---|---|
| Kino MCP missing in this session | `edo-shared/scripts/kino.py` (same endpoint); ask the user to open Kino if `ping` fails |
| "Weekly MCP tool-call limit reached" | stop Kino calls; the generator still writes the mount (Kino picks it up when opened); review by rendering locally with the docu-reel engine or wait for the reset |
| A clip renders black | two overlapping videos with effects, or HEVC: conform to H.264, and don't stack effect chains |
| Screenshot times out or is black after a restart | retry once; check with `projectProfile` |
| Someone hand-edited App.tsx in Kino | the next build overwrites it: move their change into the reel's files first (ask), log it |
| Audio from b-roll leaks | the generator mutes every clip unless `asset.audio` is true; check the asset flag |
