# Metromedia House — edit-style teardown (Step 1 of the skill build)

*Source: @metromedia.house, 21 Oct 2026. Top 8 reels by views, analysed from local copies: cut detection (ffmpeg), word-level transcripts (whisper.cpp base.en), 1-fps contact sheets, frame strips at 16–25 fps, signal stats and loudness. Per-reel shot-by-shot beat sheets are in [beats/](beats/).*

---

## 0. TL;DR — the house formula

> **A 60–100 s, 16:9, voiceover-driven "founder/insider story" told at ~3.1 words per second, where every 1–3 words gets its own picture.**
> Captions are not subtitles — they are the main graphic layer: one word at a time, a tight bold grotesque sans, scaled by importance and placed around the subject. Footage is a collage of real archival interviews, news, film/TV clips used as metaphors, stock CG, and bespoke "paper canvas" compositions. Grade is muted and matte. Audio is mastered to −14 LUFS with real-clip sound bites spliced into the VO. It ends on a mirrored one-liner and the logo.

The craft is in **word → picture mapping**: each noun or claim in the script triggers a literal, a metaphorical, or a pop-culture visual, swapped on the beat of the word.

---

## 1. What was analysed

| # | Reel | Topic | Views | Likes | Length | Format | Posted |
|---|------|-------|------:|------:|-------:|--------|--------|
| 1 | [DM5EqooNNOP](https://www.instagram.com/reel/DM5EqooNNOP/) | Tesla / "law of category" | 1.3M | 90.9k | 49 s | **9:16** 30 fps (older format) | 3 Aug 2025 |
| 2 | [DclpjyxhKF6](https://www.instagram.com/reel/DclpjyxhKF6/) | Palmer Luckey / Palantir Mafia | 656k | 46.5k | 78 s | 16:9 24 fps | 28 Aug 2026 |
| 3 | [Dc803cWhYln](https://www.instagram.com/reel/Dc803cWhYln/) | First-principles thinking | 589k | 38.0k | 104 s | 16:9 24 fps | 6 Sep 2026 |
| 4 | [DdHKc5GBqT-](https://www.instagram.com/reel/DdHKc5GBqT-/) | Bill Ackman, "real Wolf of Wall St" | 451k | 39.2k | 95 s | 16:9 25 fps | 10 Sep 2026 |
| 5 | [Dasq8-6tbt9](https://www.instagram.com/reel/Dasq8-6tbt9/) | *The Social Network* made startups cool | 271k | 26.1k | 75 s | 16:9 25 fps | 12 Jul 2026 |
| 6 | [Da5jDu6twVc](https://www.instagram.com/reel/Da5jDu6twVc/) | Nikita Bier / TBH growth hack (+ CTA) | 140k | 7.0k | 71 s | 16:9 25 fps | 17 Jul 2026 |
| 7 | [DannngAtLyY](https://www.instagram.com/reel/DannngAtLyY/) | Fabian Thylmann told as *Breaking Bad* | 131k | 9.1k | 81 s | 4:3 25 fps | 10 Jul 2026 |
| 8 | [Ddy9H_LIZgr](https://www.instagram.com/reel/Ddy9H_LIZgr/) | Claude Shannon (sponsored) | 115k | 8.2k | 65 s | 16:9 24 fps | 27 Sep 2026 |

Only 39 reels are visible logged-out; the 3 pinned ones (1.3M, 656k, 97.7k) were included in the ranking. The current house style is the **16:9 horizontal** format (reels 2–8); the 1.3M vertical reel is an older, different format (see its beat sheet).

---

## 2. Pacing — the numbers

| Reel | Shots* | Avg shot | Median | Shots < 1 s | VO words | Words/s | Montage bursts (≥6 cuts in 1.5 s) |
|------|------:|------:|------:|------:|------:|------:|------|
| Palantir | 73 | 1.07 s | 0.71 s | 70% | 238 | 3.11 | none |
| First principles | 116 | 0.89 s | 0.46 s | 74% | 311 | 3.11 | 6 (largest: 11 cuts @17.7 s) |
| Ackman | 162 | 0.59 s | 0.40 s | 83% | 250 | 2.81 | 11 (largest: 15 cuts @48.8 s) |
| Social Network | 78 | 0.96 s | 0.80 s | 62% | 224 | 3.13 | 3 |
| Nikita Bier | 62 | 1.15 s | 0.92 s | 55% | 251 | 3.62 | 2 |
| Thylmann | 153 | 0.53 s | 0.40 s | 86% | 248 | 3.21 | 8 (largest: 19 cuts @60.6 s) |
| Claude Shannon | 40 | 1.62 s | 1.29 s | 45% | 203 | 3.14 | none |
| Tesla (vertical) | 31 | 1.58 s | 1.10 s | 42% | 181 | 3.93 | none |
| **Your XR trial** | 73 | 1.43 s | 1.08 s | 44% | 307 | 3.00 | none |

\*Detected visual changes (ffmpeg scene > 0.25). Inside motion-graphic sequences this counts big layout changes too, so it's "visual change rate", which is what the viewer feels anyway.

**Rules that fall out:**
- **A new picture every ~0.5–1 s**; nothing static for more than ~4–7 s (and the long holds are always on a face delivering a line, or a slow "breather" CG shot under a reflective sentence).
- **VO never pauses.** Zero gaps > 0.4 s in any reel: breaths and silences are cut out. ~187 wpm.
- **Montage bursts** (6–19 cuts in ~1.5 s) punctuate lists, "everyone/every" statements and money/time jumps ("for six years straight", "16 billion visits a month").
- The calmer, sponsored/educational piece (Shannon) runs ~1.6 s shots: pacing scales with tone.
- Your XR trial already matches the VO rate (3.0 w/s). The gap is visual change rate (median 1.08 s vs 0.4–0.8 s) and no bursts.

---

## 3. Script & narrative formula

Transcripts: [transcripts/](transcripts/).

### 3.1 Hooks (first sentence, ≈ 0–6 s)
| Pattern | Examples |
|---|---|
| **Identity + pop-culture twin**: "This is the [most X person] in [world], and he's basically [fictional icon] in real life." | Palantir ("…Tony Stark in real life"), Ackman ("…the real Wolf of Wall Street") |
| **Hidden owner / hidden origin**: "[Huge familiar thing] is secretly [owned by / traces back to / named after] [one obscure person]" | Thylmann ("…owned by one man you've never heard of, and he built his empire the exact way Walter White built his"), Social Network ("…traces back to one movie from 2010"), Shannon ("Anthropic named Claude after this man who used to juggle on unicycles") |
| **Famous move + paradox**: "[Famous person] did X, and he might be the most dangerous [role] alive, because [contradiction]" | Nikita Bier ("…every app he builds is designed to die in a year, and yet he still wins every time") |
| **Supercut of everyone saying it → "but what does it actually mean?"** | First principles (4 founders saying "first principles" in 3 s) |

### 3.2 Body
1. **Name reveal** at ~8–10 s, on its own beat: "His name's Palmer Luckey." / "His name's Bill Ackman." / "Meet Claude Shannon."
2. **Chronological story with hard specifics**: years, dollar amounts, durations ("In 2002…", "for six years straight", "$1.4 billion", "48 days", "16 billion visits a month").
3. **Source-audio inserts**: a real line from a film, news or interview dropped between VO sentences ("Welcome to Facebook!", "You got me.", "This could be the most serious recession in decades", Karp's "…scare enemies and on occasion kill them", Ackman's "Brad Pitt's going to steal my girlfriend").
4. **Twist / second act**: "But Palmer is only the side piece." / "And then he did the exact same thing with Herbalife."
5. **Lesson line** that zooms out from the person to a principle anyone in tech can use.

### 3.3 Endings
- **Mirrored one-liner (chiasmus)**: "The PayPal Mafia built the internet you scroll all day. The Palantir Mafia built the thing quietly watching you do it." / "He was never in the adult business, he was in the empire business." / "And most people would rather have the excuse than the answer."
- **Brand tie-in CTA** (some reels): "So if you've built something great and nobody's showing up, that's the part we fix for startups. Book a call now." / "…when it comes to building media IPs that own the audience, nobody does it better."
- **End card**: Metromedia mark, centred, on white or black depending on the last shot's tone.

### 3.4 Instagram caption
Lowercase, 3–6 short lines, restates the thesis as an opinion ("i think he hired one of the few people…"), ends with a soft brand line ("that's the problem we like solving too.") + 2–3 hashtags (#founder #startups …).

Your XR script already follows this skeleton (hook "Everyone tells you India is still behind… but no one tells you why", mirrored close "India served the last revolution. This time, we build one.").

---

## 4. Typography system

Crops: [type/](type/).

| Role | Look | Closest match (licence-safe alternative) | Used for |
|---|---|---|---|
| **Caption sans** (≈90% of text) | One weight only (Bold) at every size, tight tracking (≈ −20 to −30), very tight leading on stacks (≈0.85–0.9). Double-storey "a" with a small bottom-right spur, angle-cut "t", straight "y" tail. White with a soft dark shadow on footage; **charcoal #333–#444 on paper/white backgrounds** | **Helvetica Neue Bold** / Neue Haas Grotesk Display Bold (the "a" spur rules out SF Pro and Inter). Free stand-ins: **TeX Gyre Heros Bold** or Nimbus Sans Bold | Every spoken word |
| **Serif italic** | High-contrast transitional/old-style italic with bloom/glow; sometimes one italic word inside a sans line ("who's *click* actually") | Times/Baskerville/Caslon family. Free matches to verify: **Instrument Serif Italic**, **EB Garamond Italic**, **Playfair Display Italic** | Reflective/emotional words, questions ("asking *why?*", "*be wrong*", "*first principles*") |
| **Display condensed** | Heavy condensed all-caps, often yellow or red | **Anton** / **Bebas Neue Bold** / **Druk Condensed** | Pop-culture title callouts ("THE REAL WOLF OF WALL STREET") |

**Caption mechanics (measured frame by frame):**
- Words appear **on their spoken onset (±1 frame)**. Each enters over **3 frames (~125 ms)**: opacity 0→1, gaussian blur ~10 px→0, a 6–8 px rise and sometimes a 105%→100% scale. No bounce, **no exit animation**: the group is simply replaced on the next phrase or cut, and a word sometimes bleeds one frame across a cut.
- The text block **drifts with the shot** (0.5–2 px/frame, as if it lives under the same camera push). It is never perfectly static.
- Brand names can be **replaced by the logo itself** inside the caption line ("The [Palantir logo] Mafia").
- Words **accumulate into a 2–5 word phrase**; the phrase **re-centres as it grows** ("1." → "1.4" → "1.4 billion" → "1.4 billion dollars."), then clears on the next cut.
- **Size hierarchy by meaning**: key nouns, names and numbers are XL (≈ 120–180 px on 1080p); connective words ("in", "is", "the", "right now") are tiny (≈ 30–40 px) and tuck above, below or beside the key word, like a superscript.
- **Placement is compositional, not fixed**: words flank the subject's head, sit in negative space, split across the frame ("Tony … Stark", "meme … page"), or stack right-aligned in a column ("even / Einstein / was / wrong…").
- Colour: white by default; **red** for a name/enemy (Tony Stark), **acid green** for money ("money,"); serif lines get a soft white glow.

---

## 5. Visual vocabulary (the pattern library)

*(tallies per reel are in the beat sheets; this is the consolidated list a skill must be able to produce)*

"Reels" = how many of the 8 use the device (FP = First principles, SN = Social Network). Frame counts are at 25 fps (1 f = 40 ms). The storyboard JSON for each pattern, and what the engine can't do yet, are in [patterns.md](.claude/skills/docu-reel/references/patterns.md).

### 5.1 Hook devices (0–10 s)

| Device | What it looks like | Reels | Length | Triggered by |
|---|---|---|---|---|
| **Irony open** | Unflattering or failing image under a superlative claim (cosplay photo, poker table, Cybertruck window smash) | 3: Palantir, Ackman, Tesla | 0.8–2.5 s | "This is the most powerful / feared…", a contrarian claim |
| **Grid-flash boot-up** | Thin 3×3 mullion grid; random cells flash white for 1–2 f as each picture "boots up" | 2: Palantir, Ackman | a flash per swap | The first words; every background swap |
| **Cut-out world swap → film bridge** | Subject frozen as an outlined cut-out while the background swaps on place words; the last plate is the film's own location, then the film clip | 2: Palantir, Ackman | 3.3–4.3 s, a swap every 1–1.3 s | "in Silicon Valley", "in America", "and he's basically…" |
| **Pop-culture twin + movie line** | The film icon (Tony Stark, Belfort, Walter White), then a real line from that film as source audio | 3: Palantir, Ackman, Thylmann | clip 1.5–2 s + line 1.6–3 s, done by 6–9 s | "he's basically X in real life", "the exact way X built his" |
| **2-frame strobe / logo slam** | 5 site logos on their brand-colour fields or 7 photos of the subject at 2 f each; or one logo slamming in (250 % → 60 %) with glitch blocks | 3: Thylmann, Nikita, Shannon | 0.4–0.7 s | "most visited websites", "this guy", a brand name |
| **Same-phrase supercut** | 4 famous people saying the topic phrase; one serif caption locked over all of them | 1: FP | 3.4 s (0.6–1.2 s a clip) | A buzzword every founder says |
| **Silent cold open** | 0.75 s of near-silence on a viral clip, its real impact sound, then the VO | 1: Tesla | 1.0 s | An iconic failure moment |
| **Reticle lock + icon callout** | A frosted glass square flies over a photo burst and locks on the face; the app icon springs in with a hand-drawn arrow | 1: Nikita | 1.3 s | "Elon hired this guy to fix X" |
| **Name reveal beat** | "His name's" on a paper canvas, then the photo jumps to full frame, a sticker cut-out or an XL stack ("Meet / **Claude Shannon**") | 4: Palantir, Ackman, Shannon, Thylmann (at 20 s) | 0.9–1.7 s, at 4–11 s | "His name's…", "Meet…" |

Captions start on (or before) the first syllable in 6 reels; Nikita holds text back for 2.8 s and Tesla for 1 s.

### 5.2 Caption and type devices

| Device | What it looks like | Reels | Length | Used for |
|---|---|---|---|---|
| **One-word kinetic caption** | Word lands on its onset ±1 f with the 3 f blur-rise in §4 | 7 (all horizontal reels) | per word | Every spoken word |
| **Sentence subtitle** | Small lines accumulate into the full sentence, hard-on, no shadow | 1: Tesla | per sentence | Older vertical format |
| **Size jump (L/XL)** | Key noun, name, number or verdict jumps to L/XL | 8 (Tesla by font switch) | one every 3.5–6 s; a giant XL (≥40 % of width) at most every ~12 s | Names, figures, the charged word, the punchline clause |
| **Row** | 3–6 S words spread across the width with big gaps | 5: Palantir, FP, Ackman, Nikita, Thylmann | 0.5–2 s | Connective runs, roll calls |
| **Flank** | Words split left and right of a head, object or card | 6: Palantir, FP, SN, Nikita, Thylmann, Shannon | 0.6–2 s | "Silicon … Valley", "wearable [device] computer" |
| **Stack** | One word per line, aligned toward the subject, leading 0.75–0.9 | 7 (all but Tesla) | 1–4 s | Punchlines and quotes ("on / occasion / kill / them") |
| **Small-over-big pair** | A tiny connective tucked above or beside the XL word | 6: Palantir, FP, Ackman, SN, Thylmann, Shannon | 0.6–1.5 s | "His name's / **Bill Ackman**", "from his / **dorm**" |
| **Dark on light** | Same font in charcoal #333–#444 or near-black on paper, slates and light UI | 7 (all but Tesla) | — | Any light page |
| **Serif italic** | Glow cards on black or ink on paper (FP); one italic word inside a sans line (Thylmann); bold italic payoff word (Tesla) | 3: FP, Thylmann, Tesla | 0.5–1.7 s | Reflective words, questions, "*empire*", "*category*" |
| **Condensed caps** | Yellow #f5cf1d title with glow (Ackman) or white, wide-tracked protagonist nouns (Tesla) | 2: Ackman, Tesla | 1–2 s | The pop-culture title; the protagonist brand |
| **Colour word** | Red name with glow, acid-green money, cyan fill wipe, teal or RGB-split fill, chrome caps | 4: Palantir, Ackman, Thylmann, Nikita | 0.6–1 s | The enemy/icon, money, a status word |
| **Text behind subject** | XL word (40–75 % of width) occluded by the person crossing it | 3: SN (×3), Thylmann, Nikita | 0.6–1.5 s | A name or one-word verdict about the person on screen ("Zuck", "cold", "2017") |
| **Number build** | "1" → "1." → "1.4" → "1.4 billion dollars." across cuts | 3: Ackman, SN, Nikita | 1–2.5 s | Money, ages, durations |
| **Logo or media as a word** | The logo replaces the company name; a video chip sits inline | 2: Palantir, Nikita | 0.8–1.5 s | Brand names |
| **Typewriter, scramble, glyph swap** | Per-character type-on with a cursor; random-glyph scramble; 💰 replacing a letter | 1: Nikita | 0.7–2 s | Text-led gags ("NOTHING", "No B💰dget") |
| **Caption held across cuts** | A keyword or locked block survives while pictures change under it | 4: Palantir, FP, SN, Thylmann | 0.3–3.4 s | Face carousels, a word straddling a cut |
| **Caption suppressed** | No caption while a sign, cover, UI or list carries the words | 5: FP, Ackman, Nikita, Thylmann, Shannon | 0.6 s up to 14 s | Receipts, painting reveals, 3D/UI explainers |

### 5.3 Composites and canvases

| Device | What it looks like | Reels | Length | Used for |
|---|---|---|---|---|
| **Paper canvas** | Off-white page with a heavy grey vignette; a framed photo, polaroid, pinned print, gold frame or sticker cut-out pops in (6 f, slight overshoot, ±3–6° tilt); charcoal captions | 7 (all but Tesla) | 0.5–2.5 s | Name reveals, "who" beats, photo piles, the close |
| **Text slate** | White vignette, black, or Tesla's grey "planet" page with 1–6 words | 7 (all but Palantir) | 0.45–1.7 s (Tesla up to 5 s) | Turns, time jumps, morals, CTA ("Then", "Eight years in", "but honestly") |
| **Page flip** | The same line flips from light page to dark with glow on the trigger word | 2: Nikita (×2), Thylmann | 0.5 s | The climax word; the CTA's "now" |
| **Inset card / PIP** | Footage in a framed card on black or paper: card staircase (grows in 4 steps), PIP shrink to 17 % width, card zooming to full frame, stacked cards | 5: Ackman, Nikita, Thylmann, Shannon, Tesla | 0.5–4 s | "let's be friends" (small), "who is this guy", contrast pairs |
| **Mosaic / collage** | Centre clip shrinks while tiles pack in around it; photo pile; 6-up grid | 5: Palantir, FP, Ackman, SN, Nikita | 0.9–2 s | "billionaire", "every founder", "every CEO", "hundreds of kids" |
| **Split screen** | 2×2 with a logo badge, diagonal 3-way, labelled 1×2 whose winner takes over, triptych, stacked cards (vertical) | 4: Palantir, FP, SN, Tesla | 0.7–4 s | Crews, pairs, "X vs Y" |
| **3D card space** | Tilted wall of tiles with a fly-in (Palantir); labelled cards floating in a black void (Shannon); camera tour of a grid with pinned words (FP) | 3: Palantir, Shannon, FP | 2–7 s | "It all traces back to…", the past, recaps |
| **Cut-out composite** | Outlined or sticker cut-out on paper, a colour block or a swapped background | 3: Palantir, Ackman, Thylmann | 0.6–4 s | Identity hooks, "feared investors", the lip-sync kicker |
| **Colour block** | Flat saturated field (red #ee1c25, brand colours, blue #2555fe) with a cut-out or logo | 2: Ackman, Thylmann | 0.4–0.7 s | An alarm word; a logo strobe |
| **Board / network** | Investigation board (pins, strings, a pun prop) or a network of creator avatars | 2: Ackman, Thylmann | 1.3–2.1 s | "his entire career", "media IPs" |
| **Screen insert** | Photo or typing inside a vintage Mac or CRT | 2: Thylmann, Nikita | 1–1.1 s | "programmer", "no downloads" |
| **One-reel devices** | Timeline ruler scrubbing between year cards (SN ×2); barrel-distorted screen carousel (Shannon); 9:16 fan-edit cards with view counts (SN) | 1 each | 1.4–3.3 s | "traces back to 2010", "phones, the internet, AI", "going viral" |

### 5.4 Proof / receipt devices

| Device | What it looks like | Reels | Length | Used for |
|---|---|---|---|---|
| **UI / document recreation** | PayPal receipt, archived website, Wikipedia paragraph, Google results, IG profile and follow requests, App Store and Top Charts, news article, ledger, paper cover | 7 (all but Tesla) | 0.6–2.2 s each (Nikita 8 of them, Thylmann 11) | Any specific claim: an amount, a date, "called X", "#1", "bought it" |
| **Marker highlight** | Yellow, amber or black bar wipes L→R behind the key words in 6–11 f | 5: Palantir, FP, Nikita, Thylmann, Shannon | 0.5 s wipe | The number or name just said |
| **Marker circle** | Red hand-drawn ellipse draws round a name on a real sign (~10 f) | 1: Ackman | 0.6 s | A company name |
| **Source-audio quote** | The real person, film or news line spliced between VO lines (§8) | 5: Palantir, FP, Ackman, SN, Thylmann | 1.3–5.3 s | Authority, the subject's own words, the film's verdict |
| **Name → face roll call** | Each company or person named in the VO cut to that founder's face | 5: Palantir, Ackman, SN, Nikita, Thylmann | 0.3–0.9 s a face | "Airbnb, Stripe, DoorDash", "some CEO", "everyone in tech" |
| **News proof** | Real lower-thirds, tickers and crash charts ("2008 MARKET MELTDOWN", the CNBC MBIA chart, 60 Minutes bug) | 3: Ackman, Palantir, Thylmann (VHS) | 0.7–3 s | Dates and crashes |
| **Counter / chart climb** | Following count rolls 220 → 899; Top Charts scroll to #1 | 1: Nikita (plus the film's own counter in SN) | 2–2.7 s | "starts following every kid", "hits number one" |
| **Self-reference** | The page's own earlier reel recreated as an IG post | 1: Palantir | 2.1 s | "the internet you scroll all day" |

### 5.5 Metaphor devices

| Device | What it looks like | Reels | Length | Used for |
|---|---|---|---|---|
| **Pop-culture stand-in** | A film, TV or game shot standing in for the subject or the viewer | 6: Palantir, Ackman, SN, Nikita, Thylmann, Tesla | 0.5–2 s a shot | Archetypes (Tony Stark, Belfort, Walter White, Pac-Man for "lost everything", Chandler for "sitting there") |
| **Pop-culture spine** | The same title at the hook, the twist and the close | 3: Ackman (Wolf), Thylmann (Breaking Bad), SN (the film itself) | 3–15 shots | A story built on one analog |
| **Montage burst** | One asset per word or syllable at 2–6 f each: banks, faces, banknotes, logos, a micro-to-macro "powers of ten" descent | 5: FP, Ackman, SN, Nikita, Thylmann | 0.8–3.3 s, 4–20 cuts | Lists, "every/everyone", money and scale ("16 billion visits a month") |
| **Pun object** | A prop that makes the words literal: chess rook for "side piece", End key for "career", folding cards for "folds it all", a money pyramid, a shattering watch for "and then", lights going out for "doesn't let one in" | 4: Palantir, Ackman, Nikita, Thylmann | 0.5–2.5 s | Idioms and abstract verbs |
| **Abstract CG** | HUDs, particle fields, data tunnels, iris vortex, dot spheres, MRI scans | 4: Palantir, FP, Ackman, Shannon | 0.6–6.4 s | Abstract nouns ("information", "thinking", "blame", "intelligence") |
| **3D object or world** | Chess pieces, a folder that opens, a retro CRT, a spinning iPhone, a road map of schools | 4: Palantir, FP, Ackman, Nikita | 1–4 s | A mechanism explained in one move |
| **Meme overlay** | Head lid lifting off full of memes; devil horns and red eyes; a kitten-typing meme card | 3: Palantir, Ackman, Nikita | 0.5–1.8 s | "meme page", "afraid of", the CTA joke |
| **Pull-back reveal** | Zoom out: the receipt is a sheet Trump holds; the room is a painting watched by a cut-out; a crowd photo becomes a framed print | 3: Palantir, FP, Nikita | 1–2 s | "who it was for", "watching you" |
| **Era texture** | VHS bloom, CRT scanlines with RGB split, 1950s interlace | 3: SN, Thylmann, Shannon | 1–2.4 s | "Back in the 90s", the internet present, period film |
| **AI still / painting** | Generated metaphor image (man scrolling in a white room, HQ at dusk); public-domain paintings (Socrates, Creation of Adam) | 3: Palantir, Shannon (AI); FP (paintings) | 0.8–4 s | When no real footage exists |
| **Colour as meaning** | B&W for the loser and colour for the winner; B&W halftone for escalation | 2: Tesla, Palantir | per shot | Contrast pairs, "they didn't like" |
| **Face swap / censor texture** | Thiel's face on Don Corleone; mosaic pixelation as a "digital" look | 1 each: Palantir, Thylmann | 0.4–3.9 s | "the godfather of…"; adult material |

### 5.6 Transitions

| Transition | Look | Reels | Frames |
|---|---|---|---|
| **Hard cut** | 85–95 % of all cuts, landing on word onsets | 8 (Tesla 100 %) | 0 |
| **Flash frame** | White or colour frame, overexposure, light-wipe | 6: Palantir, FP, Ackman, SN, Thylmann, Shannon | 1–2 |
| **Invert flash** | Colour negative, often as the reel's first frames | 4: Palantir, FP, Ackman, Thylmann | 1–3 |
| **Glitch** | Slice displacement + RGB split, datamosh/pixel-sort, scanline, eye-slice, pixelate, smear | 6: Palantir, FP, Ackman, Thylmann, Shannon, Nikita | 2–6 |
| **Whip / zoom-blur** | Directional or radial motion blur, usually with a whoosh | 6: Palantir, FP, SN, Nikita, Thylmann, Shannon | 4–8 |
| **Push-through / shrink-to-card** | Camera flies into a card, photo or tile until it is the next shot, or the shot shrinks into a card | 6: Palantir, FP, SN, Nikita, Thylmann, Shannon | 4–12 |
| **Blur-in / blur-flash** | Defocus → focus, sometimes with +1.5 stops | 3: SN, Shannon, Thylmann | 2–6 |
| **Light leak / light-wipe** | Warm leak, or a soft white plane sliding at 30° | 3: Palantir, FP, SN | 4–5 |
| **Grid-blocks** | White 3×3 cells (hooks only) | 2: Palantir, Ackman | 1–3 |
| **Dissolve / diagonal wipe** | Cross-dissolve through a shared location or a match-cut; diagonal split wipe | rare: Palantir, FP, Shannon | 6–10 |

### 5.7 Camera

| Move | Look | Reels | Timing |
|---|---|---|---|
| **Slow push** | 2–8 % scale across the shot; captions drift 0.5–2 px/f with it | 8 | whole shot |
| **Step-zoom / punch-in** | The same take cut to 3–4 tighter crops, or one 110–200 % punch; reversed as a "zoom-out staircase" | 6: Palantir, Ackman, Thylmann, Nikita, FP, Tesla | a step every 5–10 f |
| **Canvas camera tour** | A virtual camera across a grid, a card space, notebook → folder → photo, a road map, a timeline | 4: FP, Shannon, SN, Nikita | 1.5–7.3 s one-shots |
| **Rack focus** | Whole frame defocuses, then the subject snaps sharp | 3: Nikita, Palantir, Shannon | 2–4 f |
| **Pull-back reveal** | See 5.5 | 3 | 1–2 s |

### 5.8 Finish

Grade, grain, vignette and loudness are in §7 (all 8 reels). Extra finish devices: halftone on cut-outs and backgrounds (Palantir, Ackman), bloom on text (FP, Ackman, Nikita), chromatic fringe on glitch moments (FP, Ackman, SN, Thylmann), a mostly-B&W grade (Tesla, 85 % of footage) and, in SN only, a **progress-bar watermark**: a 4 px white line along the bottom edge that grows with playback, with a 60 px badge holding the logo at its head.

### 5.9 End cards

| Variant | Look | Reels | Length |
|---|---|---|---|
| **Bars → logo** | Two or three diagonal bars slash in (an X, or from the corners) and collapse into the M mark in 12–15 f. Background follows the last shot: black on off-white (Palantir), white on black (Ackman, Nikita), over Apollo footage then black (FP), over the planet (Tesla) | 6 | 1.5–3.3 s |
| **Themed** | The subject's colour (Facebook blue #1a6ae0), a parody tagline ("We are Metro Media House, Bitch!") and a tonal sting | 1: SN | 3.3 s |
| **Serif wordmark** | "Metro Media House" in red/navy serif over a pink outline mark on white | 1: Thylmann | 3.2 s |
| **None: loop** | The last clause ("…which is why") runs straight back into the hook | 1: Shannon (sponsored) | 0 s |

The VO ends 1.5–6 s before the last frame (median ~3 s), and the last shot often holds 0.5–3 s past it.

### 5.10 Frequency budget per 60–90 s reel

| Device | Budget | Range across the 7 horizontal reels |
|---|---|---|
| Visual changes | one every 0.4–1.0 s (~70–150 a reel) | median shot 0.40–1.29 s (§2) |
| L/XL caption moments | one every ~4 s (15–25) | every 2.6–8.6 s |
| Giant XL or text behind subject | ≤1 per 12 s; text behind subject 0–3 | 0–6 |
| Montage bursts | 1–3 (0 in calm pieces) | 0–4 named bursts (0–11 by the §2 detector) |
| Paper-canvas shots | 3–7 | 1–10 |
| Text slates | 2–6, at turns | 0–8 |
| Source-audio inserts | 2–3, 3–12 s in total | 0–4 |
| UI / document receipts | 2–4 (up to ~10 when the story is about software or the web) | 1–11 |
| Pop-culture shots | 2–6 from 1–2 titles (0 is fine) | 0–15 |
| Split / mosaic / 3D card space | 1–3 | 0–6 |
| Cut-out composites | 0–1 sequence, in the hook | 0–3 |
| Flash / invert / glitch accents | 5–15 (one every 5–15 s) | 4–17 |
| Whips and push-throughs | 3–8 | 1–12 |
| Step-zooms / punch-ins | 1–2 | 0–2 |
| Music drops | 1–2 | 0–2 |
| End card | one, 1.5–3.3 s, or a loop | — |

### 5.11 Where the reels differ (don't flatten these)

- **Caption font:** Helvetica Neue Bold (Palantir, SN, Thylmann, Shannon) vs SF Pro Medium/Regular (Ackman; FP reads SF/Inter). Nikita uses Helvetica Neue *Regular* with very tight tracking (−40 to −60), dark grey on paper and white with glow on black. Tesla uses small Helvetica subtitle lines.
- **Serif italic in only 3 reels**, used three different ways; **condensed caps in 2**, used two different ways (§5.2). Palantir's only colour accent is the red "Tony Stark".
- **Caption coverage:** ~100 % (SN, Shannon), ~90 % (FP), ~50 % (Nikita, where UI and 3D scenes carry the meaning). Ackman's news anchor quote has no caption at all.
- **Insert captions:** the same kinetic sans as the VO (FP, SN, Ackman's Forbes quote), XL one word at a time (Thylmann), a film-subtitle glow line (Ackman's Wolf quote), or none.
- **Format:** six reels 16:9, Thylmann 4:3 (1440×1080, centred compositions), Tesla 9:16.
- **Footage-led vs built-led:** SN is 65 % one film; Nikita is 52 % built graphics with no source audio (§6).
- **Pacing:** Thylmann's median shot is 0.44 s, Shannon's 1.0 s; the calm, sponsored piece has no bursts and no inserts.
- **Endings:** six bar-assembly end cards in different colours, one serif wordmark, one loop with no card.

### 5.12 Word → visual logic

Every shot in the beat sheets carries a logic tag. Counted over 447 tagged shots (a shot with two tags counts half to each; IRONY → EMOTION, REVEAL and CONTRAST → LITERAL, CALLBACK and REFRAIN → BRIDGE; glitch frames and end cards excluded):

| Reel | Shots | LITERAL | METAPHOR | POP-CULTURE | RECEIPT | EMOTION | BRIDGE |
|---|---:|---:|---:|---:|---:|---:|---:|
| Palantir | 54 | 54 % | 13 % | 6 % | 12 % | 3 % | 13 % |
| First principles | 70 | 36 % | 29 % | 0 % | 4 % | 16 % | 16 % |
| Ackman | 71 | 29 % | 15 % | 9 % | 20 % | 11 % | 16 % |
| Social Network | 64 | 46 % | 12 % | 8 % | 5 % | 12 % | 16 % |
| Nikita Bier | 47 | 53 % | 11 % | 4 % | 13 % | 11 % | 9 % |
| Thylmann | 69 | 37 % | 10 % | 17 % | 12 % | 5 % | 18 % |
| Claude Shannon | 43 | 56 % | 19 % | 0 % | 6 % | 7 % | 13 % |
| Tesla (vertical) | 29 | 48 % | 7 % | 2 % | 3 % | 22 % | 17 % |
| **All 447 shots** | | **43 %** | **15 %** | **6.5 %** | **10 %** | **10 %** | **15 %** |

- **LITERAL** (the noun said is the noun shown: banks for "every major bank", the Golden Gate for "Silicon Valley") is the default, close to half of all shots.
- **METAPHOR** (~1 in 7: rook for "side piece", iris vortex for "blame") lands on abstract nouns, idioms and verbs. First principles, an idea with no protagonist, runs 29 %.
- **RECEIPT** is only ~10 % of shots but carries every number and claim (UI, documents, news, the person's own words).
- **POP-CULTURE** is few shots but long ones at structural points (hook, twist, close), so its screen-time share is far higher (14–21 % in Ackman and Thylmann, §6). SN's film shots are tagged LITERAL because the film is the topic.
- **BRIDGE** (~15 %) puts connective clauses on neutral shots of the subject or on text slates; **EMOTION** (~10 %) is reaction faces, eyes and blank stares chosen for tone. Tesla, an advice piece on slates, is the outlier at 22 % EMOTION.

---

## 6. Footage mix

Share of screen time by asset type, from the beat-sheet tallies (rounded, %). Footage in a plain frame (Tesla's stacked cards, Nikita's card staircases) counts as footage; designed composites (paper canvases, card spaces, walls, UI recreations, 3D, text slates, cut-outs) count as built graphics even when archival sits inside them.

| Reel | Archival people | News | Film / TV | Company & press | Stock live | Stock CG & AI | Paintings | Built graphics | End card |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Palantir | 39 | 2 | 5 | 9 | 0 | 5 | 0 | 38 | 2 |
| First principles | 20 | 0 | 0 | 9 | 15 | 26 | 8 | 20 | 2 |
| Ackman | 38 | 7 | 14 | 0 | 18 | 8 | 0 | 12 | 3 |
| Social Network | 11 | 0 | 65 | 0 | 3 | 0 | 0 | 17 | 4 |
| Nikita Bier | 23 | 4 | 4 | 0 | 15 | 0 | 0 | 52 | 2 |
| Thylmann | 20 | 4 | 21 | 0 | 10 | 1 | 0 | 40 | 4 |
| Claude Shannon | 17 | 0 | 7 | 0 | 8 | 30 | 0 | 38 | 0 |
| **Average (7 horizontal)** | **24** | **2** | **17** | **3** | **10** | **10** | **1** | **31** | **2** |
| Median (7 horizontal) | 20 | 2 | 7 | 0 | 10 | 5 | 0 | 38 | 2 |
| Tesla (vertical, older) | 29 | 1 | 3 | 11 | 21 | 0 | 0 | 32 | 3 |

*Archival people* = interviews, podcasts, talks, events, archival photos and home movies of the real subjects. Shannon's documentary reenactments are counted as Film/TV, and FP's Starship/Apollo footage as Company & press. Tesla's built graphics are its planet text slates. AI stills are about 1 % on average (Palantir 1 %, Shannon 8 %).

### 6.1 Where each type comes from

| Asset type | Seen as | Likely source | Route for the skill |
|---|---|---|---|
| **Archival people** | Palmer, Karp and Garry Tan interviews; Sohn, Forbes and Oxford Union stages; talk shows, podcasts; archival photos; Shannon's home movies | YouTube (interviews, conference and podcast channels), press photos, Wikimedia, museum collections | **Receipt**: yt-dlp section download, listed for approval; photos from Commons or press kits |
| **News** | 60 Minutes, CNBC "ON THE PHONE", Bloomberg, ABC anchor, 90s VHS | Broadcaster YouTube channels, archive uploads | **Receipt**; keep the bugs and lower-thirds, they are the proof |
| **Film / TV / games** | Iron Man, Avengers, Godfather, Wolf of Wall Street, The Social Network, Breaking Bad, The Big Short, Bruce Almighty, Dr. No, Friends, Pac-Man | Movie-clip channels, fan uploads | **Receipt**, highest legal risk: ≤2 s a shot except a quoted line; always flagged |
| **Company & press** | Anduril HUD and drone reels, SpaceX launches, Tesla livestream, 2007 iPhone keynote, Apollo | Company YouTube channels and press kits; NASA (public domain) | Company footage as a **receipt**; NASA automatic via its API |
| **Stock live** | Bank lobbies, NYSE, money macros, Golden Gate, casino, crowds, typing hands, fire, teens on phones; 70s–90s Wall Street archive | Stock libraries; archival stock | **Artlist shot list** (hand download), Pexels/Pixabay/Coverr API; Internet Archive for period stock |
| **Stock CG** | HUDs, globes, particle fields, data tunnels, MRI scans, micro → macro, chalk equations, CG control rooms | Stock VFX and CG packs | **Artlist** (strong here), or **generated in code** (dot globe, dot sphere, HUD, code scroll, particles) |
| **AI stills** | "ANTHROPIC" HQ at dusk, a paper on a desk, a man scrolling in a white room | Image generation | **Generated**, for metaphor or set dressing only, never presented as a factual photo |
| **Paintings** | Death of Socrates, Creation of Adam, Da Vinci notebook | Public-domain art | Wikimedia Commons, automatic |
| **Built graphics** | Paper canvases, cut-outs, UI recreations, slates, splits, walls, 3D props, end card | After Effects-style comps | **Engine components**; cut-outs via rembg, real pages via shot-scraper, 3D props as pre-rendered alpha clips |

### 6.2 What it means for sourcing

| Route | Asset types | Share (average) | Range across reels |
|---|---|---:|---|
| **Receipts** (yt-dlp, flagged for approval) | archival people, news, film/TV, company & press | **46 %** | 24 % (Shannon) to 76 % (SN) |
| **Stock** (Artlist by hand; Pexels/Pixabay/Coverr, Commons, IA, NASA by API) | stock live, stock CG, paintings | **21 %** | 3 % (SN) to 49 % (FP) |
| **Built in code** (incl. end card) | everything in "Built graphics" | **33 %** | 15 % (Ackman) to 54 % (Nikita) |

- **Stock alone can't make this look.** It covers about a fifth of screen time; nearly half is receipts. The sourcing stage must start with a receipt list (clip, URL, in/out, why) for approval (§10.4).
- **Receipts are short.** Shots run 0.4–1 s, so download only the needed section (`yt-dlp --download-sections`), never whole videos.
- **The built third is the cheapest, fully automatable lever**: paper canvases, UI receipts, slates and cut-outs need only a photo or a screenshot. When receipts are thin (an obscure or historic subject), shift the mix toward built graphics and stock CG, as Nikita (52 % built) and Shannon (38 % built + 30 % CG/AI) do.
- **Artlist's job is the stock layer** (~20 %): banks, money, cities, crowds, hands, HUDs, particles. The free APIs fill gaps; Commons/NASA/IA cover paintings and public-domain archive.
- **One film can carry a reel only when the film is the topic** (SN, 65 %). Otherwise film/TV runs 0–21 % (median 7 %).

---

## 7. Finish: grade, texture, loudness

| Reel | Luma avg | Black / white points (8-bit, 10th/90th pct) | Saturation avg | Loudness | LRA |
|---|---:|---:|---:|---:|---:|
| Palantir | 106 | 56 / 163 | 8.7 | −14.2 LUFS | 2.9 LU |
| First principles | 75 | 38 / 123 | 6.9 | −14.2 | 4.8 |
| Ackman | 85 | 36 / 131 | 11.5 | −14.2 | 3.3 |
| Social Network | 81 | 43 / 119 | 8.6 | −14.1 | 4.7 |
| Nikita Bier | 109 | 63 / 160 | 4.5 | −14.1 | 2.8 |
| Thylmann | 113 | 68 / 156 | 10.1 | −14.1 | 3.5 |
| Claude Shannon | 88 | 55 / 133 | 4.2 | −14.1 | 2.3 |
| **Your XR trial** | 101 | 48 / 163 | **21.9** | **−16.7** | 3.3 |

- **Muted, matte grade**: saturation runs at roughly ¼–½ of your XR trial; blacks are lifted (no crushed 16s), highlights roll off well before clipping. A consistent "documentary LUT" look across very mixed sources: that's what makes archival, film and stock feel like one piece.
- **Texture**: fine grain/halftone on cut-outs, vignette, occasional light leaks, chromatic fringing on glitch moments, motion-blur whips.
- **Loudness**: every reel is mastered to **−14 LUFS integrated** with a **narrow 2–5 LU range**: compressed, broadcast-tight VO on top of music.

---

## 8. Sound design

Loudness and range are in §7 (−14 LUFS integrated, 2–5 LU). This is what happens inside that envelope.

### 8.1 Music

| Reel | Bed | Hard drops (music cut to silence) | Other moves | End |
|---|---|---|---|---|
| Palantir | Rhythmic pulse (a kick every 0.5–0.75 s), then a tense pad | 52.8–56.0 under Karp's quote; **slams back louder** (+5–10 dB) on "And its first customer…" | Impact on the turn ("But", 17.3); boom into the 3D wall (41.9), double boom on the tile fly-through (45.3–46.8); hit on the logo glitch | Fades over the end card |
| First principles | Ambient cinematic bed, no steady beat | none | ~15 booms/risers at section changes; ~0.5 s dips before each serif "breath" card; ~10 dB duck under the Elon quotes | Runs into the end card |
| Ackman | Driving bed | 61.0–63.0 for "Carl, fuck you"; **hard re-entry, louder**, on "And then" | Swell on the yellow title; ~10 dB duck under the Wolf quote; hit on "bury"; riser out of the news quote; swell on "$1.4 billion" | Fades by 89.5; near-silent end card |
| Social Network | Sustained tonal pad | 22.4–24.0 (white page "It was supposed to be a warning") and 33.7–35.1 (Erica's line), each with a sub boom | Bass hit after "Facebook!"; **energy lift** (+8 dB low end) at 38.1 on "The year the movie dropped" | Tonal sting on the logo |
| Nikita Bier | Quiet near-mono pad, no drums | 26.4–28.0 on "mysterious, nothing posted" | Whooshes, risers and swishes on ~15 graphic moves carry the rhythm | Pad stops, rising tonal sting on the logo |
| Thylmann | Compressed beat-driven track (~72 BPM) | 50.1–52.3 under "You're goddamn right", **boom re-entry** on "Until 2010"; 0.2 s of digital silence before the song kicker | Short dips either side of each insert | Near-silent end card |
| Claude Shannon | Soft ambient pad, well under the VO | none | Short ducks before "Meet Claude Shannon" and after "reconstruct" | No tail: the loop cuts mid-music |
| Tesla (vertical) | Tonal pad / piano | 34.1–34.9 as the first "Be the only COACH" card lands, then a new layer | 0.75 s silent cold open; swell at ~6 s; dip before "Boom." | Tail fades under the end card |

- **The bed never stops by accident.** Silence detection finds nothing except the deliberate drops.
- **Drop-and-slam is the house signature (6 of 8 reels):** cut the music to silence for 0.8–3.3 s under the line that must land (a real quote, a profane punchline, a moral on a white page), then bring it back on the next VO word, often into a louder section.
- **Two bed styles:** driving and rhythmic for confrontational stories (Palantir, Ackman, Thylmann); ambient pads for explainers (FP, SN, Nikita, Shannon, Tesla), where booms and whooshes supply the rhythm.
- **Cuts follow words, not the beat.** In First principles 82 % of cuts land within 120 ms of a word onset (64 % by chance) while beat alignment is at chance; Thylmann shows only a mild beat affinity. Put booms on the cuts; don't cut to the music.
- **Tails:** the VO ends 1.5–6 s before the last frame; the bed fades over 0.5–1.2 s, or stops and a short tonal sting marks the logo (SN, Nikita).

### 8.2 Source-audio inserts

| Reel | Inserts | Length | Captions | Music under it |
|---|---|---|---|---|
| Palantir | 2: Avengers "Genius, billionaire…"; Karp "…on occasion kill them" | 1.9, 3.9 s | One word per beat, centred, M; Karp kinetic, last clause an XL right-aligned stack | Avengers: music continues. Karp: music cut, slams back |
| First principles | 3 blocks / 6 clips: the 4-voice supercut; Elon ×2 | 3.4, 3.8, 5.3 s | Same sans as the VO, in the empty side of frame; "Nobel prize" L | Ducked ~10 dB; each Elon block entered with a scanline glitch + boom |
| Ackman | 3: Wolf "was all this legal?"; ABC anchor; Ackman at Forbes | 3.0, 3.2, 5.3 s | Film-subtitle glow line; none; kinetic with XL hits | Ducked ~10 dB; riser out of the news line; music on under Forbes |
| Social Network | 2: "Welcome to Facebook!"; "you're an a\*\*hole" | 1.4, 1.3 s | Like the VO, punch word XL; profanity asterisked, audio left clean | First: music on, bass hit after. Second: music drop + sub boom |
| Thylmann | 4: Walter ×2, Tuco, a sung "Nobody does it better" | 1.6–3.0 s | XL one word at a time ("Tight" grows on each repeat); the song uncaptioned | Short dips; full drop under "goddamn right"; 0.2 s of silence before the song |
| Nikita, Shannon | 0 (Shannon's archival is all muted) | — | — | — |
| Tesla | 1 non-speech: the glass-crack impact | 0.2 s | — | After 0.75 s of silence |

- **2–4 inserts per reel where used, 1.3–5.3 s each, about 4–12 % of runtime.** Two reels manage with none.
- **Placement:** at the hook (the film line answering the pop-culture claim); as a punchline answering a narrator set-up ("And they didn't think," → "you're an a\*\*hole"); as authority mid-story; at the bottom of the arc in the subject's own words.
- The VO leaves a hole for the insert, which keeps its own room tone or crowd. Entry is often marked by a glitch or flash plus a boom.
- **Music under it** continues for a film one-liner, ducks ~10 dB for a long quote, and **drops out** for the line that must land.

### 8.3 Sound effects

| SFX | Where it sits | Reels |
|---|---|---|
| **Sub boom / bass impact** (40–100 Hz, ~1.2 s decay) | Turns ("But"), invert flashes, 3D fly-ins, music re-entries, white-page drops | 5: Palantir, FP, Ackman, SN, Thylmann |
| **Whoosh / swish / riser** | Whips, card and camera moves, graphic transitions, out of an insert | 5: Nikita (~15), Shannon, FP, SN, Ackman |
| **Ticking pulse** | Under a slow camera push (FP's folder dive, as part of a riser) | 1: FP |
| **Glitch static / data noise** | A noise bed under a CG fly-through that hard-stops on the keyword ("information"); a static burst on "transmit" | 1: Shannon |
| **Real impact sound** | The glass crack in the silent cold open | 1: Tesla |
| **Tonal sting** | A 1.2 kHz chirp or a rising glide as the logo lands | 2: SN, Nikita |

No typing, click or pop sounds were detected on caption entrances or typewriter text: words appear silently.

### 8.4 Voice

- **One close, compressed narrator per reel**, ~3.1 words/s in the horizontal reels with no gap over 0.4 s (§2). Pace moves with content: Nikita 3.6 w/s, Ackman 2.8 (three inserts and a black pause), Tesla 3.9.
- **At least two narrators on the account:** a lower male voice (F0 ~110–130 Hz: FP, SN) and a clearly higher one (F0 ~205 Hz: Thylmann).
- **AI-voice suspicion** exists only for Tesla, where a top comment calls it out ("HATE the AI voice"). Nothing in the horizontal reels' audio proves human or TTS either way.
- Some lines that look like quotes are the narrator ("Carl, fuck you", "I want that."). Pitch and spectral centroid separate them: the Ackman narrator sits at ~2.9–3.3 kHz centroid vs 2.4 kHz for the ABC anchor and 1.7 kHz for the Forbes clip.

**For the engine:** `music.drops`, `inserts[]` and `sfx[]` already cover drop-and-slam, quotes and booms. Partial ducks (−10 dB), fades and tails are not expressible yet (see Engine gaps in [patterns.md](.claude/skills/docu-reel/references/patterns.md)).

---

## 9. Your XR trial vs. the house style (preview for the final step)

| Dimension | Metromedia | XR trial |
|---|---|---|
| Typography | Mixed-case grotesque, one word at a time, scaled by meaning; serif italic for emotion | Extended black all-caps (Monument/Druk Wide-like), full phrases, knock-out text filled with footage |
| Colour | Muted, matte, footage-led | Brand blue colour blocks, saturated, graphic-led |
| Pacing | 0.4–0.8 s median, montage bursts | 1.08 s median, no bursts |
| Graphics | Paper canvas, cut-outs, 3D walls, UI recreations | Counters, line charts, headline cards, picture-in-picture on blue |
| Audio | −14 LUFS, clip sound bites | −16.7 LUFS |

The plan: keep **your** typography and colour identity, adopt Metromedia's **pacing, word→picture logic, caption timing, collage vocabulary, grade discipline and audio finish**.

---

## 10. Tooling research (GitHub + X)

Full reports: [research/github_repos.md](research/github_repos.md) (every repo checked against the GitHub API on 21 Oct 2026) and [research/x_findings.md](research/x_findings.md) (X posts read through a public mirror, since X is login-walled).

### 10.1 What we learned about Metromedia itself
- **Who:** founder Saksham Gaur (@whysaksham). Proprietorship, sells "content infrastructure" to VC and tech companies (20 to 100+ videos a month). Claims 1B+ views and 8,000+ videos.
- **Tools and fonts:** nothing credited publicly. A third-party YouTube tutorial ("Edit Viral Instagram Reels Like Metro Media House | After Effects") and a Gumroad "MetroMedia House Project File" exist, which suggests **After Effects** is the usual way people recreate it. Not confirmed as their own stack.
- **Sponsorship model:** several reels are paid collabs with @usvchq (AngelList's USVC). The "comment BOOK" call to action and "Presented by…" captions are part of the format.

### 10.2 The landscape
- **Jan 2026:** Remotion launched official Agent Skills (18.9M views).
- **Apr 2026:** HeyGen open-sourced **HyperFrames** (Apache-2.0).
- **Since 22 Sep 2026:** an Opus 5.5 "motion designer" wave of viral code-drawn videos.
- **Gap:** almost nothing public edits **real stock and archival footage** in this documentary style. The closest pieces are below, and none is a complete answer.

### 10.3 Worth using or borrowing from
| Need | Best option | Why |
|---|---|---|
| Compositor | **Remotion** + official `remotion-dev/skills` (incl. `maps`, `captions`) | Most mature engine for an agent; deterministic; handles many clips well. **Licence:** free for individuals and companies of up to 3 people, otherwise $25/seat/month. |
| Alternative compositor / block library | **HyperFrames** (Apache-2.0) | 200+ blocks close to this look: `x-post`, `instagram-follow`, `marker-highlight`, `count-up`, `paper-collage-reveal`, `grain-overlay`, `world-map`, `kinetic-center-build`. Pre-1.0, so it changes fast. |
| Component libraries | **Remocn** (MIT, shadcn-style), **Remotion Elements** (News Article Highlight, Polaroid, Number Counter, Paper Texture, A-to-B map) | Copy source into the project and restyle. |
| Pipeline design to borrow | **OpenMontage** "documentary-montage" (AGPL): CLIP-searchable stock + archive corpus with licence per clip. **video-use** (MIT): self-checking cut loop with filmstrip PNGs. **b-roll-finder** (MIT): routes each beat to *receipts / entity / concept / meme*, which is close to Metromedia's word→picture logic. | Borrow ideas, not code (AGPL). |
| Harness / QA method | **@0xMovez's course** (3.7M views): reference → style guide, contact-sheet critique rubric scored to ≥8/10, −14 LUFS, determinism check | Matches what we're building. |
| Word timings | **WhisperX** forced alignment of the *known script* (avoids misspelt names); whisper.cpp already installed as fallback | — |
| Cut-outs | **rembg** `birefnet-general`; **SAM 2** for cutting a person out of moving footage | — |
| Headline / tweet callouts | **shot-scraper** (captures the real page element) | — |
| Maps | `remotion-maps` + Natural Earth. **For India use `ne_10m_admin_0_countries_ind.geojson`** (India's legal border view). | — |
| Reference analysis + QA | PySceneDetect, ffmpeg loudnorm, contact sheets | — |

### 10.4 Footage sources and rules
- **Artlist:** the Enterprise API covers **music only**; the Artlist AI MCP only **generates** images, video and voiceover and doesn't search the stock catalog. The Pro licence **forbids automated downloading** (and caps manual downloads at 100 clips a day). So the compliant flow is: Claude writes an Artlist shot list with search terms → you download by hand into `assets/artlist/` → Claude indexes that folder and edits from it.
- **Automatable free sources:** Pexels, Pixabay and Coverr APIs (stock); Wikimedia Commons, Internet Archive and NASA (archival, with licence metadata). Write a licence sidecar and `CREDITS.txt` automatically.
- **Storyblocks** now has an official MCP (10M pre-licensed clips) if you ever want licensed stock that Claude can search directly.
- **"Receipts"** (founder interviews, news clips, film scenes) are the backbone of this style and also its legal risk: they're unlicensed YouTube/broadcast material used under fair-use-style reasoning. The skill should flag every such clip for your decision, never fetch it silently.

### 10.5 Skip
- MoneyPrinterTurbo / ShortGPT / short-video-maker: generic 9:16 stock slideshows (short-video-maker also has a public CVE).
- Generative "Vox collage" skills: the look is right but the imagery is AI-generated, which is wrong for factual stories.
- The Opus 5.5 showreel prompts: abstract code-drawn graphics, no footage.
- `anthropics/ae-mcp` is a fake directory listing (404), and `anthropics/skills` has no video skill.

---

## 11. Proposed skill architecture (Step 2)

A new, standalone skill built only for this documentary/explainer style. It shares nothing with the existing humbl-voice-videos skill (different format, look and rules). It's split into stages so each one can be built, tested and improved on its own. Windows-first.

```
~/.claude/skills/docu-reel/                    # working name
├── SKILL.md            workflow + house rules + compute rules
├── STYLE.md            this report, distilled into numbers and rules (Metromedia base)
├── BRAND.md            your XR/QWR layer: fonts, blue, counters, knockout type (final step)
├── references/
│   ├── script.md       hook formulas, beat structure, length budget, source-audio slots, closers, IG caption
│   ├── word-to-visual.md  the mapping logic: LITERAL / METAPHOR / POP-CULTURE / RECEIPT / EMOTION, with examples from the 8 reels
│   ├── patterns.md     every pattern in §5 with when-to-use, frequency budget and its storyboard JSON
│   └── sourcing.md     source priority, Artlist shot-list flow, licence ledger, receipts policy
└── engine/             Remotion 16:9 1920×1080 @25 fps
    ├── src/Reel.tsx, types.ts       storyboard → timeline
    ├── src/components/   WordCaption · SerifGlow · CondensedTitle · CutoutBgSwap · PaperCanvas ·
    │                     Polaroid/Frame/Pin · GridMosaic · TiltWall3D · InvestigationBoard ·
    │                     UIRecreation(+marker) · MemeOverlay · ColorBlock · MontageBurst ·
    │                     GridBlockWipe · LightStripGlitch · Grade · Grain/Vignette · EndCard
    └── tools/            align (WhisperX/whisper.cpp) · plan (script+words → storyboard draft) ·
                          stock (Pexels/Pixabay/Coverr/Commons/IA/NASA + CREDITS) · artlist-index ·
                          cutout (rembg) · capture (shot-scraper) · conform (ffmpeg 1080p25) ·
                          finish (grade + grain + loudnorm −14 LUFS) · qa (contact sheet + metrics vs STYLE.md)
```

### Stages
| # | Stage | Input → output | Built from this report |
|---|---|---|---|
| 1 | **Script** | topic or draft → `script.txt` (190–310 words for 60–100 s at ~3.1 w/s), one beat per line, marked source-audio slots, hook + name reveal + mirrored close | §3 |
| 2 | **Voice + timing** | your recording (or TTS) → silence-tightened `voice.wav` + `words.json` (forced alignment of the known script) | §2 (no gaps > 0.4 s) |
| 3 | **Edit plan** | script + words → `storyboard.json`: shot boundaries every 1–3 words, a pattern per shot, a visual query per shot, caption emphasis (XL words), burst placement | §2, §4, §5 + beat sheets |
| 4 | **Sourcing** | storyboard → assets: API stock auto-downloaded with licence sidecars; an **Artlist shot list** for you to download by hand; archival/receipt clips proposed for your OK; cut-outs and screenshots generated | §6, §10.4 |
| 5 | **Compose** | storyboard + assets → Remotion timeline; preview with stills, not full renders | §4, §5 |
| 6 | **Finish + QA** | render → grade, grain, −14 LUFS; contact sheet + metrics (median shot, words/s, caption timing, loudness) checked against STYLE.md; up to 3 fix passes | §7, §8 |
| 7 | **Your style** (last) | swap in BRAND.md: your typography, blue, counters, knockout type; keep Metromedia's pacing and logic | §9 |

### Decisions needed before building
1. **Engine licence:** Remotion is free for you only if your company has ≤3 people; otherwise $25/seat/month. HyperFrames (Apache-2.0) is the free alternative, and its block catalog is closer to this look out of the box.
2. **Voiceover:** your own recording (recommended; matches the format) or TTS (ElevenLabs gives word timestamps for free).
3. **Receipts policy:** how far to go with film/TV/news/interview clips (the style depends on them). The skill will always list them for your approval.
4. **Python:** the ML helpers (WhisperX, rembg) need a Python 3.11/3.12 environment via `uv`; only 3.14 is installed now.
