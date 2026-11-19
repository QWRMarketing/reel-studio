# Resource tracker — docu-reel (Metromedia-style videos with Claude)

Every repo, post, site, pack and model shared or found, with a verdict. Updated 2026-10-22.
Status: **ADOPTED** (in our skill/engine now) · **IDEAS** (rules/techniques taken, no code) · **WATCH** (useful later) ·
**SKIP** (off-target or unsafe). Full write-ups: `research/repos_2026-10-22.md`, `research/xposts_2026-10-22.md`,
`research/github_repos.md` and `research/x_findings.md` (2026-10-21), `teardown/teardown.txt` (top-10 PDF).

## Our own evidence (highest authority)
| Item | What | Where |
|---|---|---|
| Metromedia measured baseline | 8 reels measured by the machine critic (cuts, eye-trace, motion, zoom, brightness, audio, word sync, CLIP) | `study/critic/*.json`, `study/critic/BASELINE.md` |
| Top-10 teardown PDF (Oct 22) | 10 most-liked reels: cuts, avg/median shot, flash shots, brightness, saturation, hooks, craft notes | `study/teardown/` |
| 2026-10-21 study | 8 reels, beat sheets, transcripts, type, STYLE.md | `study/REPORT.md`, `beats/`, `transcripts/` |
| GTA v1 critique | ranked abrupt moments with frame strips | `engine/out/critic/GTA_report.md`, `strips/` |
| People-from-photos references, measured (Oct 22) | the 9 user-approved pinned windows (SunnyV2, MagnatesMedia, Patrick Cc, Johnny Harris, LEMMiNO ×2, Napoleon puppet, Motion Nations pop-out, Vox-style tutorial), internal study only: per-clip families + measured recipes (pop-out 0.27 s, marker circle 0.67 + 0.33 s, dossier typing ≈ 35 chars/s, icon swap 0.47 s in / 3 f out, tile stagger 0.17 s) | `research/people-graphics_measured_2026-10-22.md`, clips + sheets + events in `people-refs/` |

## Agent video-editing repos
| Repo | Licence | Status | What we took / why not |
|---|---|---|---|
| [Melvynx/video-agent-skills](https://github.com/Melvynx/video-agent-skills) | MIT | IDEAS | /steal measure-first method, rejection learnings (zoom ≤ 1.15×, no click spam, no copied risers, keep skin red/orange), bed offset math. Don't install: writes `.claude/settings.json`, unpinned whisper.cpp, macOS binaries |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Apache-2.0 | IDEAS / WATCH | motion craft (two-sided moves, directional blur, exits shorter than entries), readability floors, audio carve EQ, review loop. Telemetry ON by default (`HYPERFRAMES_NO_TELEMETRY=1`). Alternative engine if Remotion licence is a problem |
| [browser-use/video-use](https://github.com/browser-use/video-use) | MIT | IDEAS | hard rules: audio fades at every edit, subtitles last, never cut *audio* inside a word, critic sub-agent, ≤ 3 self-eval passes. Needs ElevenLabs key (no local fallback) |
| [krusemediallc/video-editor-agent](https://github.com/krusemediallc/video-editor-agent) | none (all rights reserved) | IDEAS only | QA layers (frames + dB + seams), per-note revision evidence, review page idea. Its review pages are public here.now links: don't use |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | Remotion License | WATCH | `@remotion/motion-blur`, `@remotion/effects` (zoom/linear blur, chromatic aberration, light leak) for the next engine pass |
| [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | BSD-3 | ADOPTED | installed; our critic's adaptive detector follows its ContentDetector |
| [ZiadAbdelkarim/beat-synced-edit](https://github.com/ZiadAbdelkarim/beat-synced-edit) | MIT | IDEAS | beat-snapped cuts, clip tagging; we use librosa onsets/beats in the critic |
| [DaKev/cutagent](https://github.com/DaKev/cutagent) | MIT | IDEAS | EDL-as-JSON for agents (our storyboard.json already is this) |
| [veedstudio/open-edit](https://github.com/veedstudio/open-edit) | Apache-2.0 | SKIP | talking-head prompt-to-MP4 |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | MIT (films CC BY 4.0) | IDEAS (P1/P2) | best doc-craft writing: document receipts with swept highlights, freeze-circle-magnify, archival ceilings (≤ 2.5× archive / ≤ 1.5× modern), graphics pre-roll 0.10–0.15 s, J/L cuts, reading-time check. Don't install (setup hard-resets to upstream) |
| [joeseesun/opus-video-prompts](https://github.com/joeseesun/opus-video-prompts) | none | IDEAS | real motion blur recipe (3–8 sub-frames, 0.2–0.5 shutter, fast moves only) |
| [mexicat/pdoom-video](https://github.com/mexicat/pdoom-video) | see repo | WATCH | engineering reference for sub-frame blur / 4K60 renders |
| [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | see repo | IDEAS | `rubric.md` review scoring (readability, continuity, sync, polish; pass ≥ 8) |
| yihui-dev/awesome-opus5-5-videos | MIT (re-licenses others' prompts) | WATCH | prompt gallery; treat licence with care |
| JohnHeibel/ClaudeAnimationBase, PDoomVideo; athemeroy/awesome-claude-5-5-videos | mixed / none | SKIP | cartoon/lyric formats |
| [motionvideo.xyz](https://motionvideo.xyz/) | paid skill packs ($29/$49), not redistributable | WATCH | directory; "motionmaxxing" timing rules (cut on motion, nothing grows from zero, words land 0–2 f early) |
| @aiedge_ "Opus 5.5 Motion Engineering" guide | — | IDEAS | brief → scene prompts → self-review loop (we already do; adds the contact-sheet score) |

## Content-factory repos (@RoundtableSpace) — mostly off-target
| Repo | Status | Note |
|---|---|---|
| hexgrad/kokoro (Apache-2.0) | WATCH | free local temp VO for animatics |
| ace-step/ACE-Step-1.5 | WATCH | generated beds with a drop at an exact second, if Artlist lacks one |
| black-forest-labs/flux2 | WATCH | only [klein] 4B is commercial |
| YILS-LIN/short-video-factory | SKIP | AGPL-3.0 |
| ScrapeCreators/social-media-research-skills | SKIP | stars bought with API credits |
| Anil-matcha/AI-Youtube-Shorts-Generator | SKIP | pushes a paid API |
| krillinai/OpenCreator, local-deep-research, podcastfy, langchain social-media-agent | SKIP | not editing |

## Motion packs (code animation Claude can build on) — full study `research/motion-stack_2026-10-22.md`
Verified 2026-10-22 (GitHub API, npm, source reads). Plan: copy into `engine/src/vendor/<pack>/`, one registry
(`src/fx/registry.ts`), every component restyled from the style pack (fonts, colours, easing), determinism tested.
| Item | Licence | Status | Use |
|---|---|---|---|
| Remotion first-party 4.0.537: `@remotion/effects` (84 fx), `rough-notation`, `transitions` (WebGL), `paths`, `shapes`, `layout-utils`, `HtmlInCanvasMotionBlur` | Remotion License | ADOPT (phase 0–2) | finish (noise/vignette/lut/halftone/paper), hand-drawn marks, shader seams |
| [Remocn/remocn](https://github.com/Remocn/remocn) @ `fd2d301` (~400 items, 1,627★) | MIT | ADOPT (phase 1) | paper + ink kit for Metromedia canvases; authored at 720p + Geist → scale ×1.5, re-font from pack |
| Remotion Elements (45 official copy-ins) | Remotion License | ADOPT (phase 3) | map flyover, article highlight, lower thirds, charts |
| `@paper-design/shaders-react` **0.0.82** | **Apache-2.0 since 0.0.77** (0.0.47–0.0.76 were PolyForm Shield — Remocn pins 0.0.76, don't) | ADOPT (phase 2) | grain/mesh gradient, halftone, paper backgrounds; `speed={0}` + frame-driven |
| `@remotion/gsap` (official `useGsapTimeline`) + `gsap` 3.15.0 | MIT hook / GSAP no-charge | ADOPT (phase 3) | port HyperFrames blocks; GSAP plugins not supported by the hook yet |
| HyperFrames blocks + `motion.md`/`spec.md`/`review.md` | Apache-2.0 | IDEAS + ports | motion tokens, SPEC template; don't run its CLI (telemetry) |
| lemo-opuscar documentary styles (**59**, not 43) | MIT | IDEAS | investigation / news / archive / dataviz grammars with numbers |
| snapcn free tier, RemotionUI, devices.css, three-globe, Manim (sidecar), Revideo (sidecar, telemetry off) | MIT | WATCH | per-video pilots |
| Motion Canvas | MIT | SKIP | dormant since 2025-02 — Revideo (`midrender/revideo`) covers it |
| Lexington (paid), ShaderGradient & remotion-bits (no LICENSE file), Grainient (Commons Clause), Lordicon free (ND), python-lottie (AGPL), Rive state machines | — | SKIP | see study §1 "Skip" |

## Design resources (@VullnetAdemaj)
Grainient (animated gradients), Backgrounds Supply, Scrolltide shader MP4s, 60fps.design (UI motion) — WATCH for
textures/UI-mock receipts. The rest (Modulify, Landdding, Wonderlist, Iconly, Land-book, Godly, Supahero, Footer,
CTA.gallery, on.design) — SKIP (web design).

## UI / motion sites (shared by the user, 2026-10-22) — notes `~/.claude/skills/docu-reel/references/ui-motion-sources.md`
Checked by the forked session on 2026-10-22, not re-verified here. Rule: borrow the design, rebuild the motion
frame-driven (`useCurrentFrame`); no Motion/CSS-time animation libraries in the engine.
| Site | What | Licence / cost | Status | Use |
|---|---|---|---|---|
| [Kokonut UI](https://kokonutui.com) (kokonut-labs/kokonutui) | ~100 animated React + Tailwind + Motion components | MIT (~2.2k★) | IDEAS + ports | split-flap numbers, receipt printer, AI diff review, gauges, halftone/dot backdrops → port into `UiKit.tsx` cards; credit in the project's CREDITS.md |
| [21st.dev](https://21st.dev) (+ `21st-dev/magic-mcp`, ISC) | 12k+ community components, templates, shaders; an agent MCP | per-component licence not stated; 2 free copies/day | WATCH | check each author's licence before copying; the Magic MCP needs an API key and the user's OK |
| [v0](https://v0.app) (Vercel) | AI Next.js + shadcn UI generator | account; terms to check | WATCH | unbranded app screens → screenshot receipts |
| [UX Pilot](https://uxpilot.ai) | AI UI/UX screens and flows, Figma export | free start, paid plans | WATCH | multi-screen app flows → screenshot cards |
| [motionin.design](https://motionin.design) | interactive motion sections (iris shutter, 3D card deck, film reel, staged reveals) | licence not shown | IDEAS | iris-shutter transition for the camera metaphor world; re-implement, don't copy |
| [skill-issue.in](https://skill-issue.in) | ranked directory of agent skills (design, frontend, motion graphics) | links to open source; some flagged unverified | WATCH | finding skills; read a skill's repo before installing |
| [Inspora](https://inspora.design) | design inspiration feed with a Motion category | free to browse | IDEAS (look only) | type / layout / motion references |
| [landing.gallery](https://landing.gallery) | 1,847+ landing pages | free to browse | IDEAS (look only) | layout and type references |
| [base44](https://base44.com) (Wix) | no-code app builder | free / paid | SKIP | not useful for video |

## Skill packs handed over by the user
| Pack | Status | What we took |
|---|---|---|
| `video-editing-skill-for-claude-code.md` ("Yash edition", 9:16 short-form brief) | IDEAS | Murch order, receipt holds 1.5–2 s, reading time 0.3 + 0.25 s/word, ≤ 1.15× punch, one emphasis mechanism, SFX jobs (whoosh/impact/riser), music 10–14 dB under VO, roast pass. Its 9:16-only and "no game/film footage" rules conflict with the 16:9 Metromedia brief: apply per project |
| `video-editing-research-and-links.md` | IDEAS | stack recommendation, licence checks (Mixkit, Pexels, Pixabay, Freesound, Artlist plans) |
| `video-editing-skills-all.md` (7 skills: director, reference-teardown, stock-sourcing, pacing-and-cutting, sound-design, motion-graphics, qa-review) | IDEAS + ADOPTED | QA gates (true peak, black, freeze, silence) → `qa.mjs`; house rules → `references/craft-rules.md` with our measured corrections |
| `video-editing-scripts.txt` (make_sfx, measure_reference, qa_check, render_edl, stock_fetch) | ADOPTED: `tools/make_sfx.py` (with seeded takes) · IDEAS: qa_check gates · SKIP: render_edl (we render in Remotion), measure_reference (our critic is deeper) · WATCH: stock_fetch (Mixkit as a free fallback source) |
| `faceless-pipeline-build-v3.txt`, `-v4-4d5d74fa.txt`, `faceless-video-pipeline-kit-32ea6a8c.md.txt` (~/Downloads, 2026-10-22) | IDEAS | A generic 8-stage faceless pipeline driven by one `edit_plan.json`: animatic → template classifier → stock → motion templates → assemble + ffmpeg film-look → sound → QA. Mostly covered already by `concept.mjs`, `qa.mjs`, the critic and `craft-rules.md`. New, not built yet: (a) a critic check for captions covering the subject (caption box vs saliency centroid / person matte); (b) a gate for ≥ 2 deliberate near-silences per video (craft-rules has only the key-quote silence); (c) a treatment with 3 candidate structures (journey / before-after / countdown / list-that-turns) before picking one; (d) Kokoro as a scratch VO for animatics |
| `voice-music-tools.txt` (~/Downloads, 2026-10-22) | WATCH | `voice/say.py` = local Kokoro TTS (kokoro-onnx, free, per-sentence timing; install only with the user's OK) · `bed.py` = a procedural dark-doc music bed: a fallback only, Artlist music stays primary |

## Models (Hugging Face) worth trying
| Model | Use | Status |
|---|---|---|
| openai/clip-vit-base-patch32 | picture↔words match in the critic | ADOPTED |
| WhisperX + wav2vec2 | word timings (VO and references) | ADOPTED |
| htdemucs (Demucs v4) | true music/voice stems → exact bed-under-voice | WATCH (PyPI install timed out 2026-10-22; retry) |
| uva-cv-lab/OmniShotCut_v1.5 | shot boundaries + transition types | WATCH (better detector for references) |
| omni-research/Tarsier2-7b-0115 | local video description ("eyes") | WATCH (8 GB GPU may be tight) |
| stabilityai/stable-audio-3-small-sfx | prompt-to-SFX | WATCH (check licence) |
| MediaPipe Face Landmarker (Apache-2.0) | `tools/faces.py`: face boxes / eyes / mouth → face punch-ins, spotlight, eye-aligned flipbook | PLANNED P1 (`research/people-graphics_2026-10-22.md` §5) |
| BiRefNet (have) + SAM 2 + LaMa inpaint (Apache-2.0) | `tools/parallax.py`: one photo → bg / mid / fg planes for multi-plane parallax | PLANNED P1 |
| Depth Anything V2 **Small** (Apache-2.0; Base/Large/Giant are CC BY-NC) | `tools/depth.py`: depth map → WebGL "3D photo" | PLANNED P1 |
| DepthFlow (AGPL-3.0), 3d-ken-burns (CC BY-NC-SA), LivePortrait InsightFace models (non-commercial), FaceFusion (custom) | — | SKIP (licences) |

## Services / MCPs
| Item | Status | Note |
|---|---|---|
| Artlist MCP `https://mcp.artlist.io/mcp` (beta) | user to connect | AI image/video/voice/music generation + music & SFX catalogue search. No stock-footage search or download. Credits-based |
| `artlist-stock` local MCP (built in the forked session) | ADOPTED (fork) | stock needs/picks/ingest helpers |
| [Openverse](https://api.openverse.org) audio: `tools/openverse.mjs` (built in the forked session) | ADOPTED (fork) | keyless search/get of 800k+ CC audio (mostly Freesound, Jamendo), filtered to CC0 / PDM / CC BY (BY-SA, NC, ND excluded); writes `sfx/<name>.wav` 48 kHz + sidecar + CREDITS.md line; 20 req/min, 200/day. SFX order: Artlist first, Openverse second |
| [Destockd](https://www.destockd.com) archive footage: `tools/destockd.mjs` | ADOPTED | 41k shots cut from FedFlix (US-government films, public domain / unrestricted), visual search, no account; `find` → keyframe sheet, `get` → conformed clip + CREDITS.md line. Tags are visual guesses ("lens" returned car hubcaps): check the sheet |
| Remotion licence | ⚠ CHECK | free ≤ 3 employees; companies of 4+ need a Company License (Creators ≈ $25/mo/seat); contractors count from v5.0. Confirm QWR headcount. Fallback engine: HyperFrames (Apache-2.0) |
