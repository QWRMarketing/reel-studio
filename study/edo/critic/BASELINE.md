# @edo.growth case-file baseline (machine-measured, 4:3 Oct 2026 reels)

5 reels measured by `engine/tools/critic/analyze.py` (WhisperX words, CLIP): DeTT3xFk3LA, DetrQZDRxxu, DegzVlvE05r, DemBfAYzjVW, DewQHvWR9h-.

| metric | p10 | median | p90 |
|---|---|---|---|
| cuts / min | 61 | 92 | 96 |
| median shot (s) | 0.47 | 0.57 | 0.85 |
| mean shot (s) | 0.62 | 0.65 | 0.97 |
| shot-length variation (CV) | 0.59 | 0.70 | 0.99 |
| flash shots < 0.45 s (%) | 15 | 34 | 49 |
| shots < 1 s (%) | 61 | 82 | 90 |
| holds ≥ 2 s per min | 1.8 | 4.6 | 5.6 |
| longest hold (s) | 2.8 | 3.7 | 5.1 |
| brightness jump at cut, median | 12.5 | 22.9 | 29.9 |
| brightness jump at cut, p90 | 61.7 | 89.5 | 103.6 |
| eye-trace jump at cut, median | 0.079 | 0.094 | 0.104 |
| eye-trace jump at cut, p90 | 0.186 | 0.210 | 0.222 |
| motion-speed jump at cut, p90 |ln| | 1.25 | 1.61 | 1.67 |
| motion direction flips at cut (%) | 0 | 1 | 2 |
| in-shot motion, median (px/f) | 0.06 | 0.08 | 0.09 |
| frozen shots > 0.8 s (%) | 7 | 12 | 32 |
| zoom rate p90 | 0.061 | 0.078 | 0.144 |
| brightness (median shot) | 40 | 57 | 74 |
| chroma saturation (median shot) | 4.9 | 7.4 | 8.1 |
| grade step between shots, p90 | 61.2 | 89.8 | 99.7 |
| audio RMS median (dBFS) | -15.8 | -15.6 | -15.2 |
| audio RMS 10th pct (dBFS) | -27.0 | -24.3 | -22.7 |
| dead-air gaps / min | 0.34 | 0.87 | 1.70 |
| sudden level jumps / min | 20.6 | 32.3 | 44.3 |
| click transients / min | 0.0 | 0.6 | 2.5 |
| cuts on an audio onset (%) | 55 | 69 | 74 |
| cuts on a detected beat (%) | 26 | 31 | 35 |
| cuts within 0.1 s of a word onset (%) | 47 | 54 | 58 |
| cuts inside a word (%) | 18 | 22 | 30 |
| cut → nearest word onset, median (s) | 0.07 | 0.09 | 0.11 |
| words / s | 2.71 | 2.88 | 3.06 |
| longest VO gap (s) | 0.82 | 2.44 | 3.37 |
| music+SFX bed under voice (dB, word-gap estimate) | 3.8 | 5.6 | 6.8 |
| CLIP picture↔words match, median | 0.245 | 0.250 | 0.257 |
| CLIP picture↔words match, p10 | 0.200 | 0.209 | 0.214 |

## Per reel

| metric | DeTT3xFk3LA | DetrQZDRxxu | DegzVlvE05r | DemBfAYzjVW | DewQHvWR9h- |
|---|---|---|---|---|---|
| cuts / min | 92 | 67 | 97 | 94 | 58 |
| median shot (s) | 0.57 | 0.73 | 0.52 | 0.43 | 0.93 |
| mean shot (s) | 0.65 | 0.89 | 0.61 | 0.63 | 1.03 |
| shot-length variation (CV) | 0.99 | 0.70 | 0.63 | 0.99 | 0.56 |
| flash shots < 0.45 s (%) | 37 | 27 | 34 | 57 | 7 |
| shots < 1 s (%) | 91 | 65 | 89 | 82 | 59 |
| holds ≥ 2 s per min | 1.9 | 4.6 | 1.7 | 5.9 | 5.2 |
| longest hold (s) | 5.9 | 3.7 | 2.5 | 4.0 | 3.4 |
| brightness jump at cut, median | 26.7 | 9.0 | 17.8 | 22.9 | 32.0 |
| brightness jump at cut, p90 | 89.5 | 49.2 | 80.3 | 92.1 | 111.3 |
| eye-trace jump at cut, median | 0.084 | 0.077 | 0.094 | 0.099 | 0.106 |
| eye-trace jump at cut, p90 | 0.210 | 0.181 | 0.195 | 0.218 | 0.225 |
| motion-speed jump at cut, p90 |ln| | 1.67 | 1.16 | 1.61 | 1.38 | 1.67 |
| motion direction flips at cut (%) | 2 | 0 | 1 | 1 | 1 |
| in-shot motion, median (px/f) | 0.10 | 0.06 | 0.09 | 0.08 | 0.06 |
| frozen shots > 0.8 s (%) | 10 | 29 | 4 | 12 | 34 |
| zoom rate p90 | 0.170 | 0.060 | 0.078 | 0.104 | 0.063 |
| brightness (median shot) | 57 | 38 | 43 | 71 | 76 |
| chroma saturation (median shot) | 5.7 | 4.5 | 7.4 | 8.1 | 8.0 |
| grade step between shots, p90 | 89.8 | 48.3 | 80.6 | 90.0 | 106.1 |
| audio RMS median (dBFS) | -15.5 | -15.1 | -15.9 | -15.7 | -15.6 |
| audio RMS 10th pct (dBFS) | -21.8 | -26.9 | -24.0 | -24.3 | -27.0 |
| dead-air gaps / min | 0.00 | 1.31 | 0.87 | 0.84 | 1.95 |
| sudden level jumps / min | 18.6 | 45.3 | 32.3 | 23.6 | 42.9 |
| click transients / min | 0.9 | 0.0 | 3.5 | 0.0 | 0.6 |
| cuts on an audio onset (%) | 73 | 75 | 47 | 68 | 69 |
| cuts on a detected beat (%) | 33 | 36 | 26 | 26 | 31 |
| cuts within 0.1 s of a word onset (%) | 47 | 57 | 54 | 47 | 60 |
| cuts inside a word (%) | 31 | 17 | 21 | 28 | 22 |
| cut → nearest word onset, median (s) | 0.10 | 0.08 | 0.09 | 0.11 | 0.07 |
| words / s | 3.12 | 2.96 | 2.84 | 2.62 | 2.88 |
| longest VO gap (s) | 0.42 | 2.44 | 1.42 | 3.62 | 3.00 |
| music+SFX bed under voice (dB, word-gap estimate) | 5.4 | 5.6 | 6.1 | 2.7 | 7.2 |
| CLIP picture↔words match, median | 0.261 | 0.250 | 0.245 | 0.245 | 0.250 |
| CLIP picture↔words match, p10 | 0.212 | 0.216 | 0.209 | 0.197 | 0.206 |
