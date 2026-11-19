# HANDOFF — GTA full cut, finished in Kino (2026-10-31)

~100 s, 1920×1080, 25 fps. Locked hook (7.0 s) → new VO part 1 → "The Map" segment (14.6 s) → new VO part 2 → end title.

## The video
- Master (−14 LUFS): `.\engine\out\gta-full.mp4`
- Render before mastering: `out\gta-full_local_raw.mp4`. Kino's own export ran at ~2 s/frame and hung at 85 % twice,
  so the same Kino project source is rendered by the engine's Remotion (`kino/render-local.mjs`).
- Kino project **"GTA"** (id `ty-7MsuTvS`, https://kino.ai/?project=ty-7MsuTvS). Source mounted at
  `%USERPROFILE%\.kino\Projects.nosync\ty-7MsuTvS\` while Kino is open.

## How it's built
- `kino/build-kino.mjs` is the edit as code: the shot plan + WhisperX word timings → Kino `App.tsx` (one named root
  `<Sequence>` per clip, the shape Kino's timelineEdit writes, so every clip is a labelled, draggable timeline item) and
  `captions/vo_a.json`, `captions/vo_b.json` (Kino caption segments). Re-run it after changing the plan:
  `node public/projects/gta-full/kino/build-kino.mjs` (from the engine folder). It overwrites `App.tsx`, so hand edits
  made in Kino's timeline are lost on a re-run — after tweaking in Kino, either keep tweaking there or port the change
  into the script.
- `kino/ids.json`: Kino media ids. `kino/shots.json`: every shot with its exact source window.
- Kino components (in the project): `components/` MetroCaption (Metromedia captions ported from `src/Captions.tsx`),
  NameTag, Boxes, Predict (glass), FilmStrip, Highlight, Count, SplitGrid, Headline, Droste, Scan, Finish;
  `lib/style.ts` (type, eases, grade). Templates: `imports/catalog-country-map` (India) and `imports/catalog-word-tunnel`
  (CTA), both switched to the film's type.
- Render: `node public/projects/gta-full/kino/render-local.mjs` (from the engine folder). It mirrors the Kino project
  into `engine/kino-render/src` (rewriting `kino:<id>` to local files, `d3-geo@3.1.1` → `d3-geo`, and dropping the
  top-level font await Remotion's bundler can't take), hard-links the media into `docu-reel/work/gta-kino-public`
  (copies any non-25 fps clip to 25 fps in `docu-reel/work/gta-kino-conform` first; the decoder stalls on them), and
  renders `out/gta-full_local_raw.mp4`. `engine/kino-render/` has its own package.json holding only `d3-geo`.
- Master: `node public/projects/gta-full/kino/master.mjs out/gta-full_local_raw.mp4 out/gta-full.mp4`.
- QA: `node tools/qa.mjs out/gta-full.mp4 public/projects/gta-full/words_full.json` (`words_full.json` = hook + body +
  map words on the final timeline).

## Voice
`voice_raw.mp3` (Artlist Gloom, 253 credits) → `node tools/voice-from-file.mjs gta-full public/projects/gta-full/voice_raw.mp3
--wps 3.0 --hold 11:0.4,41:0.4,56:0.5,100:0.4,170:0.6,199:0.5,222:0.3` (hold indices are 1-based word counts) →
`voice.mp3` + `words.json`; levelled to −16 LUFS as `voice_kino.wav` for Kino. Script: `script.txt` (voiced text),
`SCRIPT_FULL.txt` (with the hook and map lines).
- From the Claude desktop app, WhisperX alignment needs `NLTK_DATA=C:\Users\Asus\tools\nltk_data`: NLTK's path guard
  refuses the app's redirected AppData copy of nltk_data.

## Known limits
- Kino can't load TeX Gyre Heros (no CORS-enabled copy online), so the Kino-built body uses Arimo (Helvetica/Arial
  metrics). The hook and map segments are Heros. A self-hosted Heros URL would fix it in `lib/style.ts`.
- Kino's export (and `projectProfile`) sat at exactly ~2 s per frame even for a one-image test composition, and two
  exports hung at 85 %; the local render takes ~10 min. Worth reporting to the Kino team.
- Captions were authored directly in Kino's caption-segment format from WhisperX (not via `addCaptions`), because Kino's
  own transcript of the new VO wasn't ready and WhisperX timing is the house standard.
