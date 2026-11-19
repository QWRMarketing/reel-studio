# EP3 "It could have been India", Part 2: motion beats

Style spec: `LOOK_AND_FEEL.md` §12 (MM beats). Brief: `../BRIEF.md`. 1920×1080, 25 fps, smooth clock, crisp (no shutter, no smear), grain 0.06 at the final render.

## PAGE
- **Problem:** Part 2 argues that India lost eight years of chipmaking and now has a reason to make chips again. Three lines of the VO are abstract: "eight years is four generations", "137 suppliers", and "somewhere to go".
- **Audience:** YouTube viewers of a QWR documentary series. Smart, not engineers.
- **Goal:** make each of those three lines a physical thing you can watch happen.
- **Emotion:** mm4 is loss, mm12 is scale, mm13 is relief and connection.

## World (one per beat, all from the Part 1 bible)
| beat | ground | light | depth / texture | picture source | sound (cues for the editor) |
|---|---|---|---|---|---|
| mm4 | concrete | warm lamp top-left, vignette 0.5 | brushed-steel ruler, engraved years, real wafer photo (India, charred), 4 procedural wafers | `media/wafer.jpg` (real), procedural die grids (illustrative) | riser under the bracket, metal hit ×4 on the drops |
| mm12 | paper | lamp drifting right | polaroid print, steel map pins, ink threads | `media/qwr_print.jpg`, a frame of QWR's own XR video (real) | pin taps during the rings, riser, impact on 137 |
| mm13_close | paper | lamp on the headset print | two polaroids, chip packages sliding between them, ink bracket | `media/scl_print.jpg` (SCL Mohali, real, logo cropped), `media/qwr_print.jpg` | paper slide ×2, metal hit when the chips arrive |

## Hero moment
mm12: the counter *causes* the picture. Every time it steps, that many pins hit the paper around the QWR headset. Then 137 threads pull in toward the one product.

## Beats
| beat | frames (in rig) | role | buys | copy on screen | what moves | ends on (action) |
|---|---|---|---|---|---|---|
| mm4 | 0–83 (83 f, 3.32 s) | turn | The viewer feels eight years as distance: in that time the world moved four steps ahead. | `.mid` "**Eight years** is" (red = India's turning point), `.big` "four generations." | Camera pulls back 1.2→1.0 while the red bracket races 1989→1997. Then four wafers with ever-finer die grids slam in at 1991/93/95/97. | Glint across the 1997 wafer, then a hard cut. |
| mm12 | 83–173 (90 f, 3.60 s) | proof | The viewer feels how many hands one Indian headset needs: 137 is not a stat, it is pins on a table. | `.big` "137 suppliers." (counter in the line) | The counter steps 0→137 and each step drops that many pins in three rings. The camera pulls back as the rings widen. 137 ink threads then draw in to the headset print while the camera leans back in (1.0→1.09). | The last threads land, and a glint crosses the print. |
| mm13_close | 173–248 (75 f, 3.00 s) | turn → close | The viewer sees the loop close: a fab in India now has a device in India to feed. | Print margins: "Built in India" (headset) and "Made in India" (fab). No headline, so the "go." slam two beats later stays unspent. | The headset print drops (already mid-drop at frame 0). The camera pulls back as the SCL print drops in on the left. 20 chips slide out from under the fab print and tuck under the headset print, which is the larger print (the hero). The bracket draws under both. | The headset print takes the last chip (a 1-frame settle), then a glint and a hard cut. |

Importance: mm12 is "the point" (1 of 3).

**Picture with the text covered:**
- mm4: a red line outruns the camera, then four wafers land.
- mm12: pins ring a headset, then threads converge.
- mm13: chips travel from a fab to a headset.

All three read without words.

## Gates checked on paper
- **G1:** Text is ≥ 46 px (0.043 H). The hero objects fill ≥ 0.55 W (the mm4 span, the mm12 ring field, the mm13 print pair).
- **G3:** Each beat ends on an action, not a held card.
- **G4:** One hero per frame: the span, the ring, and the pair joined by the flow.

## Retiming
Word onsets and the counter landing are constants at the top of the script in `index.html` (`T4`, `LAND12`, `T13 = {built, fab, chips0, made}`), in frames from each beat's first frame. Move them to the real VO and re-render.
