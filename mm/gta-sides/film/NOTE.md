# NOTE: "The Map" (14.6 s, 16:9, 25 fps). motionmaxxing runtime + Metromedia captions

VO: "Side one says: make the map bigger. Sam Altman, Dario Amodei, Zuckerberg. More data centers, more GPUs. If the map is
big enough, the world will start to feel real. Side two says: a bigger map won't make the world react."

## The one idea
The GTA map is the argument. Side one's bet is literal: make the map bigger. Side two's answer: a bigger map stays dead.
Every beat happens on one physical world, a table of photo tiles cut from the GTA VI trailers, with one light. One accent,
pink, means one thing: compute, i.e. side one's bet on scale.

## Beats and what each buys
| time | VO | picture | buys |
|---|---|---|---|
| 0–1.1 s | Side one says: | A black seam splits the table and only the left half is lit; one live GTA tile (ocean, R11) sits on it. | There are two camps; this is the first. |
| 1.1–2.1 s | make the map bigger. | The seam whips off, the camera pulls back, and rings of GTA tiles slam down around the first one. | Side one's plan is scale, shown literally. |
| 2.1–4.8 s | Sam Altman, Dario Amodei, Zuckerberg. | The board tilts. Each founder drops onto it as a photo standee on their own name, with a pink mission marker and logo at their feet and their name stamped on the ground; the camera whips between them. | These are the players on side one. |
| 4.8–6.8 s | More data centers, more GPUs. | The whole board flips, tile by tile, into real data-center aerials (Ashburn, Council Bluffs). Real H100 photo prints rain down in hard steps. Pink haze grows. | The map is being paved with compute. |
| 6.8–8.2 s | If the map is big enough, | The camera pulls back as the map runs to the horizon. | Scale without end. |
| 8.2–10.0 s | the world will start to feel real. | Dive into one tile. It de-pixelates in steps (64, 32, 16 px), then cuts to the crisp live GTA bar on "real." | The promise: big enough feels real. |
| 10.0–11.3 s | Side two says: | The light moves. Side one's world is shoved into the left half and dims; the right half is lit, with a frozen GTA explosion card. | The second camp answers. |
| 11.3–14.6 s | a bigger map won't make the world react. | Left: the map pulls back even bigger, then freezes grey on "won't" and the music cuts to silence. Right: on "react." the frozen card bursts to fill its half (flash, shake) and plays fire, then cops, then crowds, a callback to the hook. | Size is not reaction. |

## What is real and what is built
- **Real:**
  - GTA VI trailer footage (approved receipts)
  - Commons photos of the three founders, Ashburn and Council Bluffs data centers, and the H100
  - official logos
  - Artlist footage stills, music and SFX
- **Built:** the table, tiles, standees, markers, labels and haze. Nothing is AI-generated.

## Checks
- `lint.mjs`: GATE G5 PASS.
- `look.py` numbers: see the bottom of this note after the final render.

## Gates on the final (`look.py final.mp4 --expect 14.6 --expect-audio`)
- G0 PASS: 14.60 s, 1920x1080, 25 fps, audio present.
- G2 PASS: no run of more than 3 flat frames.
- G3 PASS: ends mid-motion; the final shot is 0.44 s (3 %).
- Audio: −13.6 LUFS integrated, true peak −1.4 dBFS, LRA 1.9 LU.
- G5 (`lint.mjs`): PASS.
- G1 and G4, by eye on `look-final/sheet.jpg`:
  - Names, logos and captions read at full size.
  - Each frame has one hero: a founder, the map, the tile or the explosion.
  - Busiest moment: the 1.2 s ring slam.

## Still to improve
- The horizon reveal (7.4–7.9 s) shows a few dark gaps while the far map fills in ring by ring.
- The H100 prints are small at the wide angle.
- No motion-blur pass (`--shutter`) yet: it costs about 4x the render time.
