# Narrative templates: the story beats Metromedia reuses

Built from the 8 beat sheets in `../beats/`, the top-10 teardown and `REPORT.md`. Machine version: [library.json](library.json) (32 templates, same ids).

**How to read it**
- A template is a beat with one function and a recurring on-screen recipe, found in at least 2 of the 8 reels. Two are marked ABSENT (0/8, kept because they are standard faceless formats). One RARE device (the same-phrase supercut) and the loop ending live inside bigger templates as variants.
- Recipes are chains of device ids from `~/.claude/skills/docu-reel/references/patterns.md`: A hooks, B captions, C composites, D proof, E metaphor, F transitions, G camera, H sound, I end cards. D ids follow that file's section headers (D3 source quote, D4 roll call, D5 news proof); its trigger table mislabels D4/D5. `card[diagram|timeline|map|versus]` are the four card types being added now.
- Reel codes (same as patterns.md): **V** DM5EqooNNOP Tesla (9:16, 49 s), **P** DclpjyxhKF6 Palantir (78 s), **F** Dc803cWhYln First principles (104 s), **A** DdHKc5GBqT- Ackman (95 s), **S** Dasq8-6tbt9 Social Network (75 s), **N** Da5jDu6twVc Nikita Bier (71 s), **T** DannngAtLyY Thylmann (81 s), **C** Ddy9H_LIZgr Claude Shannon (65 s).
- Durations are seconds per beat; % is position in the reel. "Shots" counts visual units in the beat.

## Summary

| id | name | family | freq | duration (s) | trigger examples |
|---|---|---|---|---|---|
| T01 | Superlative claim over an ironic picture | hook | 5/8 | 1.7–4.3 | "This is the most…", "…is afraid of", "isn't the first" |
| T02 | Hidden origin | hook | 3/8 | 2.6–5.1 | "secretly owned by", "traces back to", "named X after" |
| T03 | Pop-culture twin + movie line | hook | 3/8 | 4.8–5.7 | "he's basically [icon] in real life", "the real [icon]" |
| T04 | Cold-open question (beat 2) | hook | 3/8 | 1.5–6.1 | "But what does that actually mean?", "then how is it…?" |
| T05 | Cold-open stat + stake | hook | **ABSENT** | 1.5–3.0 | script opens on "$N billion", "N%" |
| T06 | Name → face roll call | people | 6/8 | 0.9–3.6 | company lists, "some CEO", "everyone in tech" |
| T07 | Company intro | people | 5/8 | 0.6–3.4 | "called X", "That became X" |
| T08 | Name reveal | people | 4/8 | 1.5–2.4 | "His name's…", "Meet…", "named…" |
| T09 | Origin / underdog backstory | people | 3/8 | 6.0–9.2 | "Back in 2017…", "As a student…", "No budget…" |
| T10 | Rival / villain intro | people | 3/8 | 1.8–8.8 | "who'd been tearing him apart", "tries to bury" |
| T11 | The turn | story | 8/8 | 0.4–2.6 | "But…", "Then…", "And then", "Eight years in" |
| T12 | Bookend callback | story | 7/8 | 1.3–4.7 | hook word repeated, "the same trick", "N years later" |
| T13 | Escalation run | story | 5/8 | 6.5–18.4 | "He started…", "Every X, every Y…", "tried to bury" |
| T14 | Contrast pair (incl. double-edged) | story | 5/8 | 3.0–7.0 | "didn't say X, they said Y", "versus", "the same thing that made him…" |
| T15 | Year stamp / era jump | story | 5/8 | 0.8–2.4 | "Back in", "In 2002", "Until 2010", "15 years later" |
| T16 | The move (decision) | story | 5/8 | 2.8–8.0 | "instead of X, he…", "so he stops X and starts Y" |
| T17 | Twist reframe (mid-roll re-hook) | story | 5/8 | 9.7–14.2 | "But X is only the side piece", "It was supposed to be…" |
| T18 | Pop-culture button | story | 5/8 | 0.6–3.9 | set-up ending in a comma, "lost everything", "the godfather of" |
| T19 | Receipt drop | proof | 7/8 | 0.6–2.4 | "$10,000 donation", "called X", "bought it", "#1" |
| T20 | Number reveal | proof | 6/8 | 1.1–5.9 | "$1.4 billion", "48 days", "number one", "16 billion" |
| T21 | Place stamp | proof | 5/8 | 0.5–4.0 | "in Silicon Valley", "moved to San Francisco", "on earth" |
| T22 | List beat (triad or burst) | explain | 7/8 | 0.4–6.5 | "X, Y, and Z", "one… one… and one", "every major X" |
| T23 | Mechanism / named framework | explain | 6/8 | 3.7–20.2 | "how to turn X into Y", "calls this the Law of…", "he calls it" |
| T24 | Idiom → pun object | explain | 5/8 | 0.7–4.9 | "side piece", "folds it all", "his entire career" |
| T25 | Myth vs fact card | explain | **ABSENT** | 3.0–6.0 | "Most people think…", "Actually…" |
| T26 | Sign-off (logo or loop) | close | 8/8 | 1.5–3.9 | end of script; "which is why" for a loop |
| T27 | Mirrored closing line | close | 7/8 | 3.0–8.3 | "[A] built X. [B] built Y.", "Neither does [Name]." |
| T28 | Payoff: what it became | close | 6/8 | 5.4–18.4 | "Now look at what that crew runs", "has gone on to shape" |
| T29 | Thesis zoom-out | close | 5/8 | 3.8–7.0 | "If you own the audience…", "this is your move" |
| T30 | Brand moment (CTA / self-reference) | close | 4/8 | 2.1–5.9 | "that's the part we fix", "Book a call now" |
| T31 | Drop-and-slam | sound | 6/8 | 0.8–3.3 | the extreme quote, a profane punchline, a moral slate |
| T32 | Source-audio quote | sound | 5/8 | 1.3–6.5 | [INSERT] line, "[Name] said", an anchor line |

Most frequent: T11 turn 8, T26 sign-off 8, T12 callback 7, T19 receipt 7, T22 list beat 7, T27 mirrored close 7, then T06, T20, T23, T28, T31 at 6.

---

## Hook

### T01 Superlative claim over an ironic picture (5/8: P A V N T)
The biggest claim about the subject, with a first picture that fights it. 0–5 % (N stretches to 12 %), 2–5 shots, cuts 0.08–1.7 s.
**Recipe:** `A1 still (grid-blocks, push 1.00→1.04, halftone)` + `B3 row` → `A2 cutout-swap (plate per place word, 1.0–1.3 s)` + `B4 flank XL place` + `B2 L charged word` → optional `E5 overlay` (horns, tile pops). Variants: strobe `slate "The Most" XL → A4 burst 2 f` (T, N); silent `A6 footage + inserts impact, H2 drop 0–1 s, B8 sandwich` (V).
**Triggers:** "This is the most…", "every CEO in America is afraid of", "isn't the first", "might be the most… alive".

### T02 Hidden origin (3/8: T S C)
A huge familiar thing traced to an obscure source. 0–7 %, 4–5 shots, 0.4–1.6 s.
**Recipe:** `A4 logo burst / logo slam` or `C1 founder collage` → `C1 polaroid stack | sepia print + B5 stack | card[timeline] scrub to the year` → `E1 quirk or proof clip` + `B2 XL year`.
**Triggers:** "secretly owned by", "traces back to", "named Claude after this man", "one man you've never heard of".

### T03 Pop-culture twin + movie line (3/8: P A T)
"He's basically [icon]", then the film speaks in its own audio. 4–11 %, 3–6 shots, 0.5–3.0 s.
**Recipe:** `A2 last plate = film location (fadeOutAt)` → `E1 footage (flash | dissolve)` + `B9 red name | B8 yellow title | B14 behind` → `A3 film line via inserts` (M one-word-per-beat, subtitle line with letterbox, or XL words). Sound: bed on (P), duck −10 dB (A), dip (T).
**Triggers:** "he's basically… in real life", "the real wolf of", "the exact way Walter White built his".

### T04 Cold-open question (3/8: F V A)
Beat 2 of the hook: the question the reel answers (or never does). 3–14 %, 1–6 shots.
**Recipe:** F: `A5 supercut ×4 (own audio, locked serif caption, flicker)` → `space grid tour` → `B7 tiny serif question on a quiet set`. V: footage run 0.3–1.1 s + `B13 numerals + "?"`, answer on a swell. A: `A3 film question, never answered`.
**Triggers:** "But what does that actually mean?", "then how is it…?", "The real question is…".

### T05 Cold-open stat + stake (ABSENT, faceless convention)
No reel opens on a number; they land it 3–6 s in (V "$1 trillion" 3.1 s, S "2010" 4.2 s, N "1 year or less" 6.0 s).
**Recipe if used:** `B13 build XL + mark yellow` or `D2 card[stat]` → `B2 stake line` → T01/T02.

## People

### T06 Name → face roll call (6/8: S P A T N F)
Every name or group noun becomes a face. 22–88 %, 3–7 shots, 0.25–0.9 s each.
**Recipe:** `D4 footage cut on each name onset` + `B1 S | B3 row | B11 locked stack` → resolve `C6 triptych` or `C4 inset shrink`; variant `card[list]` rolodex (F).
**Triggers:** "Airbnb, Stripe, DoorDash", "some CEO", "everyone in tech", "most people building businesses", "someone else's answers".

### T07 Company intro (5/8: N A T P C)
The company appears as its own mark or proof document. 1–66 %, 1–5 shots, 0.6–1.2 s.
**Recipe:** `I3 logo / tile fly-in` → `D1 card[screenshot|wiki] + annotations[ellipse] on the real sign` (`B12` no caption) → optional `E3 descriptor prop` (AAA Jenga). Payoff form: logo XL replaces the word ("That became Palantir").
**Triggers:** "called TBH", "a company called MBIA", "software called NATS", "That became…".

### T08 Name reveal (4/8: P A C T)
The name gets its own beat. 6–26 % (4–21 s), 1–3 shots, 0.25–1.5 s.
**Recipe:** `F glitch` → `C1 paper, photo w 0.32` + `B6 "His | name's"` → `A7 sticker cut-out` + `B5 name stack`. Variants: `still B&W portrait + "Meet" S + XL stack` (C, music duck before); photo inside a vintage CRT (T).
**Triggers:** "His name's…", "Meet…", "a German programmer named…".

### T09 Origin / underdog backstory (3/8: N S C)
Where they started, small and specific. 7–43 %, 6–8 shots, 0.6–1.4 s.
**Recipe:** `T15 year` → `E1 / literal shot per clause` (+ film archetype) → `space labelled cards` (choices) → `T22 triad of lacks` → `B5 stack on the dark side`.
**Triggers:** "Back in 2017, Nikita got a dead app", "You were just this weird kid", "As a student, he couldn't decide". A's "treated him like a crazy person" is a mid-story variant inside T13.

### T10 Rival / villain intro (3/8: A S V)
The antagonist shown through receipts of the conflict. 21–64 %, 3–7 shots, 0.5–2.3 s.
**Recipe:** `B5 name stack on rival close-up` → `D5 news receipts of the feud` → `C4 PIP shrink` on the insincere line → reply via T18/T31. Variants: adjective run with `B14 XXL behind` (S); foil brand graded B&W in a `card[versus]` (V, `E6`).
**Triggers:** "who'd been tearing him apart on live television", "tries to bury Zuck as someone who is cold, ruthless", "didn't fight Dunkin' on…".

## Story

### T11 The turn (8/8)
A 0.4–2.6 s hinge staged as a rest. First at 17–30 %, the main one at 50–76 %; 2–6 per reel.
**Recipe:** `C2 white slate, charcoal S words` | `B7 black serif small-over-big` | `G step-zoom ending on L` | `E3 time prop` | `C3 page flip on the trigger word` + `H3 boom` + `H2 drop or ~0.5 s dip`.
**Triggers:** sentence-initial "But", "Then", "Until", "And then", "And right now", "But honestly", "Eight years in", "And listen".

### T12 Bookend callback (7/8: N F A S T P C)
The close replays the hook's device. 44–97 %, 1–7 shots.
**Recipe:** same device as the hook (`A4 burst + reticle`, `card[timeline]` forward, `C6 2×2 + badge`, `E1 same film`) or the hook's move reversed (`E8`, `shrink`) + `B2` on the repeated word; optional hold 0.5–3 s past the VO. Variant "the same trick again": `C4 inset staircase` reprise (N).
**Triggers:** a hook word repeated, "the same trick", "15 years later", "Neither does Ackman".

### T13 Escalation run (5/8: P T A F C)
Stakes rise clause by clause. 24–67 %, 6–22 shots, cuts 0.3–1.3 s (faster than the reel average).
**Recipe:** `G literal footage per phrase` → `E2 burst` for lists → `B2 L/XL charged word` → `E4 HUD/CG` (+ `zoom-blur`) → inline `D1 card + cursor` → into T11 or T31.
**Triggers:** "He started building weapons", "Every click, every signup, every dollar", "The CEO tried to bury him", "for six years straight".

### T14 Contrast pair (5/8: V F S P A)
Expected vs real, or one trait vs its opposite outcome. 13–86 %, 2–8 shots, 0.4–3.9 s.
**Recipe:** `card[versus] | C6 split 1x2 | C2 slate` side A (loser B&W, `E6`) → side B (display word first, winner in colour, divider takes over) + typed regular labels. Double-edged: `C5 mosaic → blank centre` (P) or `C8 red block → C9 board + pun` (A). Sound: drop as B lands (V 34.1).
**Triggers:** "didn't say X, they said Y", "Don't be X, be Y", "type 1 versus type 2", "nobody took it as a warning", "the same thing that made him… nearly blew out".

### T15 Year stamp (5/8: N A T S C)
The year is the picture. 4–82 %, 1–2 shots, 0.4–1.4 s.
**Recipe:** `B2 L–XL numeral over an establishing literal` (NYSE, `D5` news lower-third, era prop, `look.texture vhs`) | `B14 chrome year behind head` | `card[timeline]` ruler scrub (S) | `C2 slate` for elapsed time.
**Triggers:** "Back in 2017", "In 2002", "then 2008 hit", "Until 2010", "15 years later", "Eight years in".

### T16 The move (5/8: P T A C N)
The decisive choice, against what others would do. 22–62 %, 3–10 shots, 0.2–1.8 s.
**Recipe:** `G step-zoom` ending on the refused word L → bridge close-ups → `E2 burst` of the establishment → `C1 paper scatter` pushed out; or literal UI for the action + `B5 "one by / one"`. `H3 impact` on "But/instead".
**Triggers:** "instead of apologizing… he went and did the one thing", "so he stops selling… and starts buying", "and told Wall Street the whole thing was a fraud". No long "decision hold" anywhere (max ~1.6 s).

### T17 Twist reframe (5/8: P S F N A)
Changes what the story is about; the mid-roll re-hook. 30–88 %, 8–11 shots, 9.7–14.2 s.
**Recipe:** `T11 turn (C3 flip / drop / louder re-entry)` → `E3 prop rising over a shrunken plate` → `I3 logo box → C6 2×2 → C7 tilt-wall into a hidden tile` → `E1 / T18 button` → `T31` or a failure pun.
**Triggers:** "But Palmer is only the side piece", "It was supposed to be a warning", "But honestly, the reason…", "Then right when the bell rings", "he did the exact same thing with Herbalife".

### T18 Pop-culture button (5/8: T S A V P)
A film/TV/game moment answers or performs the narrator's line. 38–77 %, 1–4 shots.
**Recipe:** `B1 set-up` → `F flash` → `E1 clip + inserts` + `B2 XL one word at a time` (repeats grow S→M→L, profanity asterisked) + `H2 dip or drop`, boom after.
**Triggers:** a set-up ending in a comma ("And they didn't think,", "Ackman said,"), "lost everything" (Pac-Man), "the godfather of", "if you're sitting there".

## Proof

### T19 Receipt drop (7/8: P N T C A S F)
Every claim gets an artefact. 17–85 %, 0.6–2.4 s; 2–4 per reel (8–11 in web stories).
**Recipe:** `D1 card[receipt|headline|wiki|search|ig-profile|ig-post|app-store|list|screenshot]` (pop 7 f, push 5 %) + highlight wipe 6 f / `cursor` / `annotations[ellipse]` + `B12` → optional `E8 pull-back (shrink)` to who holds it.
**Triggers:** "a $10,000 donation", "Discord bought that one too", "software called NATS", "a paper called".

### T20 Number reveal (6/8: A T N S V P)
The figure builds as spoken. 6–77 %, 1–20 shots, 0.08–1.7 s.
**Recipe:** `E2 money strobe 2–3 f` → `B13 build chars` + `B2 XL` + mark yellow / `B9 green` → `E1 payoff clip`. Climb variant: `card[chart|app-store rank|ig-profile followers|stat]`; news variant `D5` crash chart.
**Triggers:** "$1.4 billion", "16 billion visits a month", "in 48 days", "number one", "19-year-old".

### T21 Place stamp (5/8: P S A T N)
The landmark, globe or map is the place word. 1–85 %, 1 shot, 0.5–4.0 s.
**Recipe:** landmark aerial + `B2 L` | `A2` bg swap behind the cut-out | `E4 globe + B4 flank` | `card[map]` fly-in (N's 3D road map is the only real map move).
**Triggers:** "Silicon Valley", "moved to San Francisco", "in America", "on earth", "every high school in the country".

## Explain

### T22 List beat (7/8: F C P N A T S)
Triad (3 items, 0.6–2.3 s each, L keyword) or burst (4–20 items, 2–6 f each).
**Recipe:** triad `footage per item + B2 L` → `C6 triptych | space carousel`; burst `E2 burst (B&W/duotone)` + `B3 row` → `F invert` exit.
**Triggers:** "Your business model, your market, your product", "phones, the internet, and ultimately AI", "one builds… one runs…", "every major bank". Numbered listicle cards: ABSENT.

### T23 Mechanism / named framework (6/8: N C F T V P)
How the trick, system or rule works. 11–76 %, 4–12 shots, bimodal 0.2–4.0 s.
**Recipe:** literal system image → `card[diagram]` steps | `D1` UI chain + `cursor` | `E4` continuous CG fly-through with a noise bed stopping on the XL keyword. Framework variant: authority face + name → framework L → `card[versus]` labelled, winner takes over → `T22` attributes → output (`T20` / `I3`). Captions often `B12` suppressed.
**Triggers:** "how to turn information into…", "calls this the Law of Category", "He calls it type 1 versus type 2", "aimed it at hunting terrorists instead". Money-flow/cap-table diagrams: ABSENT (network graphs only, P and T).

### T24 Idiom → pun object (5/8: P A T N F)
A prop performs the idiom. 10–74 %, 1–2 shots, 0.7–4.9 s.
**Recipe:** `E3 prop clip` | `overlays (anim rise) + shrink` (rook over the shrunken interview) | `C9 board + sticker prop`, `B4 flank` around it, `H3 boom` or music re-entry.
**Triggers:** "side piece", "his entire career", "folds it all into one", "pyramid scheme", "doesn't let a single one in", "playbook".

### T25 Myth vs fact card (ABSENT, faceless convention)
**Recipe if used:** `C2 slate "Most people think…" | card[versus] MYTH (B&W)` → `B7 "actually"` → fact footage + `B2 L` + `H3 boom`. Metromedia runs this logic unlabelled inside T14.

## Close

### T26 Sign-off (8/8)
Logo card (7) or loop (C). 94–100 %, 1.5–3.9 s.
**Recipe:** `I1 end-card` bars → mark, bg follows the last shot; variants over footage (F), themed colour + parody tagline (S), serif wordmark (T); `I2` loop (C). `H3` tonal sting or bed fade; VO ends 1.5–6 s before the last frame.

### T27 Mirrored closing line (7/8: P F A V T S N)
A two-part line that mirrors or reverses. 77–98 %, 1–6 shots; the last shot holds 1.8–5.3 s.
**Recipe:** `C1 pinned photo + B6 flank` (half A) → `T12` callback / `D1 card[ig-post]` / `B10` (half B) → `E8 frame reveal` or bookend film held past the VO + `B5` column, final noun L fading.
**Triggers:** "The PayPal Mafia built… The Palantir Mafia built…", "would rather have the excuse than the answer", "Neither does Ackman.", "never in the adult business, he was in the empire business".

### T28 Payoff: what it became (6/8: P S C T N A)
The exit, the empire, the crew, the legacy. 44–100 % (median ~70 %), 3–22 shots, 0.3–1.6 s.
**Recipe:** `H2` louder re-entry / energy lift + new-world cut → `C6 diag3 | 2×2 + badge` → `T22` member + object pairs → `T06` / `T20` / `T19` → legacy variant: `space` product carousel.
**Triggers:** "And you can see it in the numbers", "Now look at what that crew runs", "has gone on to shape", "Facebook bought it in 48 days".

### T29 Thesis zoom-out (5/8: T N F V S)
The lesson, often turned to "you". 54–93 %, 4–7 shots.
**Recipe:** `D4` roll call for the general noun → one icon held wide + `G` punch-in → `E1` stand-in for "you" or eyes + "you" L → `C2` imperative slates (`B7` payoff word).
**Triggers:** "If you own the audience, you never have to…", "While everyone in tech obsesses over…", "this is your move. Stop competing.".

### T30 Brand moment (4/8: N T P S)
CTA (N, T), self-reference (P), parody tagline (S). 89–100 %.
**Recipe:** CTA `C4 insets shrinking on black` → `E5 meme card, smallest type` → `C3 "Book a call" → flip on "now"` → `I1`. Pitch: `C2` → `card[diagram]` network + keyword chip → 0.2 s silence → lip-sync lyric kicker → wordmark. Self-reference: `D1 card[ig-post]` of the brand's own reel. Parody: tagline on `I1`.
**Triggers:** "So if you've built something great and nobody's showing up", "that's the part we fix", "Book a call now", "when it comes to building media IPs".

## Sound

### T31 Drop-and-slam (6/8: P A T S N V)
Silence under the line that must land, then the next act slams back louder. 30–72 %, drop 0.8–3.3 s, 1–2 per reel.
**Recipe:** `F glitch/scanline` → held `D3` face or `C2` slate (push 1.00→1.03) + `H2 music.drops` + `B5 XL stack` → next word on the louder re-entry + `H3 sub boom` + hard cut to a new world.
**Triggers:** the extreme real quote (Karp), a profane punchline ("Carl, f*** you."), the moral slate ("It was supposed to be a warning"), "mysterious, nothing posted", "Be the only COACH".

### T32 Source-audio quote (5/8: P F A S T)
Their own words (or a film/news line) spliced into the VO. 0–84 %, 1.3–6.5 s, 2–4 per reel.
**Recipe:** VO hole → `F scanline | glitch` + `H3 boom` → `D3 footage (media.volume 1 | inserts)` + `B1` in the negative space + `B2 L` phrase + `B5 stack` last sentence; anchors uncaptioned (`D5`, `B12`) with a riser out; films as `A3` subtitles. Music `ducks −10 dB` or → T31.
**Triggers:** "[INSERT]" lines, "Question your constraints.", "Funds down 35%…", an anchor's "most serious recession".

---

## Starter-list check

CONFIRMED = in ≥ 2 reels; RARE = 1 reel; ABSENT = 0 in Metromedia (common in faceless YouTube).

| # | starter template | verdict | evidence | maps to |
|---|---|---|---|---|
| 1 | Cold-open stat + stake | ABSENT as opener | No reel opens on a number; numbers land 3–6 s in (V 3.1 s "$1 trillion", S 4.2 s "2010", N 6.0 s "1 year or less") | T05, T20 |
| 2 | Cold-open question | CONFIRMED 3/8 | F 8.04, V 2.47, A 6.92 (film line, never answered); always beat 2, never the first line | T04 |
| 3 | Contrarian claim | RARE (pure form) | Only V opens "isn't the first car company"; P, A, N, T open on superlatives instead | T01 |
| 4 | In medias res | RARE | V's silent cold open on the viral Cybertruck moment; no reel flashes forward and rewinds | T01 (silent variant) |
| 5 | Meet the founder | CONFIRMED 4/8 | P 8.00, A 9.95, C 3.96, T 18.68 | T08 |
| 6 | Meet the company | CONFIRMED 5/8 | N 11.68 (tbh tile), A 19.80 (MBIA), T 21.04 (NATS), P 50.25 (Palantir logo), C 31.50 (Bell Labs) | T07 |
| 7 | Underdog backstory | CONFIRMED 3/8 | N 8.72 (dead app, no budget), S 5.12 (weird kid), C 18.33 (student); A's "crazy person" mid-story | T09 |
| 8 | Rival / villain intro | CONFIRMED 3/8 | A 51.80 (Icahn), S 15.64 (bury Zuck, villain portrait), V 14.00 (Dunkin foil) | T10 |
| 9 | Quote card on footage | CONFIRMED as source audio; static card ABSENT | 5/8 splice the real voice with kinetic captions (P, F, A, S, T); no quote card with marks/attribution anywhere | T32 |
| 10 | Timeline / year roll | CONFIRMED 5/8 as a year stamp; ruler RARE | Years in N, A, T, S, C; the timeline ruler graphic only in S (2.75, 59.72) | T15 |
| 11 | Decision moment (hold) | CONFIRMED as "the move"; the hold ABSENT | P 17.38, T 43.60, A 25.36, C 25.04, N 22.12; never held > ~1.6 s, step-zoom instead | T16 |
| 12 | Reversal "then everything changed" | CONFIRMED 8/8 | Turn beats in every reel (S 22.44, P 17.38, F 78.38, A 63.20…) | T11, T17 |
| 13 | Before/after split | RARE | Only S's "Before…" / white-page "Then this film comes out"; no split-screen before/after | T14, T11 |
| 14 | Escalation montage | CONFIRMED 5/8 | P 25.33, T 25.24, A 28.20, F 24.60, C 34.90 (S, N label theirs escalation but build it from T10/T23) | T13, T22 |
| 15 | Cliffhanger / mid-roll re-hook | CONFIRMED as twist reframe; true cliffhanger RARE | Twist at 30–88 % in P, S, F, N, A; only A leaves a question unanswered (hook) | T17, T04 |
| 16 | Number reveal | CONFIRMED 6/8 | A 48.16, T 56.40, N 49.48, S 27.08, V 3.10, P 13.00 | T20 |
| 17 | Receipts | CONFIRMED 7/8 | All but V (PayPal receipt, Bloomberg, Wikipedia, paper cover, MBIA site, fan-edit view counts, rolodex) | T19 |
| 18 | Chart build | CONFIRMED 3/8 | N Top Charts + following counter, A CNBC MBIA crash chart, S the film's flip counter | T20 (climb variant) |
| 19 | Map / geography fly-in | CONFIRMED as place stamp 5/8; map fly-in 2/8 | Landmarks/globes in P, S, A, T, N; map moves only N (3D road map) and P (tracking map) | T21 |
| 20 | Comparison A vs B | CONFIRMED 5/8 | V stacked cards ×4, F Type 1/Type 2 split, S warning/aspiration, P and A double-edged | T14 |
| 21 | Money flow / cap table diagram | ABSENT | 0/8; network graphs only (P 50.25, T 72.70); a payments diagram exists in DaDhP4JNAq9, outside the 8 | T23 (diagram variant) |
| 22 | How it works (3-step) | CONFIRMED 6/8 | N, C, F, T, V, P | T23 |
| 23 | Analogy visual | CONFIRMED 5/8 | Chess rook (P), End key / pocket watch / pyramid (A), folding cards (T), lights out (N), folder (F) | T24, T18 |
| 24 | Myth vs fact | ABSENT as a labelled card | Logic present unlabelled (F "isn't because X. It's because Y", V "didn't say / said") | T25, T14 |
| 25 | Listicle item card | ABSENT as numbered chapters | Lists live inside sentences (triads/bursts in 7/8) | T22 |
| 26 | Villain / genius reframe | CONFIRMED 2/8 (+S) | P 9.90 and A 11.72 "the same thing that made him X…"; S's warning that became an aspiration | T14 (double-edged), T17 |
| 27 | Closing reversal | CONFIRMED 7/8 | All but C (loop) | T27 |
| 28 | CTA | CONFIRMED 2/8 | N "Book a call now", T pitch + song kicker; 6/8 end without an ask (P, S add self-reference/parody) | T30 |

**Metromedia templates the starter list missed:** T01 irony open, T02 hidden origin, T03 pop-culture twin + movie line, T06 name → face roll call, T12 bookend callback, T16's step-zoom move, T18 pop-culture button, T22 triad/burst list, T24 pun object (chess/object reframe), T28 crew/legacy payoff, T30 self-reference, T31 drop-and-slam, T32 source-audio quote.

---

## Reel skeletons

Primary template per segment, with nested instances in brackets. Every segment is contiguous from 0 s to the last frame.

**V DM5EqooNNOP (48.97 s)**
1. 0.00–2.47 T01 (silent cold open: drop 0–1.0 s + clip impact)
2. 2.47–6.83 T04 [T20 3.10–4.17 "$1 trillion"]
3. 6.83–10.73 T14 (Tesla didn't say / said)
4. 10.73–12.43 T11 (refrain slate)
5. 12.43–17.87 T14 [T10 14.00–15.77 Dunkin foil]
6. 17.87–19.53 T11 (refrain repeat)
7. 19.53–26.47 T23 (named framework: Law of Category)
8. 26.47–27.13 T11 ("And listen.")
9. 27.13–33.43 T29 [T18 27.13–28.37 Chandler]
10. 33.43–42.17 T14 ×2 [T31 34.10–34.90]
11. 42.17–47.47 T27
12. 47.47–48.97 T26

**N Da5jDu6twVc (71.32 s)**
1. 0.00–8.72 T01 (paradox/strobe variant: photo burst, reticle lock, folder spill)
2. 8.72–16.76 T09 [T15 8.72–10.28 "2017"; T07 11.68–12.60 tbh tile; T22 15.04–16.76 "No budget, no downloads"]
3. 16.76–19.40 T11 ("NOTHING" scramble → typed "one tiny thing")
4. 19.40–38.76 T23 [T22 19.40–20.72 burst; T19 20.72–22.12 IG profile; T16 + T21 22.12–26.16 3D road map; T31 26.35–27.95; T20 28.00–30.20 counter; T19 30.20–33.40 request list; T24 35.16–36.68 lights out]
5. 38.76–49.48 T17 [T11 38.76–40.16 page flip "bell rings"; T20 46.76–49.48 #1]
6. 49.48–54.88 T28 [T20 49.48–51.20 "48 days"; T12 51.20–53.20 staircase reprise; T19 53.20–54.88 headline]
7. 54.88–57.92 T29 [T06 54.88–55.80]
8. 57.92–64.20 T27 [T12 57.92–60.32 hook reprise; T06 61.76–64.20]
9. 64.20–69.60 T30 (CTA)
10. 69.60–71.32 T26

**T DannngAtLyY (81.16 s)**
1. 0.00–1.72 T01 (strobe variant) [T21 1.16–1.64 globe]
2. 1.72–4.28 T02
3. 4.28–9.12 T03 [T32 7.48–9.12 film line]
4. 9.12–18.68 T23 (the problem mechanism) [T15 9.24–10.16 "the 90s"]
5. 18.68–21.04 T08
6. 21.04–23.96 T07 [T19 22.08–22.68 wiki highlight]
7. 23.96–25.24 T11
8. 25.24–43.60 T13 [T21 29.72–30.80 Earth; T18 30.80–33.00 hype insert; T22 33.00–37.08; T19 33.88–34.68 signup; T24 39.76–40.72]
9. 43.60–50.28 T16 [T11 43.60–44.12 invert on "clue"]
10. 50.28–52.36 T18 + T31
11. 52.36–66.08 T28 [T15 52.36–53.76 "2010"; T19 54.80–58.96; T20 56.40–62.32; T24 58.96–60.00; T27 62.32–66.08; T12 64.80–66.08]
12. 66.08–72.04 T29 [T06 67.00–69.12]
13. 72.04–77.96 T30 (pitch; network diagram 72.70–74.80; 0.2 s silence; lyric kicker)
14. 77.96–81.16 T26 (serif wordmark)

**S Dasq8-6tbt9 (74.92 s)**
1. 0.00–5.12 T02 [T15 2.75–5.12 timeline + "2010"]
2. 5.12–12.56 T09
3. 12.56–13.00 T11 ("Then")
4. 13.00–15.64 T32 (film line)
5. 15.64–22.44 T10 (villain portrait) [T22 17.96–20.68 adjectives]
6. 22.44–36.66 T17 [T11 + T31 22.44–24.00; T14 22.44–25.48; T20 27.08–29.60; T18 + T31 32.78–36.68]
7. 36.66–55.02 T28 [T20 36.68–38.00; T06 39.52–45.36; T11 41.76–42.32, 49.04–50.36; T21 50.36–51.88; T20 53.96–54.96 "4:00 am"]
8. 55.02–59.72 T29
9. 59.72–61.40 T12 (timeline bookend, "15 years later")
10. 61.40–64.76 T19 (fan edits with view counts) [T21 63.80–64.76]
11. 64.76–71.60 T27
12. 71.60–74.92 T26 (+ T30 parody tagline)

**F Dc803cWhYln (103.63 s)**
1. 0.00–9.50 T04 (supercut variant) [T32 ×4 0.00–3.42; T12 5.83–7.95 grid recap]
2. 9.50–17.70 T14 [T24 10.42–17.71 notebook → folder → photo]
3. 17.70–24.60 T23 [T22 18.00–21.29 powers-of-ten burst; T06 22.67–24.70]
4. 24.60–51.90 T13 [T32 24.70–28.46; T24 33.79–36.00 "it's not"; T32 39.83–45.13; T06/T19 48.46–50.29 rolodex; T11 50.29–51.90]
5. 51.90–58.17 T23 (authority: Socrates)
6. 58.17–78.38 T23 (framework: Bezos) [T11 62.50–63.38; T14 63.38–66.00, 72.50–75.40; T22 66.00–72.50, 75.40–78.38]
7. 78.38–90.70 T17 [T11 78.38–79.17; T12 87.30–91.13 reverse reprise]
8. 90.70–96.67 T29
9. 96.67–99.75 T27
10. 99.75–103.63 T26 (over Apollo footage)

**P DclpjyxhKF6 (78.38 s)**
1. 0.00–3.20 T01 [T21 1.90–3.20]
2. 3.20–8.00 T03 [T32 5.90–8.00]
3. 8.00–9.90 T08
4. 9.90–13.00 T14 (double-edged)
5. 13.00–17.38 T19 (receipt chain, head-lid memes) [T20 "$10,000"]
6. 17.38–25.33 T16 [T11 17.38–18.92 step-zoom; T22 22.58–23.38]
7. 25.33–31.88 T13
8. 31.88–45.88 T17 [T24 31.88–36.79 chess; T07 38.33–40.08 logo box; T18 42.00–45.88 Godfather tile]
9. 45.88–51.92 T23 [T07 50.25–51.92 "That became Palantir"]
10. 51.92–56.25 T32 + T31
11. 56.25–69.33 T28 [T22 60.33–66.04; T06 66.04–69.33]
12. 69.33–76.60 T27 [T30 70.54–72.62 self-reference; T12 72.62–74.00]
13. 76.60–78.38 T26

**A DdHKc5GBqT- (94.96 s)**
1. 0.00–4.25 T01 [T21 3.00–4.25]
2. 4.25–9.95 T03 [T04 + T32 6.92–9.95 film question]
3. 9.95–11.72 T08
4. 11.72–18.48 T14 (double-edged) [T24 17.20–18.48 End key]
5. 18.48–19.80 T15 ("In 2002")
6. 19.80–23.28 T07 [T19 21.00–22.36; T24 22.36–23.28]
7. 23.28–25.36 T22 (bank burst)
8. 25.36–28.20 T16
9. 28.20–36.94 T13 [T09 variant 31.72–36.94]
10. 36.94–41.76 T15 ("then 2008 hit") [T32 38.68–41.76 anchor]
11. 41.76–51.80 T28 [T12 41.76–42.84; T20 42.84–45.72 crash chart, 48.16–51.80 strobe + build; T18 50.08–51.80]
12. 51.80–60.64 T10
13. 60.64–63.20 T18 + T31
14. 63.20–72.86 T17 [T11 63.20–63.92; T24 67.00–67.68; T18 71.16–72.86]
15. 72.86–79.40 T32 [T20 "35%."]
16. 79.40–80.32 T11
17. 80.32–83.88 T06
18. 83.88–92.20 T27 [T12 87.48–92.20]
19. 92.20–94.96 T26

**C Ddy9H_LIZgr (64.67 s)**
1. 0.00–3.96 T02 [T07 0.92–1.58 logo slam]
2. 3.96–5.50 T08
3. 5.50–11.96 T22 (triad of quirks) [T19 8.71–10.13 museum object]
4. 11.96–18.33 T23 [T11 11.96]
5. 18.33–27.50 T09 [T16 25.04–27.50]
6. 27.50–34.90 T07 [T12 28.50–31.50]
7. 34.90–43.13 T13 [T22 37.04–38.50; T11 38.50–40.08]
8. 43.13–43.96 T15 / T11 ("Eight years in")
9. 43.96–47.66 T19
10. 47.66–55.00 T23 [T12 48.00–49.54; T22 49.54–51.33; glyph slate 51.33–55.00]
11. 55.00–64.67 T28 [T11 55.00–56.00; T22 61.33–64.67]
12. 64.67 T26 (loop: "which is why" → hook)

**The common spine:** T01/T02 → T03/T04 → T08 → (T09 | T14 | T23) → T11 → T13/T16 → T17 (+T18, T31) → T28 → T29 → T27 → T26, with T19, T20, T22, T24 and T32 dropped in wherever a claim, number, list, idiom or real voice appears.

---

## Engine features the templates need that `types.ts` lacks

The four card types being added cover T15 (`timeline`), T21 (`map`), T23/T30 (`diagram`) and T14/T25 (`versus`). Still missing:

| need | templates | today |
|---|---|---|
| Mid-phrase colour switch / page flip (`colorAt`, `slate.flipAt`) | T11 (C3), T17 (N), T30 (CTA) | duplicate tokens on a second slate |
| Typewriter, text scramble, emoji/glyph swap, inline video chip | T09 (N gags), T11 (N), T20 (N "48 days" chip), T23 typed labels, T30 typed ask | plain words |
| Per-side grade, stacked 2x1 cards, moving divider, 1x3 triptych | T14, T22, T06 resolve | `split 1x2`; check whether `versus` covers per-side B&W and takeover |
| End-card colour, tagline and over-footage variants | T26 (S, F), T30 (parody) | white/black card only |
| Kinetic glyph slate | T23 (C) | slate + phrases |
| Keyword chip; non-white/black slates (Tesla planet) | T30 (T pitch), T11/T29 (V) | none / black slate |
| Logo slam 250 %, white-flash tile pop-ins, neon outline on a subject | T02 (C), T01 (A) | `logo` + glitch; `cutout-swap` glow |
| Head-lid meme, device frame for a screen insert, 9:16 fan-edit card with views, curved-screen carousel, datamosh/smear transitions | T19 (P, S), T08 (T), T22 (C), T13/T23 (F) | overlays / paper items / `space` / `glitch` |
