# Final QA · smoke_v1.mp4

| result | check | detail |
|---|---|---|
| PASS | frame | 1440x1080 (want 1440x1080) |
| PASS | fps | 30.00 fps (want 30) |
| PASS | codecs | h264 / aac 48000 Hz |
| WARN | length | 12.9 s (edo 64–112 s) |
| FAIL | matches cut | export 12.87 s vs cut 12.00 s |
| PASS | loudness | -14.0 LUFS (want -14 ±0.5; run master.py) |
| PASS | true peak | -2.0 dBTP (want ≤ -1.0) |
| PASS | opens on picture | black at start: [] |
| FAIL | no stray black | black stretches outside the pivot slate: [(12.0, 12.833333)] |
| WARN | CTA holds to the end | the last frame is picture (edo has no end card; a ≤ 0.3 s fade is fine) |
| PASS | no long silence | silence > 1.2 s at [] |
| WARN | topic approved | 01-topic/BRIEF.md line 1 |
| WARN | script approved | 02-script/SCRIPT.md line 1 |
| PASS | receipts approved | no PROPOSED rows |

→ 2 FAIL
