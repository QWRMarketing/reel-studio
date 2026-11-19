# NOTE: EP3 "It could have been India", Part 2 motion beats

**Deliverables:** `mm4.mp4` (83 f), `mm12.mp4` (90 f) and `mm13_close.mp4` (75 f). All three are 1920×1080 at 25 fps, H.264, grain 0.06 baked in, with no audio. They were cut by frame range from `final.mp4` (248 f, 9.92 s), the three-beat rig rendered from `index.html`.

**Style spec:** `LOOK_AND_FEEL.md` §12 (the Part 1 bible). **Brief:** `../BRIEF.md`. Where the two disagreed, the bible won.

## The idea
Each beat turns one abstract line of the VO into an object you can watch happen, built from the same materials as Part 1: concrete, paper, steel and polaroid prints. Red is used only for India's turning point.

| beat | buys |
|---|---|
| mm4 | The viewer feels eight years as distance. A red bracket outruns the camera from 1989 to 1997, and four wafers with ever-finer die grids land beside India's charred 1989 wafer. |
| mm12 (hero) | The viewer feels how many hands one Indian headset needs. The counter *drives* the pins, so each step drops that many pins around the QWR print. At 137, the threads pull in to the one product. |
| mm13_close | The viewer sees the loop close. Chips leave a fab print ("Made in India") and tuck under the headset print ("Built in India"), and the bracket joins them. There is no headline, so the "go." slam at 1:41.6 stays unspent. |

## Real vs illustrative
- **Real photographs:**
  - `media/wafer.jpg`: the 1989 wafer, grayscale and charred.
  - `media/qwr_print.jpg`: a frame from QWR's own XR video.
  - `media/scl_print.jpg`: SCL Mohali, with ThePrint's logo cropped out.
- **Illustrative (procedural):**
  - The four generation wafers. The die-grid sizes show "finer"; they are not real nodes.
  - The pins and threads. 137 is the brief's number; the pin positions are invented.
  - The chip packages and the bracket.
- **Caveat:** the SCL-to-QWR chip flow in mm13 is a metaphor. SCL stands in for "a fab in India". The beat does not claim that SCL supplies QWR. If that reading is a risk, swap `scl_print` for a generic fab photo.

## Gates (numbers quoted from the scripts)
`look.py final.mp4 --expect 9.92`:
- **G0 PASS:** duration 9.92 s matches; there is no audio, and none was planned.
- **G2 PASS:** no run of more than 3 flat frames. The longest static-ish stretch is 0.12 s, and nothing is frozen for 0.6 s or more.
- **G3 PASS:** end hold 0.00 s, so the film ends mid-motion as intended (the last chip arrives and settles). The script's "final shot 0.68 s = 7 %" is skewed by the chips' `show` events, which it counts as cuts. The real cuts are at 3.32 s and 6.92 s. Each beat is delivered as its own clip, so the share-of-film rule doesn't apply.

`lint.mjs index.html`:
- **G5 PASS.** Every check passes (no corner labels, tracked caps, counters as chrome, timecodes, progress bars or UI cards).
- The mm12 number is a VO-synced counter inside the line "137 suppliers.", not a HUD counter.

`Motion.selfTest` (`?selftest`): PASS, 30 samples, 540 elements, 0 mismatches.

**By eye on `look-final/sheet.jpg`** (these two gates have no script number):
- **G1:** all text is ≥ 46 px (≥ 0.043 H). Hero fragment widths: the mm4 span ≈ 0.76 W, the mm12 ring field ≈ 0.85 W, the mm13 print pair ≈ 0.88 W.
- **G4:** each frame has one hero. In mm13 the headset print is larger than the fab print, and the camera pulls back between them.

**Motion:** 3.1/255, below the human band (median 6.8). This is deliberate: these are documentary beats under VO, not a launch film. The holds stay alive through camera drift, lamp drift, glints and thread draws.

## What each sheet frame shows
1. **mm4:**
   - The red bracket draws from 1989 while the camera pulls back over a steel ruler on concrete. "Eight years" rises in red.
   - The grey charred 1989 wafer sits at the left.
   - The 1991 wafer slams in, then 1993, 1995 and 1997, each with a finer grid.
   - The beat ends on a glint across the 1997 wafer, with "four generations." set.
2. **mm12:**
   - The counter climbs ("18" is mid-count) as rings of steel pins land around the QWR print.
   - "137" lands, a shake hits, and "suppliers." rises.
   - The threads draw in to the print while the camera leans in.
   - The beat ends on a glint across the print.
3. **mm13:**
   - The headset print is already mid-drop at the cut and "Built in India" rises.
   - The camera pulls back, the SCL print lands at the left, and "Made in India" rises.
   - Chips stream from the fab to the headset while the bracket draws under both.
   - The last chip lands with a small shake, then the hard cut.

## SFX cues (seconds from each beat's first frame)
- **mm4:**
  - Riser at 0.08, under the bracket.
  - Metal hits at 0.96, 1.20, 1.44 and 1.68 (wafers 1991, 1993, 1995, 1997).
- **mm12:**
  - Pin taps from 0.04 to 0.68.
  - Riser into 0.68.
  - Impact at 0.68, when "137" lands.
- **mm13_close:**
  - Paper slides at 0.00 (headset print) and 1.04 (fab print).
  - Chips start flowing at 1.32.
  - Metal hit at 2.84 (the last chip).

## Retiming
Word onsets and the counter landing are constants at the top of the script in `index.html`, in frames from each beat's start:
- **mm4:** `T4 = { eight, years, is, four, gens, drops }`
- **mm12:** `LAND12 = 17`
- **mm13:** `T13 = { built, fab, chips0, made }`

Move them to the real VO, then:
- Re-render: `render.mjs index.html final.mp4 --fps 25 --grain 0.06 --grain-seed 7`.
- Re-cut at the beat frame ranges: mm4 0–82, mm12 83–172, mm13 173–247.

## What I would still improve
- **No real VO yet:** the timing was set from the brief's numbers and an estimated speech rate. Retime to the recorded line before locking.
- **mm12 pin count:** 137 pins can't be checked by eye at speed, though the code places exactly 137. That's fine for a count meant to be *felt*.
- **mm13 opening:** the left half is empty for about the first second, while only the headset print is on screen. This is intentional (the camera is on the headset as "Built in India" is heard), but a slower pull-back could shorten it.
- **Missing source:** `mm6.mp4` is referenced in the brief but doesn't exist locally, and it wasn't built here.
