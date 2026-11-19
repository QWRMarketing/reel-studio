# Final QA · ai-bubble_v1.mp4

| result | check | detail |
|---|---|---|
| PASS | frame | 1440x1080 (want 1440x1080) |
| PASS | fps | 30.00 fps (want 30) |
| PASS | codecs | h264 / aac 48000 Hz |
| PASS | length | 97.1 s (edo 64–112 s) |
| PASS | matches cut | export 97.07 s vs cut 97.07 s |
| PASS | loudness | -13.9 LUFS (want -14 ±0.5; run master.py) |
| PASS | true peak | -1.9 dBTP (want ≤ -1.0) |
| PASS | opens on picture | black at start: [] |
| FAIL | no stray black | black stretches outside the pivot slate: [(89.366667, 89.933333)] |
| PASS | CTA holds to the end | the last frame is picture (edo has no end card; a ≤ 0.3 s fade is fine) |
| PASS | no long silence | silence > 1.2 s at [] |
| PASS | topic approved | 01-topic/BRIEF.md line 1 |
| PASS | script approved | 02-script/SCRIPT.md line 1 |
| FAIL | receipts approved | no PROPOSED rows |

→ 2 FAIL
