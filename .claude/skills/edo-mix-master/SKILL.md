---
name: edo-mix-master
description: Post stage 8b of the edo reel machine. Turns the approved sound plan into the mix. It rides the music bed under the voice section by section, sets each SFX hit relative to the voice around it, and keeps every Kino volume within 0–1. It simulates and measures the whole mix offline before Kino, writes the audio into the Kino timeline, exports from Kino (watching the folder, not polling), and masters to −14 LUFS with a true peak ≤ −1.5 dBTP. Use after edo-sound's cue sheet is approved, or when the user says "mix it", "the music is too loud or quiet", "the voice is buried", "export", "master", or "loudness".
---

# edo mix and master

Reads `08-post/audioplan.json` (edo-sound), `03-voice/vo.wav`, `beats-timed.json`, the bed and SFX files. Writes
`08-post/audio-render.json`, `mix-report.txt`, `mixsim.wav`, the audio clips in the Kino project (via
`build_kino.mjs`), `08-post/export/<slug>_raw_vN.mp4` and `<slug>_vN.mp4` (the master).

Who does what (`edo-shared/roles.md`):
- **mix.py** computes and measures every level; it is local and free.
- **Claude** reads the report and adjusts gaps or hits.
- **Kino** plays the mix in the cut and renders the export. That costs 1 `exportVideo` call; watch the folder
  instead of calling `getVideoExportTask`.
- **master.py** (ffmpeg) sets the final loudness.
- **The user** listens to the preview and to the master.

## 1. Mix offline (0 Kino calls)
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-mix-master/scripts/mix.py" "<reel>" --wav
```
- **Bed ride:** every 15 frames the bed gain = (the voice's local loudness − the plan's gap) − the bed track's own
  loudness at that moment. A quiet intro is lifted and a loud passage pulled down. The bed lands where planned,
  whatever the track does.
- **Hits:** each hit's loudest 400 ms sits `db` below the voice around it.
- **`fore`:** Kino volumes must stay within 0–1, because anything above 1 switches to a WebAudio path that can freeze.
  When the bed or a hit needs more than 1, the voice and everything else come down together. The master adds the gain
  back. The Fei-Fei cut ran at fore 0.355; the smoke test at 0.251.
- **`mix-report.txt`:** voice, bed and gap per section against the target (flags when off by more than 2 dB), each
  hit's level next to the voice, and the full mix's loudness, peak and the master gain needed.
- **`mixsim.wav`:** the whole mix at −14 LUFS. Listen before going to Kino.

Good: gaps within ±2 dB of the plan (edo measured ~3–7 dB under the voice), hits audible but never louder than the
voice next to them, peak below −1 dBFS before mastering.

## 2. Into Kino (0–1 calls)
```bash
.venv/Scripts/python.exe -I ".../edo-first-cut/scripts/import_media.py" "<reel>" --project <id>   # only sounds Kino doesn't have yet
node ".../edo-first-cut/scripts/build_kino.mjs" "<reel>"
```
The generator writes:
- the voice-over at `volume={fore}`;
- each bed segment as an `<Audio>` with `trimBefore` and an `interpolate` volume curve;
- each hit as its own short `<Sequence>`.

Kino's preview plays about 9 dB quieter than the master. That's expected: judge the balance, not the level.

## 3. Export (1 call) and master (0)
1. `exportVideo` with `{projectId, outputDirectory: "<reel>/08-post/export", exportName: "<slug>_raw_v1", container:
   "mp4", videoCodec: "h264", audioCodec: "aac"}`. The folder must exist and the name must be new. Through kino.py,
   pass the arguments as a file (`call exportVideo @args.json`), because Windows paths break inline JSON quoting.
2. **Don't poll Kino.** Every `getVideoExportTask` costs a call, and a past project spent 137. Watch the folder
   instead, for free. The file appears as 0 bytes and is ready when ffprobe reads it and its size stops changing:
   ```bash
   F="<reel>/08-post/export/<slug>_raw_v1.mp4"; until ffprobe -v error "$F" >/dev/null 2>&1 && [ -s "$F" ]; do sleep 20; done
   ```
   Run that loop in the background. A full-quality render takes roughly 30–60 s of wall time per second of video
   on this machine (the Fei-Fei 72 s cut took about 45 min). Keep the computer awake (`request_keep_awake`).
3. Master it:
   ```bash
   .venv/Scripts/python.exe -I ".../edo-mix-master/scripts/master.py" "<raw.mp4>" "<reel>/08-post/export/<slug>_v1.mp4"
   ```
   It applies a static gain into a 4×-oversampled limiter, re-measures and corrects once. The result is −14.0 ±0.5
   LUFS with a true peak ≤ −1.5 dBTP, and the video is copied untouched. Exit 2 means it missed the target, so read
   the numbers.

## Roadblocks
| Problem | Fix |
|---|---|
| Voice buried in one section | raise that section's gap in `audioplan.json` (`music.gap`) and re-run mix.py; never push volumes above 1 |
| Bed pumps or swings audibly | the track has a big internal dynamic: plan a continuous section, or pick a flatter bed |
| A hit is late or early | `peak` in `library.json` is wrong for that file: re-index, or set it by hand |
| Kino preview sounds wrong vs mixsim.wav | check volumes in App.tsx are ≤ 1 and the bed `trimBefore` matches; rebuild |
| Export file stays 0 bytes for a long time | it's rendering; check Kino's task list (`jobs::OpenTaskList`) before re-exporting (duplicates waste time) |
| Export fails on the folder | the folder must exist and be writable (Temp failed in the past); use the reel's `08-post/export` |
| master.py exits 2 | read the measured I and peak; a very dense mix can need `--ceiling -2` |
