---
name: docu-reel
description: Make a finished 16:9 documentary/explainer video end to end in the fast "insider story" style of @metromedia.house (VC/tech founder stories, ~3.1 words/s voiceover, a new picture every 0.4–1 s, word-by-word kinetic captions scaled by meaning, archival "receipts" + stock + paper-canvas/UI motion graphics, matte grade, −14 LUFS), rendered with Remotion; plus an `edo` style pack for the @edo.growth 4:3 "case file" look (small mid-frame subtitles with one boxed word, counting money figures over dimmed film clips, headline receipts, black pivot slates, CTA close). Covers script, ElevenLabs voice with word timings, word→visual storyboard planning, sourcing (yt-dlp receipts with per-clip approval, manual Artlist shot list + indexing, Pexels/Pixabay/Commons/Internet Archive/NASA), cut-outs, render, QA and mastering. Use whenever the user asks for a documentary/explainer reel, a "Metromedia-style" or "founder story" video, a tech/VC/startup explainer, an "XR in India"-type video, an "edo-style" / "@edo.growth-style" / "PayPal Mafia-style" reel, or hands over a script/topic and wants the edited video, even without naming this skill.
---

# docu-reel

A Remotion engine plus planning rules reverse-engineered from the top 8 @metromedia.house reels. `STYLE.md` is the
measured spec; `references/craft-rules.md` is what makes a cut feel finished (rhythm swing, cut offsets, zoom ceiling,
seams, reading time, mix), checked by the machine critic against `study/critic/BASELINE.md`; the other `references/`
files are the how-to. Evidence (report, beat sheets, transcripts, top-10 teardown, measured baseline, resource
tracker `study/RESOURCES.md`): `.\study\`. Don't re-derive the style; change STYLE.md if the user
changes taste, and log each verdict the user gives into craft-rules.md.

**Look choice (user, 2026-10-23):** for animated, motion-graphics sections the user rates the separate `motionmaxxing`
skill (`~/.claude/skills/motionmaxxing`) above this Metromedia look. They said it is "better than metro media", "but we can
[keep] metro media as an option". So:
- When a video, or a section of one, is mainly animation (objects, icons, type, numbers), offer motionmaxxing first and keep
  this look as the option.
- Footage-and-receipt cuts stay here.
- The test that won is in `mm/_test-atoms/film` (its NOTE.md has the gates).
- On Windows motionmaxxing needs `CHROME_PATH`, and its Python scripts run with the docu-reel-py venv (`-I`).

## Where things live (Windows; paths over 260 chars break Chrome and whisper, so stay under these)
- Engine (work here): `.\engine` — `src/` Remotion components, `tools/` pipeline scripts,
  `public/projects/<slug>/` one folder per video, `out/` renders.
- Python env (WhisperX, rembg/BiRefNet on CUDA, librosa, PySceneDetect, shot-scraper): `the repo's .venv`.
  Run Python with `-I` from the engine folder: `../.venv/Scripts/python.exe -I tools/<x>.py`.
  Keep `onnxruntime-gpu==1.22.0` (the CUDA 12 build): newer builds need CUDA 13, which this driver lacks, and silently
  run on the CPU. WhisperX can pull in the CPU-only `onnxruntime` over it; if cut-outs get slow, uninstall both and
  reinstall `onnxruntime-gpu==1.22.0`.
- Render with `--concurrency=2` when a GPU job (matte, WhisperX) is running, or Chrome runs out of memory.
- whisper.cpp fallback (optional, install it yourself): `%USERPROFILE%	oolswhisper-cpp` (run from a short working dir).
- Keys are environment variables set by the user: `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, optional
  `PEXELS_API_KEY`, `PIXABAY_API_KEY`. Never ask the user to paste keys into chat; tell them to `setx` them.
- Disk: C: runs nearly full. Remotion copies all of `public/` into a temp bundle per render, so never keep raw masters
  there; check `df -h /c` before a full render (needs ~2 GB).
- Licence: Remotion is free for individuals and companies of ≤ 3 people; 4+ need a Company License (contractors count
  from v5.0). Remind the user once per project if QWR's headcount is unconfirmed; HyperFrames (Apache-2.0) is the
  fallback engine.

## Compute rules
- **Do only what was asked**; no alternate cuts unless requested.
- **Check with stills, not renders.** `npx remotion still src/index.ts Reel out/f.png --props='{"slug":"<slug>"}' --frame=<n> --scale=0.5`
  at the frames in question; one draft render (`node tools/finish.mjs <slug> --draft`), one final.
- **Fix the root cause in the engine** (`src/`) once, not per project. Typecheck with `npx tsc --noEmit`.
- **Never skip:** the fact check, the user's approval of receipts, the QA table, the loudness master.

## Workflow
1. **Brief.** Topic, angle, target length (default 75–90 s), CTA or none. Create `public/projects/<slug>/`.
2. **Script** → `script.txt` following `references/script.md` (hook formula, name reveal, dated story, turn, key quote,
   mirrored close). Word budget = 3.1 × (seconds − 3 − insert seconds). Fact-check every number/date/quote into
   `FACTS.md`. Show the script to the user before voicing.
3. **Receipts first** (they are ~46 % of screen time and need approval): for the hook film/icon, the key quote and the
   proof clips, run `node tools/receipts.mjs <slug> find "<query>"`, pick candidates, present them with in/out times and
   why (`find --cc` limits YouTube to Creative Commons uploads). Download only approved ones:
   `get <url> <from>-<to> <name> [--audio]` (`--audio` for source-audio inserts).
   Put approved inserts into `script.txt` as `[INSERT receipts/<name>.mp4 <from>-<to>]` (times inside the clip file).
4. **Voice**: `node tools/tts.mjs <slug>` → `voice.mp3`, `words.json`, `inserts.json` (paced to ~3.1 w/s, gaps ≤ 0.12 s).
   **Voice made elsewhere** (Artlist AI voice at toolkit.artlist.io = Eleven v3 inside Artlist, the user's mic, any
   TTS): `node tools/voice-from-file.mjs <slug> <file>` gives the same three outputs. It trims dead air,
   force-aligns the known script (`tools/align_known.py`, one entry per script word so build indices hold), cuts every
   pause > 0.3 s to 0.12 s at word boundaries (works through room tone), paces toward 3.1 w/s and splices the insert
   holes. Artlist TTS that worked: voice "Gloom", American accent, Stability default, Effect "Pro Studio", tone tags
   like `[serious]` / `[whispers]` in the text. Its prompt box is a contenteditable DIV: click it, then type.
   **Through the Artlist MCP** (no ElevenLabs key needed): `list_voices` (query "Gloom") → `get_generation_cost`
   (a 13-word line cost 20 credits) → `generate_voiceover` with settings `{accent: 'American', voiceEffect:
   'PRO_STUDIO'}` and tone tags in the text (write numbers the way they're said: "GTA six", captions keep "GTA VI") →
   `download_generation` → curl the link to `voice_raw.mp3` → `voice-from-file.mjs` as above (`--wps 3.3` for hooks).
   **Always ask the user which voice, with options.** Artlist MCP voice first and recommended (they pick it ~95% of
   the time); the two below are backups, only when chosen.
   **Backup / no credits?** `node tools/scratch-voice.mjs <slug>` (voice `bm_george`, the user's pick) makes a free local Kokoro take (no
   credits, ~real time on CPU) and runs it through `voice-from-file.mjs`, so the animatic gets real word timings and
   audible pacing. It writes a `voice.scratch` marker and refuses to overwrite a real take without `--force`. Swap in
   the real VO before the final. Silent fallback: `node tools/estimate-words.mjs <slug>` (estimated timings). Either
   way, re-run `build.mjs` after the real voice and everything re-times.
5. **Concept → animatic** (works before any voice or footage exists). Pick the **style pack** first
   (`--style metromedia` default, `xr` for the user's own reel look, or `edo` for the @edo.growth 4:3 case-file look —
   see **Style packs** below, edo changes the library, format and QA targets): it sets every font, colour and entrance in
   captions and graphics together — one type system per video (craft-rules §5). A new reference look → a new pack:
   `…/python.exe -I tools/style-learn.py <reel.mp4 | frames/> --id <name>` measures its canvas, accents and grade.
   `node tools/concept.mjs <slug> [--style xr]` splits the script
   into beats, scores each one against the 69 house templates in `templates/library.json` (T01–T32 measured from the
   Metromedia reels, T33–T69 faceless/explainer beats; triggers, position, cues:
   money, places, years, names, parallel contrast pairs, hook callbacks, CTA) and writes `BEATS.md`, `beats.json`, a
   placeholder `plan.json` (or `plan.draft.json`) and **`build.draft.mjs`**: one `tools/templates.mjs` macro per beat
   with what the words already give (name indices, the number + scale, the map centroid, both sides of a versus, the
   CTA keyword), literal beats cut to an uneven rhythm. Weak beats come back as `LITERAL` (plain illustrated line).
   After changing concept.mjs or the library, `node tools/concept.check.mjs` must still pass. Then give each template
   beat its animation style with `node tools/motion.mjs plan <slug> --tone …` (see **Motion styles** below).
   Read BEATS.md like an editor: confirm or swap templates, fill the TODOs, copy the draft to `build.mjs`. Run it; its
   `lint` WARNs are the editorial calls left (usually: which payoff gets the 5–7 s hold). Render the animatic
   (`npx remotion render src/index.ts Reel out/<slug>_animatic.mp4 --props='{"slug":"<slug>"}' --scale=0.25
   --concurrency=2`), then `…/python.exe -I tools/storyboard_sheet.py <slug> out/<slug>_animatic.mp4` (storyboard.jpg +
   .html, one frame per shot) and show it to the user — the first approval checkpoint. Then write `plan.md` (asset route per shot per `references/word-to-visual.md`
   + `references/patterns.md`), `needs.json`, run `node tools/artlist.mjs <slug> shotlist`, and show plan + list.
   Free stock: `node tools/stock.mjs` searches Mixkit, Pexels, Pixabay, Commons, Internet Archive and NASA (thumbs
   for all); `…/python.exe -I tools/stock-rank.py <candidates.json | folder> "<what the beat needs>"` CLIP-ranks
   candidates (or a folder of Artlist downloads) by what is in the picture.
6. **Sourcing**: choose every picture with the **stock-picker** skill first (entity + world sheets, the per-span
   decision tree, the 0–2 × 8 rubric, the banned list, audition before use — downloaded ≠ used); then fetch per
   `references/sourcing.md`: Artlist clips downloaded (by the user, or by Claude in the user's Chrome
   only if the user explicitly accepts the licence's no-automation clause — see sourcing.md), with every pick recorded
   in `artlist/picks.json` (shot id → Artlist clip id; `AM` music, `AS_<name>` SFX). Two MCPs:
   - **artlist-stock** (local, `tools/artlist-mcp/server.mjs`, registered at user scope) for stock footage:
     `stock_needs` (each shot's state + search link + clip page) → `stock_pick` (clip link → shot) → a person clicks
     Download → HD → `stock_ingest` (conforms to `artlist/<id>.c.mp4`, copies music/SFX, rewrites `ARTLIST_CREDITS.md`,
     reports stalled downloads) → `stock_scan` (frame strip + suggested trim) → `stock_check` (length, letterbox) →
     `stock_quota` (~100/day). It never searches or downloads itself. CLI equivalent: `node tools/artlist-ingest.mjs
     <slug> [--watch]`. Downloads is only the inbox: ingest moves every Artlist master into
     `docu-reel/stock-library/artlist/{footage,music,sfx}` under its Artlist name, and `INDEX.md` there lists which
     project shot uses each file. Never put masters in `public/`: Remotion copies all of it into a temp bundle on every
     render, so masters there can fill the disk.
   - **Artlist official** (claude.ai custom connector `https://mcp.artlist.io/mcp`, beta, credits) for music + SFX
     catalog search, voiceovers (Eleven v3 voices, e.g. Gloom), AI music, AI images and AI video. No stock footage.
   SFX order: Artlist (official MCP `search_sfx` → download under the plan) → **Openverse** when Artlist lacks the
   exact sound: `node tools/openverse.mjs <slug> search "<sound>" [--max 4]`, then `get <#> <name>` → `sfx/<name>.wav`
   with a sidecar and a CREDITS.md line. It's free and keyless (20 requests/min, 200/day) and filtered to CC0, PDM and
   CC BY; BY needs the credit in the post caption. Listen or inspect the waveform before use: titles lie.
   Set each clip's `trim` from `stock_scan` (where the action is, not a blank first second); fill gaps with
   `stock.mjs`; cut-outs with `tools/cutout.py`; subject mattes for text-behind-subject with `tools/matte.py`
   (`--model birefnet-portrait` for people, ~4 s/frame, keep clips 1–3 s); screenshots with shot-scraper.
   Look at every asset's contact sheet.
7. **Storyboard**: write `storyboard.json` (schema in `src/types.ts`; `words` from words.json, `inserts` from
   inserts.json, shots snapped to word onsets, phrases with layouts/emphasis, music with drops, sfx). Write a
   `build.mjs` in the project folder that generates it; the reference is `public/projects/gta-world-model/build.mjs`
   (asset ids resolve to real files or labelled placeholders, inserts get their own aligned captions, it prints shot
   count / median shot so pacing can be checked before rendering — aim for ~1 shot per 2–3 words, median < 1 s).
   Copy its three late passes: **contrast** (samples the footage under each caption: all-bright → charcoal ink,
   bright/busy → `phrase.scrim`, a soft radial backdrop; report in `contrast.txt`), **SFX on cuts** (whoosh on
   whip/zoom-blur/push, glitch on glitch/pixelate/grid, impact on slates and the music slam-back, each placed so its
   peak lands on the cut) and **music offset** (`music.trim` chosen so the track's loudest entry lands on the
   slam-back after the key-quote silence; find it with `ebur128` short-term loudness).
   Plan to `references/craft-rules.md` §1–5 before rendering: shot lengths that swing (CV 0.85–1.1) with one 5–7 s
   hold, card holds ≥ 0.75 × (0.5 + 0.3 s/word), a non-empty first frame on every shot. The build imports
   `tools/plan-kit.mjs` (see the GTA build): `cutAt(words, i)` for shot starts (picture leads the word by 1–3 f),
   `holdFor(n)`, `sfxTakes([...])` to rotate 2–3 takes per sound (Artlist, or `tools/make_sfx.py --out
   public/projects/<slug>/sfx --all --takes 3`), `loudness()` + `bedDb()` to set the music by measurement (17 LU under
   the voice while ducked), `clampZoom(shots)` (×1.15) and `autoDips(shots)` (white page → footage), and `lint(sb)` at
   the end, which prints the craft-rule table and WARN lines; fix the WARNs before rendering (also
   `node tools/plan-kit.mjs <storyboard.json>`). Engine features to use: `music.voiceDuck {db: -5}` (keyed from the
   words), `inserts[].pre/post` (J/L cuts, 0.2 / 0.25 s; only on the first/last segment of a split quote), shot
   `preroll` (defaults: paper/mosaic 4 f, split/card/tilt-wall/inset 3 f), sub-frame motion blur on whip / zoom-blur /
   push-through / shrink (automatic; `motionBlur: false` to skip a heavy shot), `transition: 'dip'`, word style
   `slam: true` for a punch word (1.9× → 1× in 4 f, one shake, then still; pair with an impact), `split.gap` (a black
   gutter that opens between two panes — a literal "gap" and a dark pocket for the caption), card `chat` (a generic
   prompt box). For a real product on screen (ChatGPT, an app, a site): Artlist green-screen phone / laptop stock + the
   product's public screen redrawn as a PNG (see `public/projects/gta-hook/make_ui.py`; no logos) →
   `…/python.exe -I tools/screen_replace.py <clip> <ui.png> <out.mp4> --from s --to s` (tracks the 4 corners per frame,
   keys + despills, hands stay on top). chatgpt.com sits behind a Cloudflare check: never work around it. **Hooks** (first 5 s of the 8 refs: 2–12 shots, median 0.40–2.5 s, usually one
   shot ≥ 1.3 s; the user's verdicts on `public/projects/gta-hook/` and memory "hook-taste"): readable beats crazy — about
   7 strong shots at 0.7–2 s, not 4-frame flashes; phrases of 1–3 words held until the next; a breather from the voice
   (`voice-from-file.mjs … --hold 5:0.3,7:0.8` keeps a pause after the 5th/7th word) under a music drop, with a long
   riser born inside the silence so it reads as tension, not dead air; a 1.5–2 s payoff on the slam word. Type logic:
   size by meaning, captions beside an object never on its screen, words flanking a split's divider ("That | gap").
   `overlays[].blend: 'screen'` drops clips shot on black (glass, sparks) over any shot. Fast-tempo kit (vibe-01 v3):
   `camera.steps` now step-zoom any shot, cards and graphics included (a cut-in, exempt from clampZoom); card `flows`
   takes `tempo` (3–4 = arcs land in ~0.4 s), `stepped` (arcs switch off on ones/twos), `routes[].name/label` (stamped
   city names); `finish.grainPages` puts grain on pages too; `voice-from-file.mjs --max-tempo 1.3` for 3.9 w/s hooks.
   Built clips (`…/python.exe -I tools/<x>.py <out.mp4>`): `code_wall.py` (code racing up, a line typing, step-zoom onto
   it), `stamp_chip.py` (a rubber stamp slams onto a gold chip, which multiplies in hard steps), `glyph_assemble.py`. The full-reel lint rules (5–7 s
   hold, CV, words/s with breathers) don't apply to a hook.
8. **Check stills** at the hook, each pattern type and the close; fix; then `node tools/finish.mjs <slug> --draft`.
9. **QA + machine critic** (edo: add `--style edo` to both qa.mjs and report.py): `node tools/qa.mjs out/<slug>_draft.mp4 public/projects/<slug>/words.json` (pacing, rhythm
   CV, longest hold, wps, loudness, true peak, brightness, black/frozen/silent stretches), then the critic:
   `…/python.exe -I tools/critic/analyze.py out/<slug>_draft.mp4 --name <slug> --words public/projects/<slug>/words.json --storyboard public/projects/<slug>/storyboard.json --clip`
   and `…/python.exe -I tools/critic/report.py <slug> --storyboard public/projects/<slug>/storyboard.json`. It
   compares the cut with the measured baseline and writes `out/critic/<slug>_report.md` (ranked seams, zooms,
   unreadable cards, frozen shots, picture↔words mismatches by CLIP, audio jumps) plus frame strips at the worst cuts.
   Look at the strips, fix the P0s at the root (build.mjs or engine), then a roast pass: a fresh sub-agent gets the
   plan, contact sheet, critic report and strips and names the worst 5 with timecodes. Max 3 fix passes. Also look at
   the contact sheet like a viewer: hook lands in 2 s, every number has a receipt, captions readable on a phone.
10. **Final**: `node tools/finish.mjs <slug>` (full render + −14 LUFS master) → `out/<slug>.mp4`; run QA again; give the
    user the file, `CREDITS.md`, `RECEIPTS.md` and the IG caption.

## Style packs
One video = one pack (`storyboard.style`, `src/style/packs.ts`). Each pack is a measured reference body of work.
| Pack | Reference | Format | Spec | Templates | Critic / QA |
|---|---|---|---|---|---|
| `metromedia` (default) | 8 @metromedia.house reels | 16:9 1920×1080, 25 fps | `STYLE.md`, `references/script.md` | `templates/library.json` T01–T69, `tools/templates.mjs` (`T.*`) | default baseline |
| `xr` | the user's XR reel | 16:9 | packs.ts comment | Metromedia library, XR type | default baseline |
| `edo` | 5 @edo.growth 4:3 "case file" reels (study `study/edo/`) | 4:3 1440×1080, 30 fps | `STYLE-edo.md`, `references/edo-script.md` | `templates/edo.json` E01–E11, `tools/templates-edo.mjs` (`E.*`) | `qa.mjs … --style edo`, `report.py … --style edo` |

**Making an edo video** (same 10 steps; what differs):
- Script by `references/edo-script.md`: a concrete ironic hook (no superlative/pop-culture twin), dated story dense
  with numbers, a pivot line on its own ("And this is where it gets crazy."), an irony callback, and ALWAYS a CTA close
  (share prompt or binary comment question). 190–270 words at 2.9–3.1 w/s; the hook gap-free.
- Receipts are the backbone: a headline / post / filing for every number (`E.receipt`), plus famous-film scenes as
  metaphors under literal lines (same per-clip approval rule as Metromedia receipts).
- `node tools/concept.mjs <slug> --style edo` → edo library, `build.draft.mjs` with `edoKit` and `E.*` calls, 1440×1080
  at 30 fps, no end card (the CTA holds over the anchor picture to the last frame). Pack defaults set the low-key
  grade (gain 0.82, lift 6), grain, vignette and caption timing; don't add a `finish` block unless the user asks.
- Captions are subtitles, not kinetic type: `K.sub(from, to)` = ≤ 9 words a phrase, mid-frame, words fading up in
  place, one name / payoff word boxed white (auto; `key: [i, j]` to choose, `key: false` for none). Big type only via
  `E.stat` (money counts up, unit in italic, plate dims, survives the next cut), `E.year`, `E.title`, `E.strike`,
  `E.logo`. Never Metromedia XL flanks or stacks, serif or condensed caps in an edo video.
- Lint/QA/critic bands come from `study/edo/critic/BASELINE.md`: median shot 0.47–0.85 s, CV 0.6–1.0, longest hold
  2.8–6 s, brightness ≈ 40–75, short VO breathers allowed (≤ 3 s), black pivot slates allowed.
- **Vertical edo** (first test: `public/projects/flam/`, 1080×1920 30 fps): `edoKit({vertical: true, keys: 'names'})`
  puts subtitles at 0.6 height wrapped at 74 % width and moves counts up/down between cuts; set `width: 1080,
  height: 1920` in the storyboard. Per-picture camera: a media object may carry `cam` — punch in (~×1.55, y +17 %)
  above burned-in captions of a vertical interview; `fit: 'contain'` + `cam` ×1.2–1.45 for 16:9 pages on black
  (product demos, news chyrons); `E.line(b, {y})` moves a subtitle off a chyron. `receipts.mjs get … --fps 30` keeps
  portrait sources portrait; Artlist "Vertical" clips ingest at 1080×1920.
- Engine features added for edo, usable by any pack: `phrase.stat`, `phrase.dim`, `phrase.pill`, layout
  `center.wrap`, word `box` / `strike`, `finish.gain` / `finish.ceiling`, full-frame inverted-highlight receipts.

**Vertical Metromedia** (Flam v3, `public/projects/flam/build.mjs`, the user's pick over vertical edo): Metromedia
pack at 1080×1920@30, Heros Bold captions `center` + `wrap: 0.84` (M floor, keywords L/XL, `captionEase {reflow:
false, shadow: false, drift: 0}`), kept between y 0.12 and 0.8 (the Reels UI covers the bottom); Artlist vertical
metaphor stock graded with an Artlist LUT baked in by ffmpeg (`lut3d`, → `artlist/*.g.mp4`; the finish then only adds
grain/vignette, saturation ~0.96); 16:9 receipts as `camera.pan`; white plates (maps, 3D cities, app UI) get
`look.bright` 0.5–0.7. Every company / founder mention is a **`kind: 'mograph'`** shot (`src/shots/Mograph.tsx`):
layers `img` (logo, cut-out; `tint` recolours it — a black silhouette, white ghosts), `text` (Heros Bold, `stroke`
outline), `disc`, `ring`, `bar`, each with `enter` slam/pop/rise/drop/wipe/scale/fade, `moves`, `push`, `flicker`,
and `echo` (ghost copies stepping out by the logo's own height = the repeat-poster stack), over a stock plate (`bg`,
`bgCamera`, `bgLook`) or a flat `color`. Patterns that worked: two logos slamming on their own spoken words (the logo
IS the caption — leave those words uncaptioned and end the previous phrase at the cut with `until`); an unnamed
founder as a black silhouette with a white rim, then on the name a hot disc + the cut-out rising in colour + the name
in giant type behind; both logos struck through by a red bar on "skipped"; the brand logo flickering out on "stealth";
founder + logo as the held end frame. Stats in non-edo packs use the pack's number face (`stat.color` green money).

**Learning another reference account** (how edo was built, ~1 h): rank its reels by views in the browser (logged
out), `yt-dlp` the top 12 into `study/<id>/reels/`, then from the engine folder `tools/align.py` (WhisperX words) +
`tools/critic/analyze.py --clip` per reel, `tools/critic/shotsheet.py` (one numbered frame per shot + words) and
`tools/critic/baseline.py <refs-dir> --refs …` (p10/median/p90). Beat sheets per reel (study/beats format), then a
pack in packs.ts, a template library + macros, lint/QA bands, and `report.py` STYLE_REFS.

## Motion styles
Every template in `templates/library.json` carries `motion.picks`: an **A** (restrained) and a **B** (bold) animation
style from github.com/yihui-dev/awesome-opus5-5-videos, each with why it fits, what it looks like, a prompt written for
the active pack and tense / rapid / calm knobs. Overview and how to pick per video: `templates/MOTION_STYLES.md`.
- Plan: `node tools/motion.mjs plan <slug> --tone tense|rapid|calm [--pack xr]` → `MOTION_PLAN.md` + `motion_plan.json`
  (A per beat, B when A's style was used in the last 15 s; flags beats where both were — never repeat a device within a
  segment). One beat: `node tools/motion.mjs prompt T20 --pick A --tone tense --data '{"VALUE":"…"}'`; the prompt carries
  the timing learned from the Metromedia reels and the kit assets to use. Tempo per film: GTA-like = tense, vibe-code =
  rapid, explainers = calm.
- Assets: `node tools/motion-kit.mjs plan <slug>` (or `use <slug> --style <id> --icons a,b --text "…"`) copies the
  styles' textures, overlays, Lucide icons and Artlist SFX from `kit/` (outside `public/`) into
  `public/projects/<slug>/kit/` with a CREDITS.md; `icon <word>` searches icons; `logo` / `flag` fetch on demand.
  Human-made or licensed only: no AI-generated assets, never automate artlist.io (SFX come via the official Artlist MCP).
- Score: `…/python.exe -I tools/motion-learn.py score out/<beat>.mp4 --template T## [--start s --end s] --tone …`
  compares a motion beat with the learned house band (aim ≥ 80 % inside; a deliberate grade may stay outside). `learn`
  re-learns `templates/motion_learned.json` after new reels or skeletons; `ref <clip> --style <id>` measures a repo
  video's own timing.
- Styles are prompts until built: only the ones `MOTION_STYLES.md` marks as having a component render out of the box.

## Brand layer
If `BRAND.md` exists in this skill folder, its fonts, colours, end card and devices override the Metromedia defaults
(keep the pacing, caption timing, word→visual logic and finish numbers). The end card logo is always the user's own
(never Metromedia's mark).

## Engine gaps
Patterns the engine can't build yet are listed at the end of `references/patterns.md` with priorities. When a plan needs
one, either build it in `src/` (preferred for P1) or substitute the nearest supported pattern and say so.
To borrow a design for a new effect (text effects, stat cards, AI-UI mocks, backdrops), see
`references/ui-motion-sources.md`: Remotion-native packs first, then MIT web components (Kokonut UI) ported to
frame-driven code. Never use runtime Motion/CSS animation in a render.
