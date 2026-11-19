# DXub7JDk8dD: "You don't need a marketing team anymore" (29 Claude marketing skills on GitHub)

## a. Header

| field | value |
|---|---|
| Views / likes / comments | 3,617 / 103 / 0 |
| Posted | 2026-04-29 (the oldest of the four) |
| Duration + format | 45.9 s (1,102 frames). **360x640**, 24 fps. Pixel sizes below are at 640 px height (x3 for 1080x1920) |
| VO | 99 words from 0.23 to 39.69 s, **2.51 words/s** (the slowest of the four). It includes one deliberate **2.2 s pause** (21.17-23.38) after "29 skills." Then a 6.1 s end card with no VO. WhisperX hears "Claude" as "Cloud" at 26.12 and "that's a bold thing" as "that the bold thing" |
| Topic | Claude has 29 ready-to-use marketing skills (the open-source "Marketing Skills for AI Agents" repo by Corey Haines on GitHub): content strategy, copywriting, cold email, launch strategy, lead magnets, churn prevention… Free, while founders pay $5,000 a month for a team |
| Hook line (0-5 s) | "You don't need a marketing team anymore. I know that's a bold thing to say, but Claude just made it true." |
| Closing line | "And most founders are still paying $5,000 a month for a team to do exactly this. The game has changed. Most people just haven't noticed yet." |
| CTA | **On screen only**: a black end card "Follow For More" (title case, white with glow) for 6.13 s while the music **swells up about 15 dB**. Nothing spoken. The IG caption says **"Watch till the end."**, but the end holds only the follow card, so there is no payoff |
| IG caption style | Restated hook + "Claude just made that possible for free." + "Watch till the end." + `#claude #ai #marketing #founders #startups` |
| Hook mechanic | **Provocative negation aimed at a role** ("You don't need a marketing team") + a self-aware hedge ("I know that's a bold thing to say") + an authority turn ("but Claude just made it true") on a Claude logo card. Opens on a **zoom-out from about 1.5x to 1.0x in 0.75 s** |

Screen share: face **21.3 s (46 %)** in 3 blocks, outdoors in a pine forest. Graphics/screen **18.5 s (40 %)** in 2 blocks, including a **17.25 s faceless run (9.25-26.50)**. End card 6.1 s (13 %).

## b. Structure map

| beat | time | what is said | what is on screen |
|---|---|---|---|
| HOOK (negation + hedge) | 0.00-4.00 | "You don't need a marketing team anymore. I know that's a bold thing to say, but Claude" | Creator MCU against forest bokeh, zoom-out open. "You don't need a / **marketing** / team anymore", "I know that the / **bold thing** / to say" |
| AUTHORITY TURN | 4.00-5.25 | "just made it true." | Cream card with the Claude wordmark (orange asterisk). "Claude just **made** it true" on one line (big word inline) |
| CLAIM (number) | 5.25-9.25 | "Claude has 29 ready-to-use marketing skills" | Face, push-in +19 % (5.5-7.3). "Claude has" / **"29" XL** / "ready-to-use / marketing skills" at the top of the frame, over the trees |
| QUALIFY | 9.25-11.08 | "built directly into it." | White page "built / **directly** / into it" |
| RECEIPT (repo) | 11.08-19.88 | "Not plugins, not add-ons, built in. Content strategy, copywriting, cold email sequences, launch strategy, lead magnets, churn prevention, marketing" | **GitHub screen recording** (#0D1117): repo file list (CLAUDE.md, AGENTS.md, README.md…), README "Marketing Skills for AI Agents … Built by Corey Haines". Glowing captions "Not plugins / **Not add-ons** / Built in.". Then a fast scroll of the skills list with each named skill as a glowing caption |
| COUNT (pause) | 19.88-23.00 | "ideas, 29 skills." [2.2 s pause] | "Available Skills" table, **"29" XL glowing** over it, held through the silence |
| READY | 23.00-26.50 | "All pre-built, all ready to run the moment you open Claude." | Claude app home (dark #131313): "How can I help you today?", Write/Learn/Code chips, a sidebar slide. "All pre-built." / "All ready to run the / **moment** / you open Claude" |
| STAKES | 26.50-36.05 | "This is free. It's sitting on GitHub right now. And most founders are still paying $5,000 a month for a team to do exactly this." | Face (slow 8 % pull-out). "This is free. It's sitting on / **GitHub** / right now. And most". Jump cut 29.79: "founders are still paying / **$5,000** / a month for a team to" |
| CLOSE (FOMO) | 36.05-39.79 | "The game has changed. Most people just haven't noticed yet." | Jump cut 33.83: "do exactly this the / **game** / has changed. Most people". Jump cut 38.79: "just haven't / **noticed yet**" |
| END CARD | 39.79-45.92 | (music only, swells up) | Black, "Follow For More" with a white glow, centred |

## c. Shot table

Size classes at 640 H: S = 9-19 px line height, M = 26-32 px, L = 52-70 px, XL = 87-112 px. Captions are white (with an outer glow on dark UI) or near-black on light pages. The shot sheet from `tools/critic/shotsheet.py` gave 9 shots. Same-framing jump cuts (29.79, 33.83, 38.79) and internal UI changes are added as a/b/c.

| # | time | VO over it | visual | device tag | on-screen text | transition in | camera/motion | logic |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.00-4.00 | "You don't need a marketing team anymore. I know that the bold thing to say, but Claude" | creator MCU, grey sweater, pine-forest bokeh, low warm side light (outdoors) | FACE-MCU, ZOOM-OUT-OPEN, 3-TIER-CAPTION | "You don't need a" S (18 px) / **"marketing" L** (52 px) / "team anymore" S, staggered staircase (x 36 / 75 / 188), y 0.69-0.85 H. Then "I know that the" S / **"bold thing" L** / "to say" S. Words grey to white per word | cold open | **zoom-out about 1.52x to 1.0x over 0.2-0.75 s** (3-6 % per frame, ease-out), then locked | DIRECT ADDRESS (provocation) |
| 2 | 4.00-5.25 | "but Claude just made it true. Claude" | cream page #EEECE4 with the Claude wordmark (asterisk #D5775C + serif "Claude", 41 px) that drifts down slightly | LOGO-CARD | "Claude just" S / **"made" M** / "it true" S on **one baseline** (big word inline, 32 px) | hard cut (luma 59 to 233) | logo eases down about 30 px | AUTHORITY (brand) |
| 3 | 5.25-9.25 | "Claude has 29 ready-to-use marketing skills built" | creator MCU, the same take | BIG-NUMBER over face, PUSH-IN | "Claude has" M (26 px) / **"29" XL (112 px = 17.5 % H)** at top-left, "ready-to-use" / "marketing skills" S stacked to its right. All in the top third (y 0.09-0.31 H), so the face stays clear. Digits fade in from grey | hard cut (luma 232 to 53) | **push-in to about 1.19x over 5.5-7.3** (about 9 %/s) | CLAIM (number) |
| 4 | 9.25-11.08 | "built directly into it. Not" | white page #FDFDFD | TYPE-PAGE (white) | "built" S / **"directly" XL (87 px)** / "into it" S, black, centred. Letters resolve from blur L to R | hard cut (luma 68 to 253) | none | LITERAL |
| 5a | 11.08-14.6 | "Not plugins, not add-ons, built in." | GitHub repo page in dark mode (#0D1117): file list (AGENTS.md, CLAUDE.md, CONTRIBUTING.md, LICENSE, README.md, VERSIONS.md, validate-skills…), scrolling into README "Marketing Skills for AI Agents" | SCREEN-REC (GitHub), GLOW-CAPTION | "Not plugins" S, **"Not add-ons" L** (bold-ish, glow), "Built in." S | hard cut (luma 248 to 25) | **fast vertical scroll** (critic motion 0.98, the fastest shot of the four reels) | RECEIPT (source) |
| 5b | 14.6-19.88 | "Content strategy, copywriting, cold email sequences, launch strategy, lead magnets, churn prevention, marketing" | the README skills list (blue links: cold-email, content-strategy, copywriting, lead-magnets, churn-prevention, marketing-ideas…) scrolling | SCREEN-REC, LIST-ROLL | one glowing white caption per skill, centred at y about 0.55-0.6 H, M (about 14-18 px): "Content strategy", "Copywriting", "Cold email sequences", "Launch strategy", "lead magnets", "Churn prevention", "Marketing ideas". Each swaps on its word | continuous | scroll synced to the list being read | LITERAL (enumeration) |
| 6 | 19.88-23.00 | "marketing ideas, 29 skills." (+2.2 s pause) | "Available Skills" table (Skill / Description) | SCREEN-REC, BIG-NUMBER GLOW | **"29" XL (112 px) white with a strong outer glow**, centred over the table, held through the silence | cut (scale 0.54 table reframe at 20.71) | slight drift | CLAIM (count) |
| 7 | 23.00-26.50 | "All pre-built, all ready to run the moment you open Cloud. This" | Claude app home in dark mode (#131313): wordmark, "How can I help you today?" input with an orange send button, Write/Learn/Code chips. A sidebar slides in from the left at about 23.0 | UI-SCREENSHOT (Claude app) | "All pre-built." M (18 px), then "All ready to run the" S / **"moment" M** (28 px) / "you open Claude" S (staircase, lower half) | cut (luma 43 to 21) | sidebar slide | LITERAL (ready to use) |
| 8a | 26.50-29.79 | "This is free. It's sitting on GitHub right now. And most" | creator MCU, a new take | FACE-MCU, 3-TIER-CAPTION | "This is free. It's sitting on" S / **"GitHub" L (63 px)** / "right now. And most" S | hard cut (luma 26 to 53) | slow pull-out about 8 % (26.5-28.1) | RECEIPT (free) |
| 8b | 29.79-33.83 | "founders are still paying $5,000 a month for a team to" | same framing, jump cut | JUMP-CUT, BIG-NUMBER | "founders are still paying" S / **"$5,000" L (70 px)** / "a month for a team to" S | jump cut (caption clears) | locked | CONTRAST (cost) |
| 8c | 33.83-38.79 | "do exactly this. The game has changed. Most people" | same framing, jump cut | JUMP-CUT | "do exactly this the" S / **"game" L** / "has changed. Most people" S | jump cut | locked | EMOTION |
| 8d | 38.79-39.79 | "just haven't noticed yet." | same framing, jump cut | JUMP-CUT | "just haven't" S / **"noticed yet" L** | jump cut | locked | FOMO |
| 9 | 39.79-45.92 | — (music swells) | black slate | END-CARD | **"Follow For More"** (22 px line height, title case, white with a soft white glow, centred at y 0.50 H) | hard cut (luma 59 to 3) | static 6.13 s | CTA |

## d. Devices inventory

| device | count | timecodes | mechanics (measured) |
|---|---|---|---|
| ZOOM-OUT OPEN | 1 | 0.20-0.75 | starts at about 1.52x and scales to 1.0x in 13 frames (steps 0.94-0.97 per frame, ease-out). The same device opens DYieb0DzN_q |
| 3-TIER CAPTION (small / BIG / small), staircase | 9 groups on the face + 4 on pages | 0.3, 2.4, 4.3, 5.9, 9.3, 23.4, 26.6, 29.8, 33.9, 38.8 | sentence-case neo-grotesk. The lead line is at the left margin (x about 0.10 W), the big word is indented (x about 0.2 W) and the tail is indented further (x about 0.5 W), making a diagonal staircase. The big word is 3-4x the small line (52-70 vs 13-19 px). Lower third on the face (y 0.69-0.85 H), moved to the top third when a big number would cover the face (shot 3). Words fill grey to white as spoken. Groups clear on jump cuts |
| BIG NUMBER | 4 | 5.9 "29" over face, 20.7 "29" glow, 31.2 "$5,000", 9.7 "directly" (XL word) | 112 px (17.5 % H) for 29. 70 px for $5,000. The 29 on the dark table has a strong bloom/glow |
| GLOW CAPTION on dark UI | about 10 | 11.1-23.0, 39.8 | white text with a soft outer glow (bloom radius about 6-10 px) so it reads over busy dark screenshots. The end card uses the same glow |
| SCREEN RECORDING (GitHub + Claude app) | 3 shots, 15.4 s | 11.08-26.50 | dark-mode UIs (#0D1117 GitHub, #131313 Claude). Fast scroll through a real repo, with the list scroll synced to the enumerated VO |
| LOGO CARD | 1 | 4.00-5.25 | Claude wordmark on Claude cream, small inline caption beneath |
| JUMP CUT at the same framing | 3 | 29.79, 33.83, 38.79 | spacing 1.0-4.9 s, no scale change. No hard punch-ins in this reel (only the 0.2-0.75 zoom-out and the 5.5-7.3 push-in) |
| END CARD "Follow For More" | 1 | 39.79-45.92 | black, glowing title-case text, **music swells about +15 dB** (low band -27 to -14 dBFS) |

Cutting: 8 detected cuts + 3 jump cuts + 2 UI re-frames = **13 cuts in 39.8 s of content (about 20 cuts/min), mean shot about 3.1 s**. The face shots hold 1.0-4.9 s.

## e. Type & captions

- **Face**: a neo-grotesk sans in regular weight for small lines and medium for the big word, tightly tracked and slightly condensed in feel (Inter Tight / Helvetica Now Display-like). It is the **same 3-tier lowercase system as DYBVaTIz5hz** (lead line, big word, tail) but placed lower and staircased. The logo card uses Claude's own serif wordmark.
- **Sizes** (640 H): big word 52-70 px (8-11 % H), numbers 112 px (17.5 % H), page word 87 px, small lines 9-19 px (1.4-3 % H, very small at 360 px), end card 22 px.
- **Colour**: white over the face and dark UI (glow on UI), near-black on white/cream. No accent colour except the Claude orange in the logo.
- **Case and punctuation**: sentence case as spoken, with punctuation kept inside small lines ("This is free. It's sitting on"). Skill names are in mixed case ("lead magnets" lowercase vs "Churn prevention"). The end card is title case. Captions run across sentence boundaries ("do exactly this the / game / has changed. Most people"), so the chunking follows the timing, not the grammar.
- **Entrance**: per-word fade from grey/blur to white. On white pages the letters resolve left to right from blur.

## f. Sound

- **Music**: a quiet bed under the VO. Inner word gaps are -29 to -37 dBFS against -18.0 dBFS on words, so the bed sits about **12 dB under the voice** (critic estimate 9.5 dB). The section levels are flat (-17 to -20 dBFS with voice). The critic's tempo is 123 BPM (librosa 126).
- **Swell on the end card**: at 39.6-40.0 the track comes up hard: low band -32 to -12 dBFS, and the end card averages **-13.4 dBFS (louder than any VO section)**. That is a dense, beat-driven passage (broadband with regular hits in the spectrogram) for the full 6.1 s. It is the only dynamic music move, and it is the opposite of DYQzjp-zIak's drop-out.
- **Pause**: the 2.2 s silence after "29 skills." is not dead air. Levels fluctuate -16 to -34 dBFS with HF bursts at 22.24-22.33, so the music and possibly a hit carry the held "29".
- **SFX**: possible whooshes on the return to the face (26.61-26.82, +18 dB HF). The critic flags 2 clicks (25.57, 26.19). No designed SFX layer is otherwise evident.
- **Start**: 0-0.2 s at -37 dBFS. The voice starts at 0.23.

## g. Grade & finish

- Face: outdoors in a pine forest at golden hour, with a shallow depth of field (bokeh trunks), warm side/back light and a darker exposure (luma 55-63, sat 7.8-8.5). It looks like a phone or a camera with a fast lens. No grain or vignette.
- Pages: Claude cream #EEECE4, white #FDFDFD (luma 232-250), dark UI (luma 24-36). Luma steps of 174-222 at the 4 page cuts.
- The end card is pure black with a glow.

## h. What makes it work

- **A provocation plus a hedge** ("I know that's a bold thing to say") disarms the skeptic before the proof arrives.
- **The number carries the claim**: "29" appears twice (over the face at 17.5 % H, then glowing over the real skills table) with a 2.2 s pause to let it land.
- **The GitHub receipt**: a fast scroll of the real repo while the skills are read out makes "29 skills" feel tangible and free.
- **Cost contrast**: "$5,000 a month" as a big number over the face is the emotional close.
- **The music swell on "Follow For More"** turns a passive end card into a small "drop".
- **Weak points**: the caption promises "Watch till the end" with no end reward. Small lines are tiny at 360 px. Captions split across sentences. The VO is the slowest of the four (2.51 w/s).

**Note on inputs**: `critic/DXub7JDk8dD.json` existed when this sheet was started, so the shot table is built from the engine's `shotsheet.py` output plus my own frame grabs and scale tracking.

**Faceless potential**: high. 18.5 s is already screen capture or type, and the face blocks are static MCUs carrying 3-tier captions and big numbers ("29", "$5,000"), which work equally well over the GitHub/Claude UI or a dark page. Only the outdoor "founder in nature" credibility would be lost.

**What differs from the other three Apr-May 2026 reels**: it is the oldest (April 29) and has an outdoor forest set. It shares the 3-tier caption system and the "Follow…" end card with DYBVaTIz5hz (but in title case with glow, and with a music swell). It shares the zoom-out open with DYieb0DzN_q. It has the most "number" moments (29, 29, $5,000), it is the only one with a deliberate long VO pause, and it is the only one built on a GitHub screen recording.
