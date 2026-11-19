# NOTE: Capital is returning to atoms (17.4 s, silent; motionmaxxing test #2, 2026-10-23)

Deliverables:
- `final.mp4`: 1920x1080, 30 fps, 17.40 s, shutter 180° x 8 sub-frames, grain 0.03.
- `index.html`: the editable source.
- `STORYBOARD.md`: the plan.
- `../compare_docureel_left_vs_motionmaxxing_right_first6s.mp4`: the only part both films share, "That's why investors keep
  saying it. Capital is returning to atoms." Left is vibe-30 (docu-reel) at 25.25–31.25 s with its voiceover; right is this
  film's first 6 s, silent.

## The one idea, and why
Code is weightless and atoms have mass.
- Code is grey glyphs on paper that drift up and, on "cheap.", blow away.
- Atoms are dark steel objects that crash onto concrete, cast shadows, and don't move when hit.
- Capital is shown as weight: the five hard-tech objects fall as blocks into two piles that count to the real numbers.
- The ending rings the atom with those five objects: the moat.

Why: the copy itself is code vs atoms, light vs hard, so the film performs that contrast on two real surfaces instead of
illustrating each noun.

## Beats and what each buys
| Beat | Time | Buys |
|---|---|---|
| 1 Hook | 0–2.87 s | Investors are saying something. Weightless code drifting on paper; the line builds at speech rhythm and leans into the cut. |
| 2 Turn | 2.87–6.13 s | Atoms are heavy and real. The atom crashes onto concrete from 3.5×, then the camera whips across the floor to chip, reactor, rocket, shield and robot, each landing on its word. |
| 3 Proof | 6.13–12.00 s | The money is real and it nearly doubled. Blocks fall into two piles while gauge readouts beside them climb to $26 billion (first half of 2025) and $47 billion (first half of 2026). The camera starts close on the 2025 pile and pulls back to reveal the 2026 pile. |
| 4 Turn | 12.00–13.33 s | Code lost its value. Back on paper: on "cheap." the code scatters away. |
| 5 Close | 13.33–17.40 s | Hard is the moat. On "hard." the atom takes a hit, the camera shakes, and the atom stays put. The camera pulls back, the five objects ring it, a red ring draws through them, and the ring keeps turning. |

## What is real, rebuilt, or illustrative
- **Copy:** verbatim from the vibe-30 script ("CAPITAL IS RETURNING TO ATOMS"), split across the beats.
- **Numbers:** Crunchbase News (physical-AI venture funding, H1 2026): $26.4B in H1 2025 and $47.4B in H1 2026. Checked
  2026-10-23; the script rounds to 26 and 47. The block counts (26 and 47) are a picture of the numbers, one block per
  billion, not data about deals.
- **Illustrative:** every object and icon. Lucide 1.53.0 line icons (ISC): atom, cpu, radiation, rocket, shield, bot.
  "Reactors" uses the radiation mark and "Humanoids" uses the robot head, the closest Lucide shapes.
- **Real surfaces:** photographed CC0 scans from ambientCG, Paper001 (code) and Concrete034 (atoms).
- **Type:** Heros, the series' Helvetica stand-in.
- **Generated:** nothing (no AI images). Full list in `CREDITS.md`.

## Gates (numbers from the scripts)

From `look.py final.mp4 --out look-final --expect 17.4`:

| Gate | Result |
|---|---|
| G0 render exists | PASS. Duration 17.40 s matches --expect 17.40 s; audio none (not required). |
| G2 no empty frame | PASS. No run of more than 3 flat frames. |
| G3 end card hold, CTA share | PASS. End hold 0.97 s (0.6–1.4); final shot 4.07 s = 23 % of the film (≤ 25 %). |

Cuts at 2.87, 6.13, 12.00 and 13.33 s. look.py also counts the two readout show events (5.93, 8.73 s) as cuts, a known
limit, so its "7 shots, min 0.20 s" includes them.

Motion: mean frame-to-frame luma change 2.3/255, below the human band (median 6.8, IQR 4.4–9.8). This is a question, not a
gate: the film is calm, with big moves at the whips, the drops and the pull-back, and slow drift and a moving key light on
the holds.

`lint.mjs index.html`: **GATE G5 PASS**, with one WARN. D1 "left-anchored single-line headline" for the "$26 billion"
readout at x 0.14–0.37 beside the 2025 pile, 8.4–11.7 s. It is the pile's gauge, not a headline block. An earlier D1 warning
on large code glyphs was fixed by capping glyph size.

Seek self-test (`?selftest`): PASS, 30 samples, 855 elements, 0 mismatches.

G1 and G4 were judged by eye on `look-final/sheet.jpg`, with no script number:
- **G1:** the words are 112 px (0.10 H), the readouts 76 px, the icons 340 px.
- **G4:** one hero per frame: the line, the atom, each object, the piles as one group, the ring.

## The 16 sheet frames, one sentence each
1. Paper with grey code glyphs drifting up; "That's why investors" rising word by word.
2. "That's why investors keep saying it." small, and "Capital" arriving big where it will sit.
3. "Capital is returning to", leaning down into the cut.
4. Concrete: the steel atom with its red nucleus has landed; "atoms." in red; "Into hard tech." building above.
5. A whip across the floor: the reactor mark and its word smeared by the shutter.
6. The robot head on concrete, "Humanoids." under it.
7. Close on the first pile: blocks dropping, the readout beside it at "$20 billion".
8. The 2025 pile complete at "$26 billion", "first half of 2025" under it.
9. Pull-back: the 2026 pile starting beside it, its readout at "$16 billion".
10. Both piles, the 2026 readout climbing ("$38 billion").
11. The 2026 pile nearly full at "$46 billion", the last blocks still falling.
12. Back on paper: "Code is getting" building over the code glyphs.
13. Concrete: the atom, "Atoms" building under it.
14. "Atoms are still hard." with "hard." in red (the hit frame).
15. Pull-back: the five objects flying in to ring the atom, the red ring starting to draw.
16. The end: the ring closed through all five, "And hard is the new moat." with "moat." in red, the ring still turning.

## What I would still improve
- **Sound is the biggest missing piece.** The hit on "hard.", the block drops and the whips want sound, and the film should be
  cut to the vibe-30 voice. Only the first two sentences are voiced today, so the rest needs new VO in the same voice.
- **Motion** is below the human band. The two paper beats could carry more life, and the close could push back in after the
  ring lands.
- **The icons are generic line icons.** Real cut-outs or photographed objects (a chip, a rocket, a humanoid) would make the
  "atoms" act heavier and more specific.
- **The "Reactors" mark is a radiation symbol.** It's the nearest Lucide shape, but it reads as hazard more than as a reactor.
