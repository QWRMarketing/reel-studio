# Machine critic — GTA

Video `out/gta-world-model.mp4` · 84.5 s · cuts from storyboard · compared with 8 reference reels.

## 1. Ours vs the references

| metric | ours | refs p10 | refs median | refs p90 | verdict |
|---|---|---|---|---|---|
| cuts / min | **67** | 41 | 51 | 72 | ✅ |
| median shot (s) | **0.74** | 0.64 | 0.78 | 1.09 | ✅ |
| mean shot (s) | **0.88** | 0.83 | 1.17 | 1.44 | ✅ |
| shot-length variation (CV) | **0.62** | 0.89 | 0.96 | 1.07 | ⬇ below |
| flash shots < 0.45 s (%) | **21** | 15 | 25 | 37 | ✅ |
| shots < 1 s (%) | **69** | 46 | 58 | 76 | ✅ |
| holds ≥ 2 s per min | **5.7** | 3.5 | 7.6 | 8.9 | ✅ |
| longest hold (s) | **3.0** | 5.5 | 6.0 | 7.0 | ⬇ below |
| brightness jump at cut, median | **37.8** | 26.3 | 31.4 | 37.8 | ⬆ above |
| brightness jump at cut, p90 | **150.0** | 73.3 | 126.1 | 170.5 | ✅ |
| eye-trace jump at cut, median | **0.103** | 0.067 | 0.086 | 0.100 | ⬆ above |
| eye-trace jump at cut, p90 | **0.169** | 0.163 | 0.178 | 0.215 | ✅ |
| motion-speed jump at cut, p90 |ln| | **2.05** | 1.66 | 1.91 | 3.04 | ✅ |
| motion direction flips at cut (%) | **5** | 1 | 2 | 4 | ⬆ above |
| in-shot motion, median (px/f) | **0.19** | 0.07 | 0.15 | 0.18 | ⬆ above |
| frozen shots > 0.8 s (%) | **14** | 6 | 8 | 27 | ✅ |
| zoom rate p90 | **0.207** | 0.098 | 0.128 | 0.195 | ⬆ above |
| brightness (median shot) | **96** | 52 | 83 | 94 | ⬆ above |
| chroma saturation (median shot) | **5.4** | 4.3 | 7.1 | 10.7 | ✅ |
| grade step between shots, p90 | **148.9** | 71.5 | 120.2 | 170.2 | ✅ |
| audio RMS median (dBFS) | **-14.1** | -15.6 | -14.6 | -14.1 | ✅ |
| audio RMS 10th pct (dBFS) | **-19.7** | -25.5 | -22.8 | -21.3 | ⬆ above |
| dead-air gaps / min | **0.00** | 0.00 | 0.00 | 0.24 | ✅ |
| sudden level jumps / min | **7.8** | 4.9 | 17.4 | 25.8 | ✅ |
| click transients / min | **5.0** | 2.0 | 3.9 | 5.0 | ✅ |
| cuts on an audio onset (%) | **77** | 58 | 64 | 76 | ⬆ above |
| cuts on a detected beat (%) | **34** | 19 | 28 | 31 | ⬆ above |
| cuts within 0.1 s of a word onset (%) | **88** | 61 | 72 | 87 | ⬆ above |
| cuts inside a word (%) | **7** | 5 | 15 | 18 | ✅ |
| cut → nearest word onset, median (s) | **0.01** | 0.04 | 0.07 | 0.08 | ⬇ below |
| words / s | **2.91** | 2.95 | 3.16 | 3.72 | ⬇ below |
| longest VO gap (s) | **3.36** | 0.41 | 0.61 | 1.76 | ⬆ above |
| music+SFX bed under voice (dB, word-gap estimate) | **-3.2** | 1.3 | 3.8 | 6.2 | ⬇ below |
| CLIP picture↔words match, median | **0.246** | 0.239 | 0.248 | 0.258 | ✅ |
| CLIP picture↔words match, p10 | **0.207** | 0.203 | 0.214 | 0.217 | ✅ |

## 2. Worst moments (ranked)

| # | time | kind | score | what the machine sees |
|---|---|---|---|---|
| 1 | 0:59.60 | cut | 2.78 | brightness jumps -165 (refs p90 ±138) without a flash to motivate it; motion speed changes ×26.7 across the cut (0.02→1.78 px/f) |
| 2 | 0:22.36 | cut | 2.68 | eye-trace jumps 0.26 of frame (refs p90 0.19) — the eye has to hunt for the subject; brightness jumps -183 (refs p90 ±138) without a flash to motivate it |
| 3 | 0:08.99–0:10.37 | read | 2.57 | code card with ~13 words held 1.38 s; needs ≈ 3.5 s to read |
| 4 | 0:18.28 | cut (zoom-blur) | 2.41 | brightness jumps -167 (refs p90 ±138) without a flash to motivate it; motion speed changes ×11.8 across the cut (0.00→0.54 px/f) |
| 5 | 0:23.44 | cut | 2.1 | eye-trace jumps 0.21 of frame (refs p90 0.19) — the eye has to hunt for the subject; camera/subject motion reverses direction across the cut |
| 6 | 0:35.96 | cut | 2.03 | motion speed changes ×8.4 across the cut (0.21→2.16 px/f); camera/subject motion reverses direction across the cut |
| 7 | 0:01.84–0:02.08 | shot | 1.78 | zoom rate +0.405 beyond refs p95 0.227 — reads as an aggressive punch |
| 8 | 0:09.00–0:10.36 | shot | 1.74 | zoom rate +0.237 beyond refs p95 0.227 — reads as an aggressive punch; picture barely matches the words (CLIP 0.206 < refs p10 0.211): “reacts. Every one of those reactions was” |
| 9 | 0:32.96 | cut | 1.72 | eye-trace jumps 0.33 of frame (refs p90 0.19) — the eye has to hunt for the subject |
| 10 | 0:57.32–0:59.59 | read | 1.67 | headline card with ~15 words held 2.28 s; needs ≈ 3.8 s to read |
| 11 | 0:49.24–0:50.32 | shot | 1.62 | zoom rate +0.368 beyond refs p95 0.227 — reads as an aggressive punch |
| 12 | 0:00.00–0:00.56 | shot | 1.58 | zoom rate +0.360 beyond refs p95 0.227 — reads as an aggressive punch |
| 13 | 0:29.16 | cut | 1.52 | brightness jumps -210 (refs p90 ±138) without a flash to motivate it |
| 14 | 0:11.63–0:13.97 | read | 1.52 | code card with ~13 words held 2.34 s; needs ≈ 3.5 s to read |
| 15 | 0:28.32–0:29.18 | read | 1.51 | search card with ~4 words held 0.86 s; needs ≈ 1.3 s to read |
| 16 | 0:25.48 | cut | 1.46 | eye-trace jumps 0.28 of frame (refs p90 0.19) — the eye has to hunt for the subject |
| 17 | 0:34.72–0:35.12 | shot | 1.4 | zoom rate +0.319 beyond refs p95 0.227 — reads as an aggressive punch |
| 18 | 0:04.96–0:05.54 | zoom | 1.35 | camera scales 1.00→1.55 (×1.55) in 0.6 s; craft limit ≈ ×1.15 per push |
| 19 | 1:06.24 | cut | 1.31 | motion speed changes ×15.0 across the cut (0.00→0.70 px/f) |
| 20 | 0:16.80–0:18.28 | shot | 1.29 | frozen for 1.5 s (motion 0.00 px/f, refs p10 0.00) — add drift/push |
| 21 | 0:13.44 | audio | 1.28 | audio level rises 15 dB in 100 ms |
| 22 | 0:02.08 | cut | 1.27 | eye-trace jumps 0.24 of frame (refs p90 0.19) — the eye has to hunt for the subject |
| 23 | 0:45.72 | cut (zoom-blur) | 1.27 | motion speed changes ×13.9 across the cut (0.03→1.08 px/f) |
| 24 | 0:51.20 | cut | 1.24 | motion speed changes ×0.1 across the cut (1.20→0.05 px/f) |
| 25 | 0:41.96 | audio | 1.22 | audio level rises 15 dB in 100 ms |
| 26 | 0:07.76–0:08.00 | shot | 1.2 | zoom rate -0.272 beyond refs p95 0.227 — reads as an aggressive punch |
| 27 | 0:22.36–0:23.44 | shot | 1.16 | frozen for 1.1 s (motion 0.00 px/f, refs p10 0.00) — add drift/push |
| 28 | 0:39.95–0:41.01 | zoom | 1.15 | camera scales 1.00→1.35 (×1.35) in 1.1 s; craft limit ≈ ×1.15 per push |
| 29 | 0:53.07–0:54.80 | zoom | 1.14 | camera scales 1.12→1.50 (×1.34) in 1.7 s; craft limit ≈ ×1.15 per push |
| 30 | 0:12.14 | audio | 1.12 | audio level drops 13 dB in 100 ms |
| 31 | 0:32.67 | audio | 1.12 | audio level drops 13 dB in 100 ms |
| 32 | 0:21.00 | cut | 1.11 | eye-trace jumps 0.21 of frame (refs p90 0.19) — the eye has to hunt for the subject |
| 33 | 1:05.32–1:06.24 | shot | 1.11 | frozen for 0.9 s (motion 0.00 px/f, refs p10 0.00) — add drift/push |
| 34 | 0:30.51 | audio | 1.1 | audio level drops 13 dB in 100 ms |
| 35 | 1:13.82–1:14.36 | zoom | 1.1 | camera scales 1.00→1.30 (×1.30) in 0.5 s; craft limit ≈ ×1.15 per push |
| 36 | 0:31.16 | audio | 1.09 | audio level rises 13 dB in 100 ms |
| 37 | 0:31.67 | audio | 1.08 | audio level drops 13 dB in 100 ms |
| 38 | 0:27.72 | cut (invert) | 1.07 | eye-trace jumps 0.20 of frame (refs p90 0.19) — the eye has to hunt for the subject |
| 39 | 1:16.00 | cut | 1.07 | brightness jumps -148 (refs p90 ±138) without a flash to motivate it |
| 40 | 1:09.12 | cut (whip) | 1.06 | motion speed changes ×8.9 across the cut (0.18→2.01 px/f) |

Flag counts: cut 26, shot 23, audio 18, caption 6, zoom 5, read 4

Thresholds (pooled reference cuts/shots): eye 0.190, dluma 138.238, speed 2.068, zoom 0.227, motion_lo 0.001, clip_lo 0.211, to_word 0.172
