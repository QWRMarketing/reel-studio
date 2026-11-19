# Who does what: Claude, Kino, local models, the user

The machine has four kinds of worker. Each block gives every task to the worker that is best at it and only that
worker. When a task drifts to the wrong one (Claude eyeballing 400 frames, Kino asked to write the story, a person
asked to retype timings), quality drops and cost rises.

## The workers and how they think

| Worker | What it is | What it knows (its context) | Strong at | Weak at / costs |
|---|---|---|---|---|
| **Claude** (Claude Code, this session) | A language-and-reasoning model with tools: web search/fetch, shell, file edit, Python/Node, image reading | The story: brief, facts, script, style bible, contracts, LOG. Only what is in files or in this chat; nothing persists between sessions unless written to `reels/<slug>/` | Research and source-checking, angle/opinion/structure, writing in a voice, planning shots as *ideas*, metaphor choice, writing code (Remotion TSX, generators, scripts), reading contact sheets, reviewing a cut against rules | Watching long video (sees only frames it is shown), exact timing by eye, remembering across sessions, big tool outputs (a 60k-char timeline eats context), being deterministic (put repeatable logic in scripts) |
| **Kino** (kino.ai desktop, MCP at 127.0.0.1:45680) | A Remotion-based editor with a media library and its own AI analysis | The media: every imported file's transcript, people/faces, visual descriptions, highlights; the timeline as code; renders | Holding and analysing footage (transcripts, faces, `getMediaDescription`), semantic search over *your* library (`visualSemanticSearch`, `transcriptSemanticSearch`), Are.na 2.5M-image + Moving Image Archive search (`searchArenaCorpus`, `searchMoods`), whole-video YouTube download + analysis, frame sampling (`lookAtFrames`), batch screening with calibrated probabilities (`decisionTool`), live preview the user can scrub and tweak, `compareToReference`, render/export | **100 MCP calls a week on the Free plan** (shared), async analysis (wait for it), no time-range download, no stock-site search, text/captions only as code, no loudness tools, some calls time out with unknown outcome |
| **Local models** (on this PC, RTX 4060) | WhisperX large-v3, CLIP ViT-B/32, OpenCV YuNet faces, PySceneDetect, rembg BiRefNet, ffmpeg | Nothing until given a file | Word timestamps (±30 ms), picture↔word similarity scores, face/person counts, cut detection, blur/resolution checks, cut-outs, loudness, frame extraction — fast, free, repeatable, unlimited | No judgement or taste; numbers words and names can mis-align (check them); CLIP is a weak semantic judge (use as a filter, not a decider) |
| **The user** | Creative director | Taste, the brand, what is legal/comfortable to publish, their own voice | Approving topic and script, choosing real clips, final look, recording the voice-over | Time: give them a TL;DR and 2–3 options, never a wall of text |

## Principle: route by what the task needs to *know*

- Needs the **story** (why this shot, what this line means, is this fact true) → Claude.
- Needs the **media's contents** (where in this 40-minute interview does he say "turbocharge", which clips show one
  person in a dark room, what is on screen at 12.4 s) → Kino's analysis if the media is in Kino; else local models
  (WhisperX transcript of the downloaded section, YuNet, frame strips) and Claude reading the frames.
- Needs a **number** (timing, count, size, loudness, pace) → a local script. Never estimate by eye.
- Needs **taste or permission** → the user, with a TL;DR.

## Task routing, stage by stage

| Stage | Claude | Kino | Local models / scripts | User |
|---|---|---|---|---|
| 1 Topic | Find and score angles, deep research, FACTS.md, TL;DR brief | — (0 calls) | `scout.py` signals: news counts, Wikipedia pageview spikes, HN | Pick one topic |
| 2 Script | Hypothesis, opinion, framework, hook/structure/CTA, beats.json | — | `lint_script.py` (pace, sentence length, numbers, banned lines) | Approve script |
| 3 Voice | Direction notes (stress, pauses), fix mis-aligned number words | optional: `fal` ElevenLabs TTS (costs money + calls) | WhisperX word timings, `vo_check.py` (w/s, gaps) | Record VO (preferred) or approve TTS take |
| 4 Visuals | Shot ideas per beat (literal/metaphor/receipt), search queries, picks from contact sheets | `searchArenaCorpus` / `searchMoods` for abstract metaphors and archive film (1 call each); `visualSemanticSearch` to reuse footage already in your library; `decisionTool` to screen >30 candidates in one call | `stock.mjs`, `destockd.mjs`, `archive.mjs`, `openverse.mjs`, Commons; `asset_gate.py` (res, faces, blur, CLIP fit); contact sheets | Veto anything off-brand |
| 5 Receipts | Find the exact line/headline, pin in/out from subtitles, write why it proves the fact | `downloadYouTubeVideo` only when one source feeds many moments (then search it with `transcriptSemanticSearch`); `youtubeResearch` when local search fails | `yt-dlp --download-sections` (only the seconds needed), auto-subs grep, `shot-scraper` for headlines, Wayback | Approve each clip |
| 6 First cut | `plan_cut.py` rhythm plan, generator writes `App.tsx` into the Kino mount (0 calls), review screenshots against the style bible | `createProject`, `addMediaToKino` (batched), `getCurrentKinoContext`, 2–4 `projectScreenshot` sheets, `getEffectiveTranscript`; user scrubs/tweaks in the UI | critic metrics (cuts/min, CV, cut-to-word) from the plan or a proxy render | Watch, mark notes in Kino comments |
| 7 Captions/type | Phrase splits, key words, placement in empty space, Remotion components (code) | preview + screenshots only (do **not** use `addCaptions` styling) | words.json → phrases.json (`phrases.py`) | Approve look on 3–4 stills |
| 8a Sound | Bed choice with the user, cue sheet review, listening via mixsim.wav | — (library ids reused; Artlist MCP to search; download only after the user picks) | `sound_library.py`, `plan_sound.py` (cues by rule, density guard) | Approve bed + cue sheet |
| 8b Mix & master | Read mix-report, adjust gaps/hits | `import_media.py` (only new sounds), 1 `exportVideo`; **watch the export folder, don't poll** | `mix.py` (bed ride, hit levels, fore ≤ 1, offline sim), `master.py` (−14 LUFS, TP −1.5) | Listen to mixsim.wav and the master |
| 8c Grade | Decide fixes, check flagged stills | 0–1 `projectScreenshot` for re-checks; `listLuts` only if a LUT is wanted | `look_check.py` (per-shot exposure, jumps, subtitle legibility) | Approve the look on 3–4 stills |
| 8d Publish | Write the caption, pick credits | — | `final_qa.py` (gate), `publish_pack.py` (covers, credits, results row) | Watch, pick the cover, post, report numbers |

## Kino call budget per reel (target ≤ 25 of the weekly 100)

| Use | Calls |
|---|---|
| createProject + getCurrentKinoContext | 2 |
| addMediaToKino (≤100 files per call; batch everything) | 2–3 |
| Arena/Moods/semantic searches for hard shots | 2–5 |
| downloadYouTubeVideo (only multi-moment sources) | 0–4 |
| projectScreenshot (10 times per call) | 3–5 |
| getEffectiveTranscript / timelineGet (windowed) | 2 |
| exportVideo (watch the folder for the file instead of polling) | 1 |

Rules: count calls in LOG (`KINO-CALLS n/25`). File edits in the mount cost nothing, so write code instead of
`timelineEdit` for anything bigger than a couple of clips. Never poll in a loop. If a mutation times out, check with
`listProjects`/`findMedia` before retrying (duplicates are the common failure). If Kino's MCP failed at session start,
use `edo-shared/scripts/kino.py` (same endpoint, same budget).

## Hand-off identifiers

Claude and Kino share three ids, kept in `06-cut/kino.json`: `projectId`, each shot's `kinoMediaId`, the VO's
`voMediaId`. Claude never refers to footage by "the clip with the guy"; it uses `shot` ids from `shotlist.json`, which
map to file paths and Kino media ids. Kino's clip ids (`/App.tsx::jsx:0.12`) are unstable after rebuilds; use them only
inside one editing pass.

## Standing split (user, 2026-11-06): use each to the fullest
- **Kino in-app agent: ALL footage finding.** It watches video (lookAtFrames), researches YouTube, downloads and imports straight into the project. Send it every footage section via sendPeerRequest with exact lines, leads and caps; it writes 04-visuals/kino-agent-picks.json.
- **Claude (Opus): research and fact-checks, script, receipts (headline.py Lift-outs), logos, posters, voice and alignment, shot plan, motion code, assembly, sound, master, QA.** Claude doesn't hunt video footage when Kino can.
