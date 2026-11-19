# Receipts: GTA full cut (Kino project "GTA", 2026-10-31)

Every third-party clip, still and headline in the finished video, with the exact window used. Windows for the body come
from `kino/shots.json` (written by `kino/build-kino.mjs`). The locked hook and "The Map" segment keep their own receipts
(`../gta-hook/CREDITS.md`, `../../../../mm/gta-sides/film/CREDITS.md`); all of those come from the list below too.

## Approved 2026-10-21 (see `../gta-world-model/RECEIPTS.md` for sources and section times)
| id | what | used here (source s) | shot |
|---|---|---|---|
| R1 | GTA VI Trailer 2: vehicle tumbling | 0.00–1.08 | a01 "Crash a car" |
| R2 | GTA VI Trailer 2: car burning beside police | 1.25–2.01 | a06 "Fire." |
| R3 | GTA VI Trailer 1: in-game social feed | 0.85–1.41 | a03 "reacts." |
| R4 | GTA VI Trailer 1: police bodycam raid | 0.90–1.54 | a04 "Cops." |
| R5 | GTA VI Trailer 1: Weazel News aerial pursuit | 0.15–0.75 | a02 "the whole city" |
| R6 | Google DeepMind Genie 3 demo | 0.40–2.04 | a10, tagged "Genie 3 · Google DeepMind" |
| R7 | World Labs Marble demo | 0.00–1.35 (0.75× speed, dimmed) | b09 under "$8.2 billion" |
| R8 | Sutskever NeurIPS 2024 slide (third-party upload) | 0.50–1.46 | a19, "We have but one internet" highlighted |
| R9 | NVIDIA Cosmos | 0.30–1.14 and 2.30–4.46 | a11, a24, tagged "Cosmos · NVIDIA" |
| R10 | NVIDIA Cosmos warehouse | 0.30–2.38 | a13 Droste dive |
| R11 | GTA VI Trailer 1: ocean/beach aerial | 0.20–2.04 | a26, into the map |
| R12 | GTA VI Trailer 1: dirt bikes + Weazel News | 0.00–2.16 (0.9× speed) | b12 |
| R13 | Lex Fridman #416: LeCun (muted) | 0.10–1.30 | b01, tagged "Yann LeCun" |
| R15 | GTA VI Trailer 1: wetland / beach | 0.60–2.04, and a still at 2.6 s | a12, a09 (boxes) |
| R16 | GTA VI PS5 Launch Trailer: night chase | stills at 0.1 / 0.4 / 0.7 / 1.0 s | a17 film strip |
| R18 | GTA VI Trailer 2: aerial of the Keys | 0.30–1.50 | a07 "Rockstar spent years" |
| R19 | GTA VI Trailer 2: bar crowd | 1.30–1.86 | a05 "Crowds." |

## New, approved by the user on 2026-10-31 (one batch; downloaded through Kino into its library)
| what | source | used (source s) | shot |
|---|---|---|---|
| IIHS: 1959 Chevrolet Bel Air vs 2009 Malibu crash test | IIHS, https://www.youtube.com/watch?v=C_r5UJrxcck | 5.62–6.14 | a22 "by crashing", tagged "IIHS crash test" |
| FRANCE 24 English: "AI pioneer Yann Le Cun reportedly quits Meta…" (chyron "Meta loses AI visionary") | https://www.youtube.com/watch?v=a4IzEPEZX4E | 178.20–179.56 and 63.50–65.34 | b02, b03 |
| Euphoria (NaturalMotion) 2009 developer interview, archive upload by NeoGamer | https://www.youtube.com/watch?v=BtUwD_yGoSI | 55.7–57.7 at 2× (skeleton → virtual muscles) | a08, tagged "Euphoria · NaturalMotion · physics behind GTA IV" |

Declined: the PS5 hardware reveal (not downloaded; "runs on a console" uses Artlist A10 instead).

## Documents
- **AMD newsroom**, "AMD to Acquire World Labs to Advance the Future of AI Compute", 28 Sept 2026 —
  https://newsroom.amd.com/news/amd-acquire-world-labs/ (screenshot `../gta-world-model/img/amd_worldlabs.png`), b08.
- **TechCrunch**, Anna Heim, 9 March 2026: "Yann LeCun’s AMI Labs raises $1.03B to build world models" —
  https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/ — headline quoted
  word for word (checked 2026-10-31) and set as a printed page, b05.

## Script facts
Checked against `../gta-world-model/FACTS.md`. Three lines were changed from the user's draft before voicing:
LeCun "quit after twelve years as chief AI scientist" → "Meta's chief AI scientist, quit after twelve years" (he was
chief AI scientist 7 of those 12); World Labs "just got bought by AMD" → "just agreed to sell … to AMD" (announced
28 Sept 2026, not closed); "hand-writing every one of those rules" → "hand-building every one of those reactions".

## Render copies
For the local render, IIHS, France 24 and Euphoria were conformed to 25 fps (full length, same timestamps) in
`docu-reel/work/gta-kino-conform/`; the Kino library keeps the original downloads in `%USERPROFILE%\Videos\Kino\YouTube\`.
