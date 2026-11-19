# Metromedia house baseline (machine-measured)

Eight @metromedia.house reels (`study/reels/`), measured by `engine/tools/critic/analyze.py` with WhisperX word timings
(`study/transcripts/<id>.wx.json`) and CLIP. Every new video is compared with this table by `tools/critic/report.py`
(default `--refs-dir` = this folder). Generated 2026-10-22.

Re-measure (from the engine folder, GPU):
```
.venv/Scripts/python.exe -I tools/align.py ../study/reels/<id>.mp4 ../study/transcripts/<id>.wx.json
.venv/Scripts/python.exe -I tools/critic/analyze.py ../study/reels/<id>.mp4 --name <id> --words ../study/transcripts/<id>.wx.json --clip --out ../study/critic
```
Add a reel to widen the baseline (e.g. the top-10 teardown reels); the table below is the p10 / median / p90 across reels.

| metric | p10 | median | p90 |
|---|---|---|---|
| cuts / min | 41 | 51 | 72 |
| median shot (s) | 0.64 | 0.78 | 1.09 |
| mean shot (s) | 0.83 | 1.17 | 1.44 |
| shot-length variation (CV) | 0.89 | 0.96 | 1.07 |
| flash shots < 0.45 s (%) | 15 | 25 | 37 |
| shots < 1 s (%) | 46 | 58 | 76 |
| holds ≥ 2 s per min | 3.5 | 7.6 | 8.9 |
| longest hold (s) | 5.5 | 6.0 | 7.0 |
| brightness jump at cut, median | 26.3 | 31.4 | 37.8 |
| brightness jump at cut, p90 | 73.3 | 126.1 | 170.5 |
| eye-trace jump at cut, median | 0.067 | 0.086 | 0.100 |
| eye-trace jump at cut, p90 | 0.163 | 0.178 | 0.215 |
| motion-speed jump at cut, p90 |ln| | 1.66 | 1.91 | 3.04 |
| motion direction flips at cut (%) | 1 | 2 | 4 |
| in-shot motion, median (px/f) | 0.07 | 0.15 | 0.18 |
| frozen shots > 0.8 s (%) | 6 | 8 | 27 |
| zoom rate p90 | 0.098 | 0.128 | 0.195 |
| brightness (median shot) | 52 | 83 | 94 |
| chroma saturation (median shot) | 4.3 | 7.1 | 10.7 |
| grade step between shots, p90 | 71.5 | 120.2 | 170.2 |
| audio RMS median (dBFS) | -15.6 | -14.6 | -14.1 |
| audio RMS 10th pct (dBFS) | -25.5 | -22.8 | -21.3 |
| dead-air gaps / min | 0.00 | 0.00 | 0.24 |
| sudden level jumps / min | 4.9 | 17.4 | 25.8 |
| click transients / min | 2.0 | 3.9 | 5.0 |
| cuts on an audio onset (%) | 58 | 64 | 76 |
| cuts on a detected beat (%) | 19 | 28 | 31 |
| cuts within 0.1 s of a word onset (%) | 61 | 72 | 87 |
| cuts inside a word (%) | 5 | 15 | 18 |
| cut → nearest word onset, median (s) | 0.04 | 0.07 | 0.08 |
| words / s | 2.95 | 3.16 | 3.72 |
| longest VO gap (s) | 0.41 | 0.61 | 1.76 |
| music+SFX bed under voice (dB, word-gap estimate) | 1.3 | 3.8 | 6.2 |
| CLIP picture↔words match, median | 0.239 | 0.248 | 0.258 |
| CLIP picture↔words match, p10 | 0.203 | 0.214 | 0.217 |

Notes:
- Cuts are from the adaptive pixel detector (it misses some soft transitions; cut counts agree with the PDF teardown within ~3 % except the 145-cut Ackman reel, 112 found).
- "bed under voice" is a stems-free estimate: 10·log10((E_words − E_gaps) / E_gaps) over word gaps of 80–600 ms. Higher = quieter bed. It is confounded by the voice's own articulation: GTA's legato TTS voice scores 0.5 dB with no music at all (gap lengths match the refs: median 0.06 s, 36 % ≥ 0.08 s). Compare a mix with its own voice-alone score (GTA v1 −3.2 vs 0.5; v2 mix −1.5); calibrate with Demucs stems when available.
- "longest VO gap" in the references includes speech inside source clips (WhisperX transcribes them); in our own projects words.json excludes inserts, so ignore that row for ours.
- Brightness/saturation use Y and YCrCb chroma at 160 px; ffmpeg signalstats on the same reels: SATAVG 2.3–11.5, YAVG 59–113 (median ≈ 86).
