# @edo.growth — edit-style teardown (the `edo` style pack)

*Source: Instagram @edo.growth (Edo, "Startup AI Growth Strategist", founder of Dots Studio; 3.2k followers), 23 Oct
2026. All 87 reels ranked by views (logged-out grid), top 12 downloaded with yt-dlp and measured the same way as the
Metromedia study: WhisperX word timings, the machine critic (`engine/tools/critic/analyze.py --clip`: cuts, per-shot
luma/saturation/zoom/motion/CLIP, audio), one numbered frame per shot (`tools/critic/shotsheet.py`), 1-fps contact
sheets, frame-by-frame type crops. Per-reel beat sheets: [beats/](beats/). Baseline: [critic/BASELINE.md](critic/BASELINE.md).
Ranking: [ranking.tsv](ranking.tsv), metadata: [data/meta.json](data/meta.json).*

---

## 0. TL;DR

> The account has **three eras**, and only one of them is a hit. The **Oct 2026 4:3 "case file"** — a 60–90 s faceless
> VO story about one founder or one pattern, cut fast (~92 cuts/min) over real footage and famous-film metaphors, with
> **small mid-frame subtitles** (one word boxed white), **money that counts up over a dimmed plate**, full-frame
> **headline receipts** with black-box highlights, a black **"And this is where it gets crazy"** slate, a low-key grade,
> and a **CTA close** — produced the 627k PayPal Mafia reel (13× anything else on the page). That era is the `edo`
> pack. The 9:16 "Dots Studio" brand histories (one giant green keyword per line, vintage ads) are a distinct, second
> style worth a pack of its own; the talking-head AI tips are not a faceless format.

---

## 1. What was analysed

| # | Reel | Era | Views | Likes | Len | Format | Shots | Cuts/min | Median shot | < 1 s | CV | Longest | Words | W/s | Luma |
|---|---|---|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | [DeTT3xFk3LA](https://www.instagram.com/reel/DeTT3xFk3LA/) PayPal Mafia | case file | 627,000 | 41,161 | 64 s | 1440×1080 30 | 100 | 92 | 0.57 | 91 % | 0.99 | 5.9 | 190 | 3.12 | 57 |
| 2 | [DbKDusuT95t](https://www.instagram.com/reel/DbKDusuT95t/) Marlboro | Dots | 46,600 | 3,376 | 68 s | 1080×1920 24 | 36 | 31 | 1.65 | 39 % | 0.90 | 5.9 | 191 | 2.82 | 82 |
| 3 | [DbMo4PxBldW](https://www.instagram.com/reel/DbMo4PxBldW/) Michelin Guide | Dots | 41,200 | 495 | 64 s | 1080×1920 24 | 33 | 30 | 1.67 | 33 % | 0.82 | 6.7 | 172 | 2.70 | 105 |
| 4 | [DetrQZDRxxu](https://www.instagram.com/reel/DetrQZDRxxu/) Coordinated hype on X | case file | 36,700 | 1,165 | 91 s | 1440×1080 30 | 103 | 67 | 0.73 | 65 % | 0.70 | 3.7 | 262 | 2.96 | 38 |
| 5 | [DegzVlvE05r](https://www.instagram.com/reel/DegzVlvE05r/) Palantir / Karp | case file | 24,200 | 1,979 | 69 s | 1440×1080 30 | 112 | 97 | 0.52 | 89 % | 0.63 | 2.5 | 189 | 2.84 | 43 |
| 6 | [DemBfAYzjVW](https://www.instagram.com/reel/DemBfAYzjVW/) US vs China AI | case file | 15,500 | 668 | 71 s | 1440×1080 30 | 113 | 94 | 0.43 | 82 % | 0.99 | 4.0 | 181 | 2.62 | 71 |
| 7 | [DYQzjp-zIak](https://www.instagram.com/reel/DYQzjp-zIak/) Traditional marketing is dead | talking head | 4,798 | 83 | 51 s | 360×640 24 | 20 | 22 | 2.15 | 10 % | 0.59 | 5.2 | 143 | 2.80 | 110 |
| 8 | [DYBVaTIz5hz](https://www.instagram.com/reel/DYBVaTIz5hz/) Claude killed Figma | talking head | 4,686 | 170 | 46 s | 720×1280 24 | 9 | 10 | 4.58 | 0 % | 0.47 | 10.5 | 115 | 2.90 | 98 |
| 9 | [DYieb0DzN_q](https://www.instagram.com/reel/DYieb0DzN_q/) 3 Claude hacks | talking head | 4,226 | 102 | 44 s | 360×640 24 | 10 | 12 | 2.88 | 40 % | 1.35 | 20.9 | 127 | 2.94 | 75 |
| 10 | [DewQHvWR9h-](https://www.instagram.com/reel/DewQHvWR9h-/) Theranos / Holmes | case file | 3,727 | 3 | 92 s | 1440×1080 30 | 90 | 58 | 0.93 | 59 % | 0.56 | 3.4 | 257 | 2.88 | 76 |
| 11 | [DXub7JDk8dD](https://www.instagram.com/reel/DXub7JDk8dD/) No marketing team | talking head | 3,617 | 103 | 46 s | 360×640 24 | 9 | 10 | 4.00 | 0 % | 0.70 | 13.3 | 99 | 2.51 | 55 |
| 12 | [DdQFcZ0IIlI](https://www.instagram.com/reel/DdQFcZ0IIlI/) McDonald's Speedee | Dots | 3,520 | 74 | 117 s | 1080×1920 24 | 79 | 40 | 1.08 | 39 % | 0.76 | 6.5 | 331 | 2.83 | 51 |

87 reels were visible logged-out; the grid's two pinned reels (#2, #3) are included. Michelin's 41.2k views with 495
likes (1.2 %) looks boosted — weigh it lightly. Shots = detected visual changes (critic adaptive detector).

### The three eras
| Era | When | Reels | What it is | In the pack? |
|---|---|---|---|---|
| **Case file** | Oct 2026 | 1, 4, 5, 6, 10 | 4:3 1440×1080 30 fps, faceless VO founder / company / pattern stories, film-metaphor + receipt footage, subtitles | **Yes — `edo`** |
| **Dots Studio** | Jul–Sep 2026 | 2, 3, 12 | 9:16 brand-history parables, vintage ads and archival film, one giant green keyword per line, "Dots Studio" watermark | No — candidate second pack |
| **Talking head** | Apr–May 2026 | 7, 8, 9, 11 | the creator on camera (36–64 % faceless inserts), extended-caps type pages, UI rebuilds, "Follow for more" | No — not a faceless format |

**Within the case-file era, faster and swingier did better:** PayPal Mafia (627k) is the only one with no VO gap over
0.42 s, the fastest VO (3.12 w/s), 91 % of shots under 1 s and the most swing (CV 0.99); Theranos (3.7k, 3 likes) is
the slowest (58 cuts/min, median 0.93 s) and the evenest (CV 0.56). Five reels can't prove causation, but the pack's
defaults follow the hit.

---

## 2. Case file — pacing (machine baseline, 5 reels)

| metric | p10 | median | p90 | Metromedia median |
|---|---|---|---|---|
| cuts / min | 61 | 92 | 96 | 51 |
| median shot (s) | 0.47 | 0.57 | 0.85 | 0.78 |
| shots < 1 s | 61 % | 82 % | 90 % | 58 % |
| shot-length CV | 0.59 | 0.70 | 0.99 | 0.96 |
| longest hold (s) | 2.8 | 3.7 | 5.1 | 6.0 |
| zoom rate p90 | 0.061 | 0.078 | 0.144 | 0.128 |
| brightness (median shot) | 40 | 57 | 74 | 83 |
| brightness jump at cut | 12.5 | 22.9 | 29.9 | 31.4 |
| words / s | 2.71 | 2.88 | 3.06 | 3.16 |
| longest VO gap (s) | 0.82 | 2.44 | 3.37 | 0.61 |
| cuts within 0.1 s of a word | 47 % | 54 % | 58 % | 72 % |
| bed under voice (dB) | 3.8 | 5.6 | 6.8 | 3.8 |
| CLIP picture↔words | 0.245 | 0.250 | 0.257 | 0.248 |

Faster and darker than Metromedia, with an evener rhythm, shorter holds, gentler zooms, real breathers in the VO and
cuts that sit near words rather than on them. Picture↔words literalness is the same.

---

## 3. Case file — script

Formula in the skill: `~/.claude/skills/docu-reel/references/edo-script.md`. Hook = one concrete ironic specific
(no superlative, no pop-culture twin); name / source by ~5 s; a dated story where nearly every sentence carries a year,
a dollar figure or a company; a pivot line on black at 25–40 %; an irony callback with the final number; **always** a
CTA close — a share prompt ("Send this to the people you'd start your own mafia with.") or a binary comment question
("…good guys or the bad guys?", "…paid for what she did? Or are we watching the trailer for round two?"). In #4 the
"We make launch videos… Book a call" page is mid-reel evidence (the people who sell the playbook), not a CTA.

---

## 4. Case file — type and devices (measured frame by frame, `type/`)

| Device | Mechanics | Engine |
|---|---|---|
| **Subtitle** | SF Pro Text Medium, ~48 px at 1080 tall, white, faint 1 px shadow; mid-frame (y ≈ 0.5), centred, 1–2 balanced lines at ~42 % width; each word fades up in place in ~3 frames (no rise, no blur, no re-centring); survives cuts | `captions: 'edo'`, layout `{mode: 'center', wrap: 0.42}`, pack `captionEase` |
| **Boxed key word** | Palantir, Theranos, X and China only (~1 per clause, 19–23 a reel) — **the 627k PayPal reel has none**. Square box (#F2F2F2, radius ≤ 1 px, ~56 px tall), black ink, wiping left → right over ~5 frames as the word appears; adjacent words share one box ("out loud", "Alex Karp") | word `box: 'white'`, `edoKit({keys: 'auto' \| 'names' \| 'none'})` |
| **Money count** | plate dims to ~50–65 % over ~6 frames; Helvetica Neue Medium-weight digits (144–173 px; PayPal 144, Palantir ~10 % bigger) count up from **75–95 % of the value** and land in 0.25–0.5 s (ease-out-quart); the italic unit follows ~0.2–0.35 s later; it survives 1–5 cuts, jumping position on the cut frame | `phrase.stat` + `phrase.dim`, `E.stat` (default start 85 %) |
| **Year stamp** | the year centred on period footage; time jumps tick the digits | `E.year` (`stat.from`) |
| **Coined title** | caps, 2 lines, centred, word by word, no punctuation, dimmed plate ("THE PAYPAL MAFIA", "COORDINATED HYPE", "NEW CHAMPION?", "FIRST TIME", "YOU CAN SEE EVERYTHING") | `E.title` |
| **Struck word** | big word, then a rule through it ("profit") | word `strike`, `E.strike` |
| **Logo drop** | white wordmark centred on its dimmed footage (eBay over a trading floor, SpaceX, LinkedIn, Microsoft) or on black (Yelp, Palantir, Affirm run) | `E.logo` |
| **Headline receipt** | the page fills the frame, slow push ~×1.07, heavy vignette, soft edges; key phrase in a black box, white text; the VO line in a small subtitle on a dark pill below | `card` headline/screenshot in the edo pack, `phrase.pill`, `E.receipt` |
| **Pivot slate** | "And this is where it gets crazy." small, alone, on black, ~1–2 s | `E.pivot` |
| **Photo board** | small photos dropped on a light-grey page (the "three PayPal guys") | `paper` tone grey, `E.board` |
| **Anchor picture** | one iconic image recurs (Fortune's PayPal Mafia photo: title, CTA) | `E.title` / `E.cta` media |
| **CTA close** | the line held over the anchor picture or the subject's face to the last frame, 3–6 s; no end card | `E.cta` |

Footage: real people (interviews, news, press photos) + famous-film scenes as metaphors (La La Land for a honeymoon,
Succession for a boardroom coup, Wolf of Wall Street / Catch Me If You Can for money, The Godfather / Goodfellas for
"mafia", Lord of the Rings for Palantir, The Social Network for Facebook) + receipts + slates. Grade: low-key — luma
p10 / p50 / p90 ≈ 7–16 / 36–64 / 100–130 (Metromedia 19 / 82 / 180), crushed blacks, chroma ≈ 7.4.

Per-reel detail: [beats/](beats/) (case-file sheets: DeTT3xFk3LA, DetrQZDRxxu, DegzVlvE05r, DemBfAYzjVW, DewQHvWR9h-).

### What the 627k reel did that the others didn't (beat sheets)
- **Fastest and densest:** 3.12 w/s, no VO gap over 0.42 s, 91 % of shots under 1 s, CV 0.99 (flash runs + holds).
- **No boxed key words** and a smaller subtitle (~44 px, line pitch 62 px) whose block moves on each cut into empty
  space (centre height 0.32–0.64) — the picture leads, the text gets out of its way.
- **Money everywhere:** 10 count-ups (7 money, 3 years) — every alum's company ends on a dollar figure.
- **One anchor picture** (Fortune's PayPal Mafia photo) used 7 times, ~22 % of the runtime: title, callback, CTA.
- **~30 famous-film shots** (Succession, The Wolf of Wall Street, The Social Network, The Godfather, La La Land).
- **Music never drops out** — it builds in layers (bass at 8.5 s, top end at the 15 s slate); the others cut it
  under their pivot slate.
- **A share CTA** ("Send this to the people you'd start your own mafia with.") held 5.9 s, instead of a question.

The weakest (Theranos, 3 likes): slowest cut (58/min), most word-locked (60 % of cuts within 0.1 s of a word), no
film clips, subtitles missing for half the runtime, a 1 s silence after a source line.

---

## 5. Dots Studio era (9:16) — not in the pack

From [beats/DbKDusuT95t.md](beats/DbKDusuT95t.md), [DbMo4PxBldW.md](beats/DbMo4PxBldW.md), [DdQFcZ0IIlI.md](beats/DdQFcZ0IIlI.md):
- **Keyword stack**, about one per 2.3 s: a white Helvetica-Regular lead-in, ONE giant bold keyword (green #3E8226,
  opaque, no glow; 0.28–0.78 of the width, sized to its length), a white trailer — a Z-shaped read, centred at
  ~0.5 H. The keyword fades up and rises ~0.025 H over 6–10 frames; small words grow in one at a time; the block
  survives cuts and clears in one frame. White glowing keywords mark the "before" side of the story. Numbers spelled out.
- Green dot "look here" discs over print ads; green map pins (Michelin); still ads pushed / pulled / panned
  (3–13 %/s, 150–200 px/s); archival film bridges open each era; a 3×4 px screen-grid texture; "™Dots Studio" watermark.
- Script: paradox hook → year-by-year story → twist → lesson in mirrored aphorisms ("Don't push the product. Build the
  habit that needs it."). No CTA — the lesson is the close.
- Slow read-along cut: the July reels make ~19–22 real cuts a minute (median shot 2.1–2.8 s; the detector's 30–31
  also counts ad pans and pushes); McDonald's (Sep) drifts toward the documentary grammar at ~38 cuts/min with black
  slates, film dramatisation (The Founder, ~32 % of runtime) and a darker grade.
- The keyword colour drifts reel to reel: Marlboro #3E8226 flat, Michelin olive #305210 with a dark halo,
  McDonald's neon lime #62DF2C with glow and a whole-frame RGB split. Music sits 4.5–10.7 dB under the voice with one
  designed stop or hit; masters at about −14.2 LUFS.
- Michelin likes/views 1.2 % vs Marlboro 7.2 % a day apart: Michelin's reach looks boosted.

## 6. Talking-head era — not in the pack

From the four beat sheets: face 36–50 % of the time, extended heavy caps type pages (blue #1D22D5 on #F3F3F3),
3-tier lowercase captions, UI rebuilds of Claude/Figma, 9–20 shots a reel, "Follow for more" end cards, a comment
keyword CTA that got 0 comments. Most of it could be made faceless, but it performed ~130× worse than the case file.

---

## 7. What was built (engine + skill)

- Pack `edo` (`engine/src/style/packs.ts`): format 1440×1080 30 fps, low-key finish (gain 0.82, lift 6, ceiling 222,
  saturation 0.7), subtitle caption timing; caption preset `edo` (Inter 500 / Heros 400).
- Engine features (any pack): `phrase.stat` (count-up number + unit, per-shot positions), `phrase.dim`, `phrase.pill`,
  `center.wrap` (balanced subtitle lines), word `box` / `strike`, `finish.gain` / `ceiling`, full-frame receipts with
  an inverted (difference) highlight.
- Planning: `templates/edo.json` (E01–E11), `tools/templates-edo.mjs` (`edoKit`, `E.*`, auto key-word boxing),
  `tools/concept.mjs --style edo` (validated: on the PayPal transcript it re-finds the six money counts, the pivot,
  the 2007 stamp, the title, the logo run and the CTA), style-aware lint bands (`plan-kit.mjs`), `qa.mjs --style edo`,
  `critic/report.py --style edo`, `critic/baseline.py`, `critic/shotsheet.py`.
- Skill: `STYLE-edo.md`, `references/edo-script.md`, SKILL.md "Style packs".
- Test benches: `engine/public/projects/edo-test/` (every device), `edo-concept-test/` (full flow on a scratch voice).
