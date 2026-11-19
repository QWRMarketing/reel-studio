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

## Design resources (@VullnetAdemaj)
Grainient (animated gradients), Backgrounds Supply, Scrolltide shader MP4s, 60fps.design (UI motion) — WATCH for
textures/UI-mock receipts. The rest (Modulify, Landdding, Wonderlist, Iconly, Land-book, Godly, Supahero, Footer,
CTA.gallery, on.design) — SKIP (web design).

## Skill packs handed over by the user
| Pack | Status | What we took |
|---|---|---|
| `video-editing-skill-for-claude-code.md` ("Yash edition", 9:16 short-form brief) | IDEAS | Murch order, receipt holds 1.5–2 s, reading time 0.3 + 0.25 s/word, ≤ 1.15× punch, one emphasis mechanism, SFX jobs (whoosh/impact/riser), music 10–14 dB under VO, roast pass. Its 9:16-only and "no game/film footage" rules conflict with the 16:9 Metromedia brief: apply per project |
| `video-editing-research-and-links.md` | IDEAS | stack recommendation, licence checks (Mixkit, Pexels, Pixabay, Freesound, Artlist plans) |
| `video-editing-skills-all.md` (7 skills: director, reference-teardown, stock-sourcing, pacing-and-cutting, sound-design, motion-graphics, qa-review) | IDEAS + ADOPTED | QA gates (true peak, black, freeze, silence) → `qa.mjs`; house rules → `references/craft-rules.md` with our measured corrections |
| `video-editing-scripts.txt` (make_sfx, measure_reference, qa_check, render_edl, stock_fetch) | ADOPTED: `tools/make_sfx.py` (with seeded takes) · IDEAS: qa_check gates · SKIP: render_edl (we render in Remotion), measure_reference (our critic is deeper) · WATCH: stock_fetch (Mixkit as a free fallback source) |

## Models (Hugging Face) worth trying
| Model | Use | Status |
|---|---|---|
| openai/clip-vit-base-patch32 | picture↔words match in the critic | ADOPTED |
| WhisperX + wav2vec2 | word timings (VO and references) | ADOPTED |
| htdemucs (Demucs v4) | true music/voice stems → exact bed-under-voice | WATCH (PyPI install timed out 2026-10-22; retry) |
| uva-cv-lab/OmniShotCut_v1.5 | shot boundaries + transition types | WATCH (better detector for references) |
| omni-research/Tarsier2-7b-0115 | local video description ("eyes") | WATCH (8 GB GPU may be tight) |
| stabilityai/stable-audio-3-small-sfx | prompt-to-SFX | WATCH (check licence) |

## Services / MCPs
| Item | Status | Note |
|---|---|---|
| Artlist MCP `https://mcp.artlist.io/mcp` (beta) | user to connect | AI image/video/voice/music generation + music & SFX catalogue search. No stock-footage search or download. Credits-based |
| `artlist-stock` local MCP (built in the forked session) | ADOPTED (fork) | stock needs/picks/ingest helpers |
| Remotion licence | ⚠ CHECK | free ≤ 3 employees; companies of 4+ need a Company License (Creators ≈ $25/mo/seat); contractors count from v5.0. Confirm QWR headcount. Fallback engine: HyperFrames (Apache-2.0) |
