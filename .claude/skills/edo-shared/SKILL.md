---
name: edo-shared
description: Shared ground truth for every edo-* block. The measured @edo.growth style bible (topic DNA, writing, pacing modes, footage mix, type), who does what between Claude, Kino and local models, the Kino tool reference with its 100-calls-a-week budget, free footage sources, and helper scripts (a Kino HTTP client for when the MCP is down). Load it before running any edo stage, or when the user asks what the edo style is, why a choice was made, or how Kino and Claude split the work.
---

# edo shared

Read in this order, only what the task needs:

| File | Read when |
|---|---|
| `style-bible.md` | Always, once per session, before any stage. It is the measured spec: topic DNA, writing shape and voice, two pacing modes (case file vs investigation), footage mix, type devices, sound. |
| `roles.md` | Before planning any stage: which worker (Claude, Kino, local models, the user) owns each task, and the Kino call budget (≤ 25 calls a reel). |
| `kino-reference.md` | Before any Kino call: all 73 tools, the timeline-as-code model, recipes, limits, past failures on this machine. |
| `kino-instructions.md` | Kino's own workflow guide (fetched 2026-11-06). Its rules win over ours for Kino specifics. |
| `kino-tools.json` | Exact input schemas for every Kino tool. |
| `sources.md` | Before sourcing footage/photos: free stock, archives, Commons, film-clip and podcast routes, quality gates, roadblocks. |

## Environment facts (this machine)

- Python: `.venv/Scripts/python.exe` (run scripts with `-I`). Bare `python` is the Windows
  Store stub and fails. The env has cv2 5 (YuNet), transformers (CLIP), scenedetect, librosa, rembg, WhisperX (CUDA,
  RTX 4060 8 GB).
- Node: `C:\Program Files\nodejs\node.exe`. ffmpeg/ffprobe 9.0.2 and yt-dlp on PATH. ffmpeg `drawtext` needs
  `fontfile='C\:/Windows/Fonts/arial.ttf'` (fontconfig is missing and segfaults without it).
- docu-reel engine (`.\engine`): `tools/receipts.mjs`, `stock.mjs`, `destockd.mjs`, `archive.mjs`,
  `openverse.mjs`, `cutout.py`, `critic/analyze.py` (pacing metrics), `critic/shotsheet.py`. Reuse them, but know the
  bugs found on 2026-11-06 (details in `sources.md` → "Tools already on this machine"):
  - `archive.mjs` mislabels licences as public domain.
  - `stock.mjs` uses an old Pexels endpoint and silently falls back to 720p Mixkit.
  - No Pexels/Pixabay keys are set.
  - The tools conform to 1920×1080 at 25 fps; edo is 1440×1080 at 30 fps, so re-conform their output.
- Kino projects mount at `%USERPROFILE%\.kino\Projects.nosync\<projectId>\`. A proven edo kit lives in project
  `VX6YzHUiiH` (Fei-Fei Li/AMD): `tokens.ts`, `edo/kit.tsx`, `captions/MinimalCaptions.tsx`; a copy is in
  `kit\kino-template\`.
- Reference reels: stats in `study/edo-machine/reference-reels/REELS.md`; the 10 MP4s are on the shared drive (not in Git).

## Scripts

- `scripts/kino.py`: Kino over plain HTTP when the session's `kino` MCP failed to connect (Kino closed at session
  start). `ping`, `list [filter]`, `schema <tool>`, `call <tool> '<json>'` or `call <tool> @args.json`. Same budget as
  the MCP: every `call` counts.

## Non-negotiables (all blocks)

1. Real people, logos, documents and quotes are real and sourced. AI imagery only for openly metaphorical inserts.
2. Approvals: topic, script, each real-footage clip.
3. Numbers come from scripts, not eyeballing. Taste comes from the user.
4. Write decisions and problems to the reel's `LOG.md` (format in `edo-pipeline/references/contracts.md`).
