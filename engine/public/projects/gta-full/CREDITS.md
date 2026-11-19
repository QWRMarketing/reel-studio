# Credits — GTA full cut (Kino project "GTA", ~100 s, 1920×1080, 25 fps)

Structure: locked hook (`../gta-hook`, 7.0 s) → new VO part 1 → "The Map" (`../../../../mm/gta-sides/film`, 14.6 s)
→ new VO part 2 → end title. Footage receipts: `RECEIPTS.md`. Artlist: `ARTLIST_CREDITS.md`.

## Voice
Artlist AI voice "Gloom" (Eleven v3, American, Pro Studio), via the Artlist MCP, 2026-10-31 (253 credits). Paced and
force-aligned with `tools/voice-from-file.mjs --wps 3.0` (WhisperX), levelled to −16 LUFS for Kino (`voice_kino.wav`).

## Photos (Wikimedia Commons — the CC BY / BY-SA licences need a credit line in the post caption)
| use | file | author | licence |
|---|---|---|---|
| a20 Sutskever (panel crop) | Democratizing Deep Learning with Nervana and Google Brain (15105407149).jpg | Steve Jurvetson | CC BY 2.0 |
| a25 split grid | Sam Altman November 2022.jpg | Village Global | CC BY 2.0 |
| a25 split grid | Mark Zuckerberg (2025).jpg | Jeff Sainlar, Meta | CC BY-SA 4.0 |
| a25, b04 | Yann LeCun (41208595340).jpg | Jérémy Barande | CC BY-SA 2.0 |
| a25, b06 | Fei-Fei Li at AI for Good 2017.jpg | ITU Pictures | CC BY 2.0 |

Post-caption line: *Photos: Steve Jurvetson, Village Global, Jeff Sainlar/Meta, Jérémy Barande, ITU Pictures (CC BY /
BY-SA, Wikimedia Commons).*

## Built in Kino
Name tags, hand-drawn boxes, the glass prediction, film strip, highlighters, money counts, split grid, headline page,
Droste dive, scan, captions and finish are Remotion components in the Kino project (`components/`, `lib/style.ts`).
Kino staff templates, restyled to the film's type: **Country Map** (India, night look) and **Word Tunnel** (CTA).
Nothing in the video is AI-generated except the voice.

## Type
Arimo (Apache 2.0, Google Fonts) in the Kino-built body — TeX Gyre Heros, the Metromedia face, isn't reachable from Kino.
The locked hook and the map segment were rendered in TeX Gyre Heros (GUST licence).

## Tools
Kino (project, timeline, media library, YouTube research and download, templates), docu-reel engine (voice pacing,
WhisperX alignment, Remotion 4.0.537 render of the Kino source, −14 LUFS master, `tools/qa.mjs`), Artlist MCP (voice).
