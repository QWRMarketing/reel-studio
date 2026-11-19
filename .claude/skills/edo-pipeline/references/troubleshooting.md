# Symptom → block → fix

Read the reel's `LOG.md` first (what each block decided), then `reel.py status`. Fix the earliest block that caused
the symptom and re-run the blocks after it; don't patch the symptom at the end of the chain.

| Symptom (what the user says / what the numbers say) | Most likely block | Check | Fix |
|---|---|---|---|
| "Feels slow / boring" | first-cut pacing → voice pace → script length | `06-cut/metrics.json` vs the mode band; `03-voice/vo-check.txt` words/s; script word count | re-run `plan_shots.py --force`; tighten VO gaps; cut the softest evidence line |
| "Feels frantic / can't read it" | mode is wrong (case file pace on an investigation) | `mode:` line in SCRIPT.md; receipts getting < 0.8 s | set `mode: investigation`, re-plan; give receipts 2–3 re-crops of 1–2 s |
| "Visuals are generic / stock-y" | visual-hunt (register + want) | shotlist `want` fields: are they concrete? how many `stock` vs receipt/literal/metaphor? | rewrite wants with metaphor-map, raise receipts/literal share, use the anchor picture more |
| "That's not him / wrong person" | visual-hunt person photo | source caption, FACTS, Commons metadata | replace; gate with `--one-person`; log it |
| "Picture doesn't match what's said" | plan_shots timings or the asset in/out | `spoken` field per shot vs the asset | shift the asset's `in`, or move the cut to the next word onset |
| "Captions cover the face / receipt text" | captions placement | stills from `projectScreenshot` | `style.top/left/width` or `jumps` per phrase |
| "Captions wrong words" | voice alignment (script spelling) | words.json vs SCRIPT.md | fix SCRIPT.md, re-run align.py, phrases.py |
| "Number appears early/late" | type-events start | the word's time in words.json | set `start` to the word onset − 0.1 s |
| "Article/receipt part looks cheap" | receipt look | which `receiptLook` is set | pick/build a look from receipt-looks.md; never the edo push-vignette default |
| "Hook doesn't grab" | script hook / topic | hook options, the first 2 shots | new hook from frameworks; first shot = the strongest picture, not context |
| "Nobody comments" (after posting) | script close + topic tension | is the CTA two-sided? does the topic have two defensible sides? | rewrite the close as "X or Y?"; score tension ≥ 2 next time |
| "Nobody shares" | topic (viewer not inside it) | DNA trait "viewer inside it" | pick topics where the viewer is part of the system; 2nd person framework |
| Kino: tools missing in session | environment | `kino.py ping` | use kino.py; ask the user to open Kino; reconnect next session |
| Kino: weekly limit | budget | LOG `KINO-CALLS` lines | stop calls; keep writing the mount; batch the rest next week |
| Kino: duplicate projects | first-cut create retry | `listProjects` | keep one, record its id in kino.json, ask the user before deleting the other |
| Page receipt shows a paywall/404 | receipts capture | `R#.png` | headline.py retries Wayback automatically; else `--nojs`, else another outlet |
| Wayback "hangs" | archive.org 429 rate limit | message "Wayback rate limit" | wait (the script backs off); snapshots are cached per URL |
| WhisperX output missing | voice | run it alone and read stderr | torchcodec/pyannote warnings are harmless; re-run once; check the audio plays |

## Measuring the machine over time
After each reel is posted, add a row to `reels\RESULTS.md`:
`| slug | posted | views 48h | views 7d | likes | comments | shares | mode | framework | hook type | cuts/min | words/s | receipt look |`.
Once ~8 reels exist, compare rows: that tells us which block's choices move views, and the style bible gets updated
with *our* measurements instead of edo's.
