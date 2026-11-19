# edo growth style: reel machine

Faceless 4:3 explainer/investigation reels in the style of @edo.growth, made by small swappable blocks (skills in
`.claude/skills/`). Start with the `edo-pipeline` skill; it maps every block, its files and its approval gate.

## Blocks
1. `edo-topic-scout`: topic ideas, research, FACTS.md, TL;DR brief for approval.
2. `edo-script`: the voice (hypothesis, opinion, framework, hook, pivot, CTA), beats.json, lint.
3. `edo-voiceover`: user recording / ElevenLabs / Chatterbox → WhisperX word timings in the script's spelling.
4. `edo-visual-hunt`: shot plan on the measured rhythm, sourcing, quality gates (one person, HD, sharp).
5. `edo-receipts`: page captures with phrase boxes (paywall/Wayback-safe), quotes with audio pinned from subtitles.
6. `edo-first-cut`: Kino project + one-call import + generated timeline code (0 calls) + pacing check.
7. `edo-captions`: subtitle phrases, key boxes, money counts, titles; tokens in one file.
8. `edo-sound`: bed choice, drop/slam at the pivot, gaps under the voice, SFX hits → cue sheet for approval.
9. `edo-mix-master`: bed ride + hit levels (offline, measured), audio into Kino, export (watch the folder), master −14 LUFS.
10. `edo-grade`: per-shot look check on the export; fixes as data (dim/grade) → rebuild.
11. `edo-publish`: final QA gate, publish pack (caption, covers, credits), results log in `reels/RESULTS.md`.
Shared ground truth: `edo-shared` (style-bible.md, roles.md, kino-reference.md, sources.md).

## Where things are
- `reels/<slug>/`: one folder per reel (STATE.json, LOG.md, 01-topic … 08-post). Create with
  `edo-pipeline/scripts/reel.py new <slug> "<title>"`; see where a reel stands with `reel.py status <slug>`.
- `study/edo-machine/`: the measured analysis (transcripts, critic metrics, contact sheets, the Oct study).
- `study/edo-machine/reference-reels/REELS.md`: stats of the 10 reference reels (the videos are on the shared drive).
- `kit/kino-template/`: Kino Remotion kit. Motion packs live in `styles/` (README.md lists them).
  - **`styles/metro/` is the DEFAULT**: the Metromedia caption system. Helvetica Bold look, emphasis by size; all white
    by default (the accent modes and layout presets are in `options_preview.jpg`); no blue. Menu: `MENU.md`; sheet: `metro_preview.jpg`. Install
    `kit/fonts/texgyreheros-bold.otf` for the exact face (Arimo is the fallback).
  - `styles/editorial/` is selectable: the AGI money reel's layout and timing in the **HUMBL theme**
    (`theme.humbl.ts`: Hanken Grotesk, the DM Serif Display italic iridescent key word, liquid glass, hairline r22,
    colour footage under grain). Its menu is `MENU.md`; proof sheets are `humbl_preview.jpg` and
    `humbl_render.jpg`.
  - The old `edo` pack is `tokens.ts`, `edo/kit.tsx` and `captions/MinimalCaptions.tsx`.
  - A reel picks a pack with `"style"` (`metro` | `editorial` | `edo`), editorial's theme with `"theme"`, and metro's
    `"metro": {enemy, reflect, title, logos}` in `06-cut/kino.json`.
- `kit/receipt-looks/`: our own receipt looks. **B · Lift-out is CHOSEN** (component `kit/kino-template/edo/receipts.tsx`;
  editorial pack: `styles/editorial/receipts.tsx`,
  check sheet `liftout_in_kino.jpg`); the other mock-ups stay in `mock/` for reference.

## Rules
- Python: `.venv/Scripts/python.exe -I` (bare `python` is the Store stub).
- Kino Free plan = 100 MCP calls/week shared: target ≤ 25 per reel, batch, prefer mount file edits; log calls.
- Approvals: topic, script, every real clip. Real people/documents/quotes are real and sourced; AI only for openly
  metaphorical inserts.
- Don't use edo's article treatment (screenshot + push + vignette + black box); article/document receipts use the
  Lift-out (spec: `edo-receipts/references/receipt-looks.md`).
- Every block appends decisions and problems to the reel's LOG.md.
