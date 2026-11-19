# Hand-off — gta-world-model (2026-10-21)

**DONE 15:40:** final at `out/gta-world-model.mp4` (1080p25, 84.5 s, −14 LUFS, QA pass), with all Artlist clips,
music and SFX in. Credits are in `ARTLIST_CREDITS.md`, `CREDITS.md` and `RECEIPTS.md`; the caption is in
`IG_CAPTION.md`. The notes below are the earlier plan.

Engine: `.\engine` (run every command from there). Skill: `.claude\skills\docu-reel\` (SKILL.md, STYLE.md, references/). Study: `.\study\REPORT.md`.

## Where it stands
- Script, fact-check, plan: `script.txt`, `FACTS.md`, `plan.json`, `needs.json`, `ARTLIST_SHOTLIST.md`.
- Receipts: all 19 approved and downloaded in `receipts/` (R1–R19, letterbox cropped). Quote inserts R8 and R13 aligned (`R8.words.json`, `R13.words.json`).
- Voice: Artlist AI voice "Gloom" (Eleven v3, American, Pro Studio, tone tags), made by the user in their Chrome at toolkit.artlist.io. The raw take is `voice_raw.mp3` (105.2 s). It was processed with `node tools/voice-from-file.mjs gta-world-model public/projects/gta-world-model/voice_raw.mp3`, giving `voice.mp3` (82.51 s, 3.10 w/s), `words.json` (239 words) and `inserts.json` (3 holes at 29.676, 31.796 and 52.559).
- Storyboard: `node public/projects/gta-world-model/build.mjs` gives 82 shots by word index. Half-res render: `out/gta_v3_voice.mp4`. QA passes on pacing:
  - median shot 0.48 s; 70% of shots under 1 s
  - longest hold 5.2 s; 2.91 w/s
  - VO gap warning comes from the insert holes; loudness warning is because it isn't mastered yet
- Placeholders still showing: the 31 Artlist clips (A1–A28, A30–A32), music `AM` and SFX `AS`.

## Next
1. **Artlist stock.**
   - The user's choice, in their own words: "You download them, my risk". That means Claude clicks download on artlist.io in the user's logged-in Chrome (Claude in Chrome tools), and the user accepts Artlist's no-automation licence risk.
   - Confirm once in the new session before the first download.
   - Keep a human pace and stay under 100 clips a day.
   - For each need in `ARTLIST_SHOTLIST.md`, pick the best preview: matte or cinematic, no burned-in text, long enough.
   - Download HD and save as `artlist/<ID>.mp4` (for example `artlist/A1.mp4`). build.mjs resolves `artlist/<ID>.c.mp4`.
   - Music is a dark tension pulse at ~90 bpm and at least 90 s, saved as `artlist/AM.mp3|wav|m4a`.
   - SFX `AS` is a whoosh, impact and glitch set. Check how build.mjs reads it.
   - Downloads land in `%USERPROFILE%\Downloads`. Move and rename them from there.
2. Run `node tools/artlist.mjs gta-world-model index` and look at `artlist/index.jpg`. Then `node public/projects/gta-world-model/build.mjs`, and check the stills.
3. **Readability pass** (the user wants "crazy" but every word readable):
   - captions keep contrast on busy stock (charcoal on paper, white on dark footage)
   - nothing clipped at the safe margins
   - cards hold long enough to read
   - the animation entrances stay snappy
4. Run `node tools/finish.mjs gta-world-model` (full render plus −14 LUFS master), then `node tools/qa.mjs out/gta-world-model.mp4`.
5. Deliver the video with `stock/CREDITS.md`, `RECEIPTS.md`, the Artlist clip list and an IG caption ending in the "Comment WORLD" CTA.
6. Add the Artlist voice route (voice-from-file.mjs plus align_known.py) to the skill's SKILL.md.

## Rules that carry over
- Never type passwords or credentials. The user signs in to sites themselves.
- Keys live only in environment variables.
- Ask before any new third-party (receipt) clip.
- Don't use browser cookies for age-gated videos.
- Keep paths short (Windows 260-char limit).
- Python: `../.venv/Scripts/python.exe -I` (onnxruntime-gpu 1.22.0, CUDA 12).
- Render with `--concurrency=2` while a GPU job runs.
- Pure Metromedia look (not QWR branding), 16:9, 25 fps.
- Don't model this on the humbl-voice-videos skill.
