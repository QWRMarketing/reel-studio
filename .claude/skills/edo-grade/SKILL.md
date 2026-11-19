---
name: edo-grade
description: Post stage 8c of the edo reel machine. The look and finish: edo's low-key grade on footage (crushed blacks, ~0.7 saturation), receipts and pages kept bright, vignette and fine grain over everything, and per-shot fixes. It measures every shot on an export (exposure, blown highlights, saturation, brightness jumps at cuts, whether the white subtitles sit on a bright patch) and writes the fixes back as data. Use after a first export exists, or when the user says the grade is off, a shot is too bright or dark, the cut flickers between shots, the captions are hard to read on a shot, or wants a LUT or a different look.
---

# edo grade and finish

Reads `06-cut/cutplan.json`, `07-captions/captions.kino.json`, an export (`08-post/export/*_raw_*.mp4`). Writes
`08-post/look-report.md` and per-shot fixes (`dim`, `grade`) in `04-visuals/shotlist.json`, which a rebuild applies.

Who does what (`edo-shared/roles.md`):
- **look_check.py** measures every shot, locally and for free.
- **Claude** decides the fixes and checks the flagged stills by eye.
- **Kino** renders. Re-checking after fixes costs one `projectScreenshot` of only the changed shots, or one more
  export at the end. `listLuts` is 1 call, and only when a LUT is wanted.
- **The user** approves the look on 3–4 stills.

## The look (style-bible §3 Finish)
These are already in the generator and kit, so most reels need no grading work:
- **Footage:** `colorCorrection({exposure: -0.29, contrast: 1.08, highlights: -0.15, saturation: 0.7})`, the
  `GRADE` constant in `build_kino.mjs`. Edo's measured luma is p10/p50/p90 ≈ 7–16 / 36–64 / 100–130 in case
  files; investigations run brighter because pages fill the frame.
- **Pages and receipts:** not graded. The Lift-out page falls back to brightness 0.26 by itself.
- **Everything:** kit `Finish`, a soft vignette (0.32 at the corners) plus 6 % fine grain.
- **Big type over footage:** the plate dims to 0.5–0.65 (`Stat`, `CoinedTitle`).

## Check
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-grade/scripts/look_check.py" "<reel>" "<export.mp4>" [--write-dims]
```
For each shot it reports p10, p50, p90 and saturation, and flags:
- footage outside p50 30–95, blown highlights (p90 > 235), or oversaturation;
- a brightness jump of more than 45 between neighbouring footage shots (edo's median is 23);
- a black-slate shot that isn't black;
- a bright subtitle zone (p75 > 170 under white type).

`--write-dims` writes a suggested `dim` (0.2–0.5) onto those shots. Rebuild the cut afterwards.

## Fixes (data, never hand edits in Kino)
| Flag | Fix in shotlist.json | Then |
|---|---|---|
| subtitle zone bright | `dim: 0.3–0.5`, or move the phrase (`captions.kino.json` style/jumps) | rebuild |
| too bright footage | `dim: 0.2–0.35`, or a per-shot `grade` override (exposure −0.5) | rebuild |
| too dark | `grade: {exposure: 0}` on that shot (lifts it out of the global −0.29) | rebuild |
| brightness jump | dim the brighter shot, or reorder the two shots inside the beat | rebuild |
| oversaturated | `grade: {saturation: 0.55}` | rebuild |
| looks flat everywhere | the grade constant itself (all shots): contrast 1.12, highlights −0.2; or a LUT (`listLuts`, then `lut({id, intensity: 0.4})`) | rebuild + re-check |

Per-shot `grade` overrides merge over the global `GRADE` in the generator. Keep overrides rare: a look is one decision,
not 80 small ones. Re-check only what changed: one `projectScreenshot` of those times, or the final export.

## Roadblocks
| Problem | Fix |
|---|---|
| Screenshots look brighter or darker than the export | contact sheets misreport brightness; judge from the export or full-size stills |
| A source is HDR/log and looks washed out | conform it to Rec.709 before import (ffmpeg `zscale`), or a log→709 LUT in Kino |
| Archive film is already crushed | don't dim it more; `grade: {exposure: 0, contrast: 1.0}` keeps its texture |
| Two overlapping videos with effects render black in Kino | the generator doesn't overlap them; if a hand edit did, remove one effect chain |
