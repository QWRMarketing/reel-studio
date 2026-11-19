# Choosing the right stock footage / B-roll: evidence base for the skill (22 Oct 2026)

Why this exists: the vibe-01 hook plan was rejected ("will never work"). For a specific claim about India's IT
industry it used anonymous stock: a Mumbai skyline, a smiling office team, a holographic brain, a street crowd, a
container port, welding sparks, soldering hands and a waving flag. This file collects the evidence for a procedure that
makes that mistake impossible. **Our own measurements come first.** The web research (section 2) backs them up and
adds the legal limits.

Method: I re-cut the user's chosen reference (Metromedia "3 moves" poker reel, `study/reels/DaDhP4JNAq9.mp4`). I took
the 93 detected cuts from `study/critic/DaDhP4JNAq9.json`, laid the WhisperX words from
`study/transcripts/DaDhP4JNAq9.wx.json` under each shot, pulled the first and middle frame of every shot, and tagged
each of the 94 shots by hand with its source type. The 8-reel figures come from `study/REPORT.md`, the beat sheets
(`study/beats/*.md`, 500 rows), the teardown (`study/teardown/teardown.txt`) and the critic baseline
(`study/critic/BASELINE.md`). Nothing was downloaded; every video analysed was already on disk.

---

## 0. The rule in one paragraph

Each 1–3-word span of the voiceover is about **something**. When it names a person, company, product, place, event,
number or document, the picture shows **that thing**: a receipt. When it uses the film's governing metaphor ("table",
"fold", "all in"), the picture comes from **one recurring metaphor world**, which is the only place generic stock is
allowed. The house uses no third vocabulary of generic "business / tech / country" imagery. In the poker reel, all 17
named entities and all 3 numbers got their own receipt. 85 % of shots (82 % of screen time) show a named person, a
real event, a real artefact, a named film, or a built page (chapter titles, logo cards, canvases of real photos and
logos). The other 15 % is stock, and all of it sits
in the poker world on poker words. The generic stock count is **0**.

---

## 1. What our own data says (highest authority)

### 1.1 House numbers, 8 reels (REPORT.md §5.12, §6)
- Footage mix by screen time: receipts **~46 %** (archival people 24, film/TV 17, company/press 3, news 2), stock
  **~21 %** (live 10, CG/AI 10, paintings 1), built in code **~33 %**. Stock runs from 3 % (Social Network) to 49 %
  (First Principles, an idea with no protagonist). Stock is a minority layer everywhere except idea pieces.
- Word→visual logic over 447 tagged shots: LITERAL 43 %, METAPHOR 15 %, BRIDGE 15 %, RECEIPT 10 %, EMOTION 10 %,
  POP-CULTURE 6.5 %. RECEIPT covers only ~10 % of shots, but it carries **every** number and claim.
- Teardown of the top 10 by likes: each one is built from archive that belongs to its story, and none has filler
  stock (teardown p. 2, point 1).
- CLIP picture↔words match: house median **0.248** (p10 0.214). Our rejected GTA v1 scored **0.246**: our word→visual
  choices are as literal as Metromedia's, **so CLIP word-fit cannot tell specific footage from generic**. A Mumbai
  skyline scores fine on "India's biggest tech export". Specificity needs its own gate (§4).

### 1.2 The poker reel, shot by shot (69.6 s, 94 detected shots, 256 words)

Source-type tally (hand-tagged from the frames):

| Type | Shots | % shots | % time | Mean shot | Median luma / sat |
|---|---:|---:|---:|---:|---|
| Receipt: interview / talk / TV of a named person | 13 | 13.8 | 11.7 | 0.63 s | 80 / 14 |
| Receipt: news with chyron | 11 | 11.7 | 7.9 | 0.50 s | 84 / 15 |
| Receipt: company footage / keynote / ad | 10 | 10.6 | 8.5 | 0.59 s | 93 / 15 |
| Receipt: artefact (archival photo, app UI, site, exchange board) | 13 | 13.8 | 8.6 | 0.46 s | 210 / 4 |
| Receipt: article / search result with yellow highlight | 4 | 4.3 | 9.8 | **1.70 s** | 205 / 3 |
| Film / pop culture (Bond, Casino Royale, a blackjack film) | 16 | 17.0 | 11.7 | 0.51 s | 47 / 11 |
| Stock: poker-world macro and CG | 13 | 13.8 | 16.7 | 0.89 s | 62 / 20 |
| Stock: literal (hands holding a phone with the real Instagram UI) | 1 | 1.1 | 1.0 | 0.72 s | — |
| Built: felt chapter titles, grid-paper canvases, logo card, CTA table | 13 | 13.8 | 24.1 | 1.29 s | 104 / 11 |
| **Receipts total** | **51** | **54** | **47** | | |
| **Specific (everything except stock)** | **80** | **85** | **82** | | |

Representative shots (words → screen → source → why it works):

| # | Time | Words | On screen | Source type | Why it works |
|---|---|---|---|---|---|
| 1–3 | 0.0–0.9 | "The most important" | Young founder at a laptop in a dorm-style room; early founders in an office; Steve Jobs on stage with the first iPhone | Receipt: archival interview, keynote | An abstract claim ("the most important skill") gets faces the audience already trusts, not "startup" stock |
| 4–5 | 0.9–1.9 | "skill in building a startup" | Young Musk in a late-90s interview; young Musk at a beige PC | Receipt: archival | "Startup" is shown as the protagonist's real first startup |
| 9 | 3.6–4.0 | "place to" | A 60 Minutes package on Musk and SpaceX (producer credit visible) | Receipt: news | Connective words still ride on the protagonist's receipts, so the press doubles as proof |
| 11–12 | 4.4–5.0 | "is on a poker" | Casino Royale card table wide, then the Casino Royale title art with cards | Film | The picture enters the metaphor world 0.4 s before the word "poker" (picture leads) and names the pop-culture spine |
| 13 | 5.0–6.2 | "table. Elon Musk," | Macro of chips and cards, RGB-glitched "poker" | Stock: metaphor macro | Sets the world's texture; the glitch is the accent |
| 14 | 6.2–7.5 | "in his early PayPal days," | The well-known 2000 photo of Thiel and Musk beside a PayPal-branded computer | Receipt: archival photo | One frame pins down who, what and when, which no stock clip can do |
| 15–16 | 7.5–8.9 | "played poker almost every week" | Top-down hands spreading cards on green felt | Stock: literal of the spoken noun | The noun said is the noun shown; top-down graphics read in 0.5 s |
| 17 | 8.9–9.8 | "with Peter Thiel." | Thiel on C-SPAN LIVE, XL "Peter Thiel" | Receipt: news + chyron | Name reveal: a clear, head-on medium shot with a broadcast bug as proof |
| 20–22 | 12.1–13.8 | "Tesla and SpaceX are today" | Musk at a Tesla event with the TESLA logo; Starship on the pad with the SpaceX wordmark; the launch | Receipt: company footage + logo | Each company gets its own footage, with a logo added so the 0.4 s read is unambiguous |
| 23, 25 | 13.8–18.7 | "three moves… First is table selection." | "3 moves" / "1. Table Selection" in white serif italic on green felt with cards and chips | Built on the world's texture | The chapter structure lives inside the metaphor world |
| 24 | 15.8–17.3 | "perfectly to building companies." | Grid-paper canvas with polaroids of real founders and companies | Built canvas holding receipts | A generic plural ("companies") becomes named companies |
| 27 | 19.0–19.4 | ("In poker,") | Sean Connery as Bond at the card table, XL "poker" | Film still | The archetype of a poker player in one frame |
| 29 | 19.6–21.4 | "players scan the room for soft tables." | CG spotlight sweeping onto empty green tables in the dark | Stock CG, literal of the metaphor sentence | "Scan the room" acted out; the moving light guides the eye |
| 34–35 | 23.2–24.0 | "the odds are already" | Macro of $10,000 plaques on blackjack felt, cards dealt | Stock: world macro | "Odds" made concrete inside the world |
| 36 | 24.0–24.6 | "tilted their" | A casino character's reaction close-up, XL "tilted" | Film still | The emotion word sits on a face |
| 38 | 25.0–26.4 | "Stripe did exactly this" | Stripe wordmark on white | Built logo card | A named brand shown cleanly, readable instantly |
| 39–40 | 26.4–27.6 | "when the Collison brothers looked" | Teenage Patrick Collison in an Irish TV interview; John Collison on stage | Receipt: archival | The real founders at the age the story is about |
| 41 | 27.6–29.0 | "at payments infrastructure," | Grid paper with the incumbents' logos (Authorize.net, PayPal, Chase …) and serif "payments infrastructure" | Built canvas with real logos | An abstract noun made specific by naming who held the market |
| 42 | 29.0–30.8 | "saw nobody serious wanted to touch it," | An article about how complex card processing was, key sentence in yellow highlight | Receipt: document | The claim gets printed proof, held 1.8 s |
| 43 | 30.8–32.4 | "and sat down at an empty table" | Green felt with a Casino Royale card; "empty" | World | The metaphor phrase sends the picture back to the world |
| 44–45 | 32.4–34.4 | "turned into a hundred billion dollar pot." | Search results with "$100B valuation" and "100 Billion API requests" highlighted | Receipt: search result | The number's proof is a document; "pot" (world word) is carried by the caption |
| 47–51 | 35.5–39.2 | "walking away from a hand you've already put money into because the math stopped working." | Le Chiffre (Casino Royale, 2006): close-up, chips pushed, the table, a card flip, a smile, XL "stopped" | Film | Every poker verb is played by the film's character: one title, used as a spine |
| 52 | 39.2–39.9 | "Instagram had built" | Hands holding a phone with Instagram's camera UI | Stock hands + the real UI | The product named is the product on screen |
| 54–57 | 40.6–42.5 | "an app called Bourbon that nobody used," | Burbn's 2010 app screens in an original-iPhone frame on white | Receipt: artefact (UI) | The actual failed product: proof plus curiosity |
| 58 | 42.5–44.1 | "but Systrom folded the whole thing," | Kevin Systrom on stage | Receipt: talk | Name = face; the world verb "folded" stays in the caption |
| 59–62 | 44.1–45.4 | "kept only the photo feature," | Original Instagram icon, early feed, camera and explore screens | Receipt: artefacts | "Only the photo feature" shown literally |
| 63 | 45.4–48.5 | "and that fold became a billion company in 18 months," | Headline "Facebook Agrees to Buy Instagram … for $1 Billion", the figure highlighted | Receipt: document | The **longest hold in the reel (3.1 s)** sits on the biggest number |
| 65–67 | 50.1–51.0 | "During COVID, every" | News B-roll: airport check-in, empty baggage claim, chyron "PANDEMIC IMPACT ON 2020 TRAVEL" | Receipt: news | The chyron carries the date and the event |
| 68–70 | 51.0–52.5 | "travel company was panicking" | CNBC splits with chyrons naming the Expedia CEO and the Booking Holdings CEO; a TripAdvisor sign | Receipt: news | "Every travel company" becomes a **roll call of named companies**, not stock travellers |
| 72–73 | 53.3–54.6 | "Airbnb read the room," | Brian Chesky on a webcam, then with the lower-third "AIRBNB CO-FOUNDER & CEO" | Receipt: news | Company → its CEO → chyron proof |
| 74–75 | 54.6–55.3 | "went all in on" | Le Chiffre pushing chips all in | Film | A poker idiom inside the business story flips to the world for one beat |
| 76–79 | 55.3–57.4 | "long-term stays, and turned a dying company into" | Airbnb's own ad footage (guests arriving), then Chesky's company video | Receipt: company footage | The product shown through its own marketing |
| 80–81 | 57.4–58.2 | "a $100 billion" | Bloomberg split with the ticker about the IPO price; Nasdaq board "airbnb ABNB $146.00" | Receipt: news + exchange board | The number is proven twice in 0.8 s |
| 85, 87 | 59.4–62.8 | "Poker teaches you… when you can't see all the cards" | Macro whip over chips; top-down roulette and cards | Stock: world macro | The lesson line returns to the world |
| 86 | 60.8–61.1 | "call" | A blackjack-film still (looks like *21*, 2008), XL "right call" | Film still | Archetype plus a punch word |
| 88–89 | 62.8–64.8 | "pretty much a founder's entire job." | A founder putting on smart glasses at a launch; Musk on a late-night talk show | Receipt: company / TV | "Founder" = famous founders again, bookending the hook |
| 90–94 | 64.8–69.6 | "We sit down at the table with tech and media companies. If that's you, link's in bio." | CG top-down poker table with seats labelled "Tech companies" / "Media companies", the Metro M on the felt; green-felt CTA | Built in the world | The brand CTA is told in the metaphor world |

### 1.3 The pattern: two vocabularies, never a third
- **Story nouns → receipts.** All 17 named entities have their own picture (Musk, PayPal, Thiel, Tesla, SpaceX,
  Stripe, the Collisons, the payment incumbents, Instagram, Burbn, Systrom, the $1B deal, COVID, the travel companies,
  Airbnb/Chesky, long-term stays, the $100B IPO). So do all 3 numbers (2 with a yellow highlight; one news chyron plus
  an exchange board).
- **Metaphor words → one world.** 39 shots (41 % of shots, 46 % of time) are poker world: stock macro, Bond and
  Casino Royale films, felt titles and the CG table. Every one of them sits on a poker word: poker, table, game, odds,
  tilted, empty table, folding, hand, money in, math, all in, call, cards, sit down at the table.
- **Generic plurals → named members.** "Every travel company" was Expedia, Booking and TripAdvisor with chyrons.
  "Building companies" was polaroids of real founders. "A startup" was young Musk. "Founder" was famous founders.
- **Abstract claims → faces of authority.** The hook's abstract sentence ("The most important skill in building a
  startup is knowing when to quit", 0–3 s, 8 shots) is all real founders. There are 10 founder/keynote shots before
  the first poker image at 4.4 s.
- **Documents are the long holds.** Articles and search results average 1.70 s; everything else runs 0.46–0.63 s,
  apart from built titles at 1.29 s. The reader needs the time, and the number is the payoff.
- **Staying inside a world smooths the seams.** Cuts within the stock/film poker world have a median brightness jump
  of 11.5 (Y) and an eye-trace jump of 0.068. Cuts that switch worlds measure 32.5 and 0.088. Bright documents (Y ≈ 205)
  against dark film (Y ≈ 47) are where the seams are; felt titles (Y ≈ 104) sit between them.
- **Short shots are pictures, not actions.** 41 of the 52 sub-second shots (79 %) have no visible motion event
  (`study/ref2/events/DaDhP4JNAq9.json`), and 85 % of runtime is "hold". The meaning has to be readable in **any
  single frame** of the trim. A clip whose point needs 2 s of action (sparks starting, a pan arriving) fails at 0.5 s.

### 1.4 When the house uses pure stock, and what kind (hand tally of ~80 stock rows in the 8 beat sheets, ±5 pts)
1. **Named-place / named-brand stock (~25 %).** NYSE facade on "In 2002", the MBIA sign at 113 King Street (with a
   red marker circle), one named bank lobby per word for "every major bank", the HERBALIFE sign, the Golden Gate for
   "San Francisco", Amazon trailers and a fulfilment centre for "type 1 decisions", Apple Park, the Sophia robot. The
   VO names the place or brand, so the stock **is** the receipt of the place.
2. **The metaphor world and pun objects (~18 %).** Poker felt and chips; banknote macros in the Ackman reel (burning
   $100s on "pulled their money", the $1 face on "$1.4", a $100 folded into a pyramid on "pyramid scheme"); a Jenga
   tower of AAA blocks; a shattering pocket watch on "And then"; a chess rook for "side piece"; lights switching off
   for "doesn't let one in".
3. **Abstract CG for abstract nouns (~37 %, mostly the First Principles reel).** Iris vortex for "blame", MRI for
   "thinking", data tunnel for "information", ink and particles under reflective lines. These are 0.4–1 s shots, or
   one slow breather.
4. **Generic literal people and hands (~20 %), always on a plural or connective word.** Teens on phones for
   "everyone at once"; a trackpad tap for "every click"; typing hands where coding is literally the subject
   (*Social Network* reel: "coded"), or a 0.5 s bridge. They concentrate in the reel whose subject has almost no usable
   footage (Thylmann, the adult-web owner).
5. **Period archive stock.** 1970s Wall Street faces, a 1990s trading floor, a 1980s office: anonymous but
   era-specific.
6. **AI stills ~1 %** (Shannon 8 %): set dressing (an "Anthropic" HQ at dusk, a booklet on a desk), never shown as a
   news photo.

### 1.5 What never appears (0 hits across 447 + 94 shots, checked by grep and frames)
A lightbulb; binary or matrix rain; a stock handshake (the only handshake is inside a *Social Network* film scene); a
standalone waving flag (flags only appear incidentally inside receipts: the NYSE facade, a Palmer Luckey photo); a
generic skyline standing in for a country (SF appears only as the cut-out backdrop for "Silicon Valley"); a container
port; a holographic or "AI glow" brain (one MRI HUD sits on "thinking"); chess as "strategy" (only as the "side piece"
pun); a smiling staged office team; a generic aerial city timelapse for "the future".

### 1.6 The rejected vibe-01 hook, diagnosed (`engine/public/projects/vibe-01/build.mjs`, `q_V_all.jpg`)

| Words | Pick | Fails on | What the house would show |
|---|---|---|---|
| "India's" | V1 Mumbai skyline aerial | Specificity 0 (fits any India video), freshness 0; wrong city for an IT-services claim | An origin receipt of Indian IT: Infosys/TCS founders in archival footage, or a named campus (Infosys Mysore) from official footage |
| "biggest tech" | A14 night city, reused from the GTA film | Specificity 0; carried over from another film | A headline or search result with the export figure highlighted (document receipt, ≥ 1.5 s) |
| "export" | V2 two men smiling at a laptop | Posed, anonymous: the smiling-office cliché | Archival news of Indian programmers (Y2K/2000s boom reports), or company footage |
| "And AI" | V4 holographic brain | Top cliché, specificity 0 | The real thing: Devin / Claude Code / Codex demo UI (already PROPOSED in `RECEIPTS.md`), or our own screen recording |
| "So what does India" | V5 Mumbai street traffic | Off-claim, exoticising, specificity 0 | Indian business-news coverage of "AI vs Indian IT" with chyrons (Mint, WION, ET already PROPOSED), or a slate |
| "sell next?" | V6 container port | **Wrong meaning**: goods exports, while IT exports are services | The same news chyrons, or a built question slate |
| "one thing" | V7 camera-lens macro | Right *kind* (it is the planned camera world), but frames go black: first-frame and blank fail | Keep the camera world; trim to non-blank frames and put the chapter title on it |
| "AI can't vibe-code." | V8 robot welding sparks | Mostly black frames, generic, unreadable in 0.5 s | Karpathy's "vibe coding" post as a card (artefact), then the camera-world title |
| "And India" | V9 anonymous soldering hands | Specificity 0 | Named Indian hardware: Skyroot, Mindgrove or Addverb company footage, or QWR's own assembly footage |
| "could own it." | V10 waving flag | Cliché, says nothing | QWR's own lab/product, or an ISRO/Skyroot launch (ISRO and PIB allow reuse with credit) |

Nine of the ten picks would fail the rubric in §4 on specificity alone. The camera lens was the right idea with the
wrong trim.

---

## 2. What the craft says (web research, paraphrased; sources in §8)

**Specificity and "show the receipt"**
- Broadcast news has long taught that words and pictures must tell the same story ("see dog, say dog"); viewers
  believe what they see over what they hear [S13, S14]. The modern refinement is to let the words add what the
  picture can't show, so the picture must already be the specific thing [S13].
- When you name someone, give a clear head-on medium shot so viewers see who you mean (Boyd Huppert's "handshake
  shot") [S13]. Metromedia's name reveals are exactly that, plus a chyron.
- Practical B-roll checks: does the shot match the **exact** point being made, can it be read quickly, does it add
  information, and is there clean footage either side of the action [S16]. Each cutaway should prove, explain or add
  context; one visual logic per video; specific footage reads as a choice, generic as gap-fill [S16].
- Stock-search guidance says the same thing from the vendor side: proper nouns ("Berlin", not "city") avoid the
  results everyone else gets, and a 3-concept query cuts a million hits to a few hundred [S17].
- Vox and Johnny Harris frame the explainer as balancing **visual evidence** with explanation, combining documents,
  maps, data viz and interviews [S26]. ColdFusion describes his method as distilling what the sources actually say
  [S27]. Written method from MagnatesMedia, SunnyV2, Wendover and ColdFusion is thin: none publishes a sourcing
  guide, so the channel-level rules here come from our own frame analysis of Metromedia rather than from their
  statements.

**Visual metaphor: fresh vs cliché**
- Ad research finds an inverted-U: moderately complex visual metaphors are liked more than simple or very complex ones,
  even though the simple ones are understood better [S18]. Fused (synthesised) metaphors beat simple juxtapositions,
  but fusing very unrelated objects backfires [S18]. In practice, a metaphor works when it is drawn from the script's
  own words and twisted once (rook = "side piece", folding cards = "folds it all"). The lightbulb = "idea" kind of
  metaphor is the simple end of the curve: instantly understood, zero interest.
- Industry cliché lists agree on handshakes, lightbulbs, puzzle pieces, relay batons, chessboards, overly cheerful
  teams (thumbs up, jumping) and people in headsets gesturing; they call literal "idea = bulb" stock cheesy and
  distracting [S15]. Telltale signs of cliché stock: bright artificial light, posing, eyes to camera [S15].
- Getty's VisualGPS research reports audiences rewarding "realness". In its 2024 survey ~90 % want to know whether an
  image is AI-made and ~76 % say they can no longer tell [S19] (vendor research; treat as directional).

**Perception: what can be read in 0.4–1 s**
- People detect a named target picture in a stream shown at **13 ms per picture**, above chance [S9], so gist is
  instant. Memory of a briefly seen scene stays poor unless the viewer has about **500 ms** to consolidate it [S9].
  Implication: a 0.4–0.6 s shot must carry **one** gist recognisable on sight, and naming the thing (VO or caption)
  at the cut helps detection (named-first beat named-after in the study).
- Cuts that follow continuity rules go unnoticed more often; about a quarter of same-scene cuts were missed, rising
  to a third when the cut coincided with a sudden onset of motion [S10]. Removing motion **after** the cut made
  cuts easier to notice; removing motion before it made no difference [S10]. So the incoming clip should be moving on
  its first frames, and sound helps hide the cut [S10].

**Continuity across cuts**
- Murch's rule of six ranks emotion (~51 %) and story (~23 %) above rhythm, eye-trace, 2D plane and 3D space; get
  emotion and story right and viewers forgive the rest [S11]. Eye-trace means keeping the subject or action in roughly
  the same area of the frame across a cut, and putting the next subject where the last one was looking or moving
  [S12, S29]. Graphic matches (shape, colour, movement) are stronger than routine cuts, so use them sparingly [S28].
- Our measured house ranges (critic baseline): brightness jump at a cut, median 31 (p90 126); eye-trace jump median
  0.086 (p90 0.178); direction flips 1–4 % of cuts; in-shot motion median 0.15 px/frame at 160 px wide.

**Sourcing, ethics and law**
- Archive producers start from a written wish list, contact archives early, and code every source and file
  consistently [S25].
- Archive footage on TV is often illustrative rather than evidentiary. It must still never mislead deliberately [S8].
  The best-known violation is using violence filmed at one time and place to stand for another (*Mighty Times*,
  which prompted calls for a documentary code of ethics) [S7]. Rule: never let footage of a different event, place or
  person stand in **as if** it were the one named.
- Archival Producers Alliance (2024) on generative AI: prefer primary sources; tell the audience when imagery is
  AI-made (lower thirds, watermark, narration); watermark AI material internally while editing; keep a cue sheet
  (prompt, tool, date, timecode); never present synthetic material as authentic archive; AI is most defensible for
  people or places that have no visual record [S1].
- Fair use (US): weighed on purpose, nature, amount and market effect. Commentary and criticism are typical fair
  uses; credit and disclaimers don't create fair use; no number of seconds is safe; Content ID can't decide fair use
  and claims even short clips [S2, S3, S4]. Documentary practice treats material as fair when it is the object of
  commentary, or quoted to make a point, with attribution and no more than needed [S2]. A clip used merely as
  decoration (a drone video of a campus, a film shot as mood) is the weakest case.
- Stock licences: Artlist forbids automated downloading. On sensitive or unflattering subjects you must not show the
  model negatively and must state that the model has no connection (e.g. "stock footage, posed by model"). Its AI
  terms forbid outputs that pass as authentic or depict real people, brands or places without rights, and require
  AI output to be disclosed [S5]. A model whose stock photo was used in an "I am HIV positive" ad sued Getty, and the
  case went to trial [S6]. **Never caption or narrate a stock actor as a real, named person.**
- "Editorial use only" clips (recognisable people, logos, property without releases) can illustrate news and
  documentary but **not** promote a brand. A sponsored reel or a brand CTA is promotion, so editorial-only clips are
  out [S20].
- Free and public sources: NASA media are generally free for informational use, but its logos and insignia are not,
  nothing may imply NASA endorsement, and identifiable people keep publicity rights [S22]. Wikimedia Commons licences
  cover copyright only; trademark and personality rights still apply, and the creator must be credited [S21]. The
  Prelinger collection on the Internet Archive is broadly reusable, though its rights are mixed (about 60 % public
  domain in 2002) [S23]. India's PIB and ISRO allow free reproduction with prominent credit, provided it is accurate
  and not derogatory or misleading; third-party material is excluded [S24].

---

## 3. The procedure (what the skill makes Claude do)

### 3.1 Before any search: two sheets
1. **Entity sheet** (`ENTITIES.md`, from `script.txt`). Every named person, company, product, place, event, date,
   number and document in the VO, each with the receipt it needs and where to look. Gate: **100 % of named entities
   and numbers have a receipt or a built card** before stock is considered. The poker reel scores 17/17 and 3/3.
2. **World sheet.** Does the script carry a governing analogy (poker, the camera, a heist, a sport)? If so, pick
   **one** world, plus at most one film or pop title set in it (Casino Royale for poker). List the script's words from
   that world: only those words get world shots. The world also carries chapter titles and the close. No analogy
   means no world; the stock budget then drops to named-place and burst stock only.

### 3.2 Per-span decision tree (spans of 1–3 words, from `words.json`)
```
What must the viewer believe or feel at THIS word?
├─ A NAMED THING (person / company / product / place / event / document)
│    → RECEIPT of that exact thing, in this order:
│      1 the thing in motion (interview, keynote, news with chyron, company footage, launch)
│      2 its artefact (archival photo, first-version UI via Wayback, filing, headline, logo, exchange board)
│      3 a built page holding 1–2 (paper canvas, cut-out, logo card, polaroid wall)
│      4 named-place stock of it (its HQ, its sign, its city landmark), only if 1–3 don't exist
│      ✗ never a generic stand-in ("an office", "a skyline")
├─ A NUMBER / MONEY / DATE / RANK
│    → the document that states it (headline, search result, report, chyron, ticker, board) with a highlight,
│      held ≥ max(1.5 s, 0.75 × (0.5 + 0.3 × words read)); or a built number build; scale words → a montage
│      burst of NAMED members (one bank, logo or face per word)
├─ A CLAIM (cause, verdict, "nobody wanted to touch it")
│    → the evidence: article/search highlight, the real person saying it (source insert), a chart, news;
│      if no image exists → a built card quoting the source
├─ A GROUP / PLURAL ("every travel company", "everyone in tech")
│    → a roll call of named members (faces, logos, chyrons), 0.3–0.9 s each, or a mosaic
├─ THE WORLD'S VOCABULARY (the metaphor words listed on the world sheet)
│    → the world: macro or top-down stock, the world's film, or built titles on its texture
├─ AN ABSTRACT IDEA (not in the world: "information", "blame", "thinking")
│    → an idiom? a pun object that makes it literal (rook = side piece, shattering watch = "and then")
│    → otherwise abstract CG ≤ 1 s, or a slow breather under a reflective line; never a cliché from §5
├─ AN EMOTION / TONE ("panicking", "tilted", "they didn't like")
│    → the real subject's face (archival), a reaction still from the chosen film, or a B&W halftone push
└─ A CONNECTIVE / BRIDGE ("and", "which basically means")
     → hold the current subject or world, or a neutral shot of the protagonist; never open a new topic
```
Edge rule: when a span is both a story noun and a world word ("that **fold** became a billion company"), the
**number or name wins the picture** and the world word stays in the caption (shot 63).

### 3.3 Query-writing recipes
| Route | Recipe | Examples |
|---|---|---|
| Receipt (`receipts.mjs find`, YouTube) | `<entity> <event/verb> <year> <source word>`; source words: interview, keynote, launch, news report, press conference, CNBC, Bloomberg, Doordarshan, NDTV Profit, ET Now, "official" | "Patrick Collison 2005 interview", "Airbnb IPO Nasdaq 2020 Bloomberg", "Infosys Nasdaq listing 1999 news" |
| Artefact (shot-scraper, Wayback, Commons, press kits) | `<entity> <artefact>`: "first homepage 2010", "app screenshot", "press release", "annual report", "S-1", headline + the figure | "Burbn app screenshot 2010", "Nasscom IT exports headline" |
| Named-place stock (Artlist, Pexels) | `<proper noun place/brand> + <shot grammar> + <action>` | "Bengaluru Electronic City aerial dusk", "NYSE facade flag" |
| World stock | `<world object> + <verb that mirrors the claim> + <shot grammar: macro / top-down / slow motion / close-up>` | "poker chips pushed all in slow motion", "camera shutter closing macro", "lens focus pull macro" |
| Burst stock | `<category> + <named member>` ×N, one per word | "JPMorgan lobby", "Citibank branch", "Goldman Sachs sign" |
| Negative filter (skip a result whose title has these) | business, corporate, concept, success, teamwork, futuristic, digital transformation, hologram, abstract technology, smiling, diverse team | — |
Write **3 phrasings** per need for `stock-rank.py` (score = max). Write them before looking at results so the
search can't drag the need toward what's easy to find.

**Worked example 1 (India): "India's biggest tech export is writing code."** (7 words ≈ 2.3 s, 3 shots)
- About: a factual claim with an implicit number, about a named industry (Indian IT services: TCS, Infosys, Wipro,
  HCL) with a known origin story.
- "India's" (0.5 s), NAMED THING → receipt of Indian IT's origin, e.g. Narayana Murthy / Infosys founders in archival
  footage, or Infosys's 1999 Nasdaq listing coverage (verify the date). Queries: "Narayana Murthy interview 1990s",
  "Infosys Nasdaq listing 1999 news", "Infosys founders 1981 photo". A campus aerial counts only if it is the named
  campus from **official** footage (a vlogger's drone video is decoration, so weak fair use).
- "biggest tech export" (1.0 s), NUMBER/CLAIM → a headline or search result giving the IT-services export figure (fact-
  check the year and source, e.g. Nasscom/RBI), figure highlighted: shot-scraper of an ET/Mint/Business Standard page,
  or a built search card in poker style. Query: "India IT services exports billion Nasscom headline".
- "is writing code." (0.8 s), LITERAL of a named activity → era news of Indian programmers at work (BBC/CNN
  "Bangalore software boom" reports, Doordarshan archive), or TCS/Infosys official footage. Queries: "Bangalore
  software boom 1999 news report", "Infosys campus engineers official video". Fallback: a 0.4 s screen recording of
  real code made by us (legal 2).
- Rejected on sight: skyline, flag, street crowd, container port, smiling team.

**Worked example 2 (number + comparison): "Last year, it installed 354,000 new factory robots. India installed about
10,500."** (IFR figures per SEGMENTS.md)
- "354,000 new factory robots": the IFR World Robotics release or headline, figure highlighted (≥ 1.5 s), then a
  0.8–1.5 s burst of **named Chinese factories'** robot lines from company channels or Chinese state-media news
  (chyrons kept). Queries: "IFR World Robotics 2026 China installations", "China EV factory robots assembly line
  official", Artlist "China factory robot arms assembly line" (a named country counts as category-specific, spec 1).
- "India installed about 10,500": a built split counter (354,000 | 10,500). One type system, counter in the pack's
  font. Footage only if a named Indian plant exists.
- Rejected: welding sparks in the dark (V8): anonymous, black first frames, unreadable at 0.5 s.

**Worked example 3 (abstract idea in the film's world): "Code is getting cheap. Atoms are still hard."**
- World sheet for vibe-code: **the camera** ("photo / camera / sensor" are in the script).
- "Code is getting cheap": CLAIM → our own screen recording of a vibe-coding tool building an app in seconds,
  timer visible (built/own, legal 2), or a search result such as "build an app in minutes" with a highlight.
- "Atoms": abstract noun that links to the world → macro of an image-sensor die or wafer. Queries: "image sensor
  wafer macro", "CMOS sensor die close up", "camera sensor cleaning macro".
- "are still hard": CLAIM → a named fab or sensor maker's own footage (a company channel's cleanroom), a 1-s receipt.
  Query: "<company> image sensor manufacturing official".
- Rejected: holographic brain, binary rain, generic "technology" particles.

Mini example (name line): "Skyroot put a private rocket into orbit." → the Skyroot launch from Skyroot/ISRO channels
(ISRO allows reuse with credit) plus a news chyron. A generic rocket launch is wrong, because the line names this one.

### 3.4 Candidates and tools
1. Gather 3–8 candidates per span. Receipts: `node tools/receipts.mjs <slug> find "<query>"` (PROPOSED in
   `RECEIPTS.md`, the user approves each clip). Stock: `stock_add_need` with the query and the script line →
   `stock_needs` (search link) → Claude previews and calls `stock_pick` → the user downloads → `stock_ingest`.
2. Rank by picture, not title: `…/python.exe -I tools/stock-rank.py <candidates.json | folder> "<span words>" "<alt 1>" "<alt 2>"`.
   Accept CLIP ≥ 0.24 (house median 0.248); 0.20–0.24 needs a reason; < 0.20 is off-topic.
3. **Proposed cliché probe** (not yet in `stock-rank.py`): also score each candidate against a bank of cliché
   prompts (generic city skyline, glowing holographic brain, waving national flag, people smiling in an office,
   handshake, binary code rain, container port cranes, welding sparks, hands typing on a keyboard, lightbulb, chess
   pieces, globe with network lines). Flag it when its best cliché score ≥ its span score or ≥ 0.27. CLIP can't see
   specificity, but it can see a cliché.
4. **Frame test** (manual, on the `stock_scan` strip): pause on any frame inside the trim. Can a stranger say
   who / what / where in one look? Can you write a factual caption? If not, reject.

### 3.5 Picking the trim window (0.4–1.2 s shots)
- Start from `stock_scan` `suggested_trim` (the busiest non-blank moment − 0.3 s). Then check:
  (a) the subject is fully in frame from **frame 1**, with no fade-in, black or empty pan start (`blank_at` must not
  fall inside the window; brightness 18–235, detail > 8);
  (b) the gist is in every frame, because 79 % of the reference's sub-second shots have no motion event;
  (c) motion, if any, is already under way at frame 1 (cut on motion: post-cut motion hides the cut [S10]), and it
  drifts rather than swings (≈ 0.15 px/f median at 160 px; zoom ≤ ×1.15);
  (d) for an action shot, the peak (the chip push, the card flip, the launch flame) lands in the first 0.3 s;
  (e) no burned-in captions or watermarks in a 10-frame strip.
- Receipts: trim to the second that proves the point (the chyron fully on screen, the face facing camera). Quotes run
  1.5–5 s; film shots ≤ 2 s except a quoted line.

### 3.6 Continuity pass (run `tools/critic/analyze.py` on the draft)
- Per cut: brightness jump ≤ 31 median, and anything over the p90 (126) is a planned accent with a `dip` or flash;
  eye-trace jump ≤ 0.10 (flag > 0.18); direction flips ≤ 4 % of cuts; speed-jump |ln| ≤ 1.9.
- Order shots so the next subject sits where the eye already is. Keep the caption centred and steady during fast
  runs so it anchors the eye (as the poker reel does).
- Stay in one world for runs of 2–6 shots. Switches between bright documents and dark footage get a mid-tone shot
  (felt title, Y ≈ 100), a dip or a flash.
- Grade unifies everything (matte, saturation ≈ 0.6). The world may carry the colour accent (felt saturation 20 vs
  receipts 3–15).

### 3.7 When to build instead of shooting stock
Build when the span is a number, a comparison, a mechanism, a list of named players (logos on grid paper), a chapter
title, or the CTA. Also build when the receipt exists but is unreadable at 0.5 s, editorial-only in a sponsored reel,
or legally unclear. Budget 14–33 % of shots (poker: 14 % of shots, 24 % of time). The pages use the video's one type
system.

### 3.8 Sourcing hierarchy and legal gates
1. **Own material**: screen recordings of real products (ours), the user's own product/lab footage. Cleanest
   (legal 2).
2. **The subject's own channels**: company YouTube, newsroom, press kit, launch streams, IPO day. Specific, but still
   a fair-use receipt unless the press kit grants use.
3. **News broadcasters** (keep the chyrons): fair-use receipts, short, used for commentary, logged and approved.
4. **Government and public domain**: NASA (no logos, no implied endorsement), PIB/ISRO (credit, never misleading),
   Commons (licence + author; personality/trademark rights still apply), Prelinger (check), public-domain paintings.
5. **Licensed stock**: Artlist (manual download, sensitive-use clause), Pexels/Pixabay/Coverr. Only for §1.4 kinds
   1–5.
6. **AI generation**: metaphor or set dressing only, disclosed, never a real person, brand, place or event, never
   styled as archive [S1, S5].
Hard stops: a stock actor captioned or narrated as a real person; footage of another event, place or person standing
in for the named one; an editorial-only clip in a sponsored/CTA reel; a watermark or burned-in text; a clip not
logged in `RECEIPTS.md` / `ARTLIST_CREDITS.md` / `CREDITS.md`.

---

## 4. Scoring rubric (each 0–2, max 16)

| Criterion | 0 | 1 | 2 | How to measure |
|---|---|---|---|---|
| **Specificity** | Passes the swap test: it would fit another video on the topic | Right category, place or era, but not the entity (Bengaluru office, 1990s trading floor, China factory) | The exact person/thing/event/artefact the words name; or, for a generic noun the VO says ("poker table"), that noun in the film's world | Caption test: write a factual caption with who / what / where / when; 2 = the named entity, 1 = only where/when, 0 = nothing true to say |
| **Word-fit** | Matches the topic, not the words | Matches the line's idea | Matches the exact word on screen at that moment | `stock-rank.py` / critic `--clip` on the span text: ≥ 0.24 → 2, 0.20–0.24 → 1, < 0.20 → 0 |
| **Readable in 0.5 s** | Several subjects, small or low-contrast subject, text too small | One subject, but busy or needs motion to read | One gist, big subject, legible at phone size in any single frame | Frame test on the `stock_scan` strip; text: hold ≥ 0.75 × (0.5 + 0.3 × words read) |
| **First-frame strength** | Black, fade or empty first frames, or the subject arrives late | Subject present but settling | Subject full and (if moving) already moving on frame 1 | `stock_scan` `blank_at`, brightness 18–235, detail > 8 at the trim start; QA blackdetect |
| **Continuity with neighbours** | Brightness jump > 126 or eye jump > 0.18 without a planned transition; direction flip | Inside p90 but above the median | Brightness jump ≤ 31, eye jump ≤ 0.10, same direction / scale logic | `tools/critic/analyze.py` per cut |
| **Authenticity / texture** | Posed commercial gloss (smiles, eyes to camera, seamless studio) | Clean but neutral | Real, unposed, archival or era-correct; low-res archive left low-res (upscale ≤ 2.5×) | Manual; saturation far above the house (≥ 2× median 7) is a flag |
| **Legal clarity** | Unknown source, watermark, burned-in text, editorial-only in a promo, stock actor as a real person, AI presented as real | Fair-use receipt: approved, short, commentary, logged | Licensed, own, public domain, or CC/government with credit recorded | Ledgers complete; 10-frame burned-text strip |
| **Freshness** | A §5 cliché used as mood | A familiar image used because the VO literally names it (Earth for "on earth") | Specific, or a world / pun shot with a twist | Banned list + proposed CLIP cliché probe |

**Pass thresholds**
- Per shot: **≥ 12/16**, with **no 0** on specificity, legal clarity or first-frame strength.
- Hook shots (0–7 s), name reveals, numbers and claims: **specificity = 2** and freshness ≥ 1. Hook shots need
  ≥ 14/16.
- World shots: specificity 2 counts only on a world-sheet word. On any other word they score 0.
- Film-level gates (from the poker reel and the 8-reel mix):
  - 100 % of named entities and numbers have a receipt or a built card.
  - ≥ 80 % of shots score specificity ≥ 1 and ≥ 60 % score 2 (poker 85 % specific).
  - Specificity-0 shots ≤ 5 %, never in the first 7 s, never > 0.8 s, never on a name, number or claim.
  - Stock ≤ 25 % of shots and ≤ 30 % of time (poker 15 % / 18 %; house 21 % of time), unless the film is an idea
    piece with no protagonist (up to ~49 %).
  - ≥ 70 % of stock shots are world, named-place or burst-member stock.
  - At most 2 familiar-but-literal images per film (freshness 1), and 0 clichés used as mood.

---

## 5. Banned / cliché list, and what to show instead
An image on this list is allowed only when the VO literally names it **and** it is ≤ 0.8 s, or when it is a pun on
an idiom in the script. Never as mood, never in the hook.

| Cliché | Usually put on | Show instead |
|---|---|---|
| City skyline / aerial for a country or "tech hub" | "India", "the industry" | The named place where the story happens (the campus, the HQ, the fab) from official footage, or the people |
| Smiling diverse office team at laptops | "companies", "talent", "export" | The named company's own footage, era news of its workers, the founder |
| Holographic / glowing brain, "AI glow", neural particles | "AI" | The actual AI product UI (ChatGPT, Claude Code, Devin), the lab's people, a named data centre, a built UI recreation |
| Binary / matrix code rain, hooded hacker | "code", "hack", "digital" | A screen recording of the real code or tool, the incident's news coverage, the named developer |
| Generic typing hands | "writing code", "work" | Our screen recording of the product; at most a 0.4 s burst member when coding is literally the subject |
| Handshake | "deal", "partnership" | The deal headline with a highlight; both CEOs split-screen; the real signing photo |
| Lightbulb | "idea" | The person who had it; the first artefact (first sketch, first UI like Burbn) |
| Chess pieces | "strategy" | The actual move as a receipt; chess only as a pun ("side piece" → rook) |
| Spinning globe / world map with network lines | "global", "worldwide" | A built map with the exact named points (India POV borders), or news from those places |
| Waving flag | "the nation", pride, "India could own it" | A national receipt: an ISRO/PIB event photo, a launch, a headline, the protagonist; flags only incidentally inside receipts |
| Street market / crowd / traffic | "India", "people", "the market" | The specific people the line is about (users, a named workforce via company footage); avoid exotic filler |
| Container port / cargo ship | "export" (of services) | The export figure as a document, client logos, the delivery centre; the port only for physical goods |
| Robot arm welding sparks | "manufacturing", "hardware", "AI can't" | A named factory or robot (a company launch, a named plant), the IFR numbers as a receipt |
| Anonymous soldering hands | "engineers", "hardware startups" | A named startup's lab footage (Mindgrove, Skyroot, Addverb) or QWR's own assembly |
| Upward arrow chart / money rain / piggy bank | "growth", "money" | The real chart built from the real number; the exchange board; currency macros only in a money burst or pun, in the right currency (₹) |
| Generic rocket launch | "ambition", "moonshot" | Only the named rocket, when the line names it |
| Silhouette at a window / sunset | "thinking", "decision" | The subject's own face (archival), or a reaction still from the film spine |
| Puzzle pieces, relay baton, sticky notes on glass, high-fives, people in headsets | "teamwork", "process" | The real artefact of the process, or a built diagram |
| Night-city drone timelapse | "the future" | The claim's evidence; or a breather on the world's texture |
| Clock / hourglass | "time", "years later" | A time-jump slate (built), the date receipt; pun objects only (shattering watch on "And then") |
| Person in a VR headset waving their arms | "XR", "the metaverse" | QWR's own deployments (classrooms, hospitals, defence) or named public demos |

---

## 6. What wins, per beat type

| Beat | What wins (evidence) | Avoid |
|---|---|---|
| **Hook (0–7 s)** | Famous faces and authority receipts on an abstract claim (poker: 10 founder/keynote shots in 4.4 s); the famous image itself (the PayPal Mafia photo); irony open; same-phrase supercut; the approved gta-hook (≈ 7 strong, specific shots in 7 s: the real ChatGPT UI, not a generic chat box) | Any stock outside the world; skylines and flags; more than ~18 cuts in 5 s (user: "not readable") |
| **Name reveal** | Head-on medium shot of the person, with a chyron when available (Thiel on C-SPAN + XL name); paper canvas / sticker cut-out; specificity 2 mandatory | Back-of-head, crowd shots, a lookalike stock actor |
| **Number** | The document that states it with a highlight, held longest (poker documents average 1.7 s; the $1B headline holds 3.1 s); news chyron, ticker, exchange board; number-build captions | Stock money as the proof; a card shorter than the reading formula |
| **Turn ("But…")** | Slate or step-zoom on the subject with an impact; or the world's chapter title (felt "2. Folding") | A new topic image |
| **Mechanism** | Built canvas naming the players (incumbent logos on grid paper), UI recreation, the company's own explainer footage, a 3D object or pun; abstract CG only for an abstract noun | Generic process stock (gears, conveyor belts) |
| **Group / list** | Roll call or burst of named members, one per word (named bank lobbies; the Expedia/Booking chyrons) | Anonymous crowds |
| **Quote** | The real person, their own audio, 1.5–5 s, music drop, stacked XL captions | Stock over someone else's words |
| **Emotion word** | The subject's face, or a reaction still from the one chosen film (Le Chiffre, the "tilted" face) | Stock models emoting |
| **Close / CTA** | Back in the metaphor world (green-felt CTA, CG table with labelled seats); pull-back reveal; mirrored line; end card | A flag or skyline "payoff" |

---

## 7. Gaps in our tools (for the skill build)
- `stock-rank.py` scores word-fit only, and word-fit is blind to genericness (GTA 0.246 vs house 0.248). Add the
  cliché probe (§3.4.3) and print both scores on the contact sheet.
- No entity-sheet lint: `plan-kit lint` should fail a storyboard when a named entity or number in `words.json` has no
  shot tagged `receipt` or `built` over it, or when a shot has no `caption_fact` (the caption test).
- `stock_scan` checks blank frames and busy-ness but not "subject present at frame 1". A saliency-area check on the
  first frame would cover it (analyze.py already computes a saliency centroid).
- No machine check for editorial-only or sponsored conflicts: the ledgers should carry `licence: editorial|commercial|fair-use|pd|own|ai`
  and the QA should refuse editorial or AI-unlabelled clips in a CTA reel.

---

## 8. Sources

**Ours (highest authority)**
- `.claude\skills\docu-reel\STYLE.md`, `references\word-to-visual.md`, `references\sourcing.md`,
  `references\craft-rules.md`, `references\patterns.md`
- `.\study\REPORT.md` (§5.12 word→visual, §6 footage mix), `study\beats\*.md` (8 beat sheets),
  `study\teardown\teardown.txt`, `study\critic\BASELINE.md`, `study\critic\DaDhP4JNAq9.json`,
  `study\ref2\STYLE.md`, `study\ref2\sheet_01.jpg`, `sheet_02.jpg`, `study\ref2\events\DaDhP4JNAq9.json`,
  `study\transcripts\DaDhP4JNAq9.wx.json`, `study\reels\DaDhP4JNAq9.mp4` (frames only)
- `.\engine\public\projects\vibe-01\` (`build.mjs`, `q_V_all.jpg`, `RECEIPTS.md`,
  `ARTLIST_CREDITS.md`), `vibe-code\SEGMENTS.md`, `gta-hook\LOCKED.md`
- Tools read: `engine\tools\stock-rank.py`, `tools\critic\analyze.py`, `tools\critic\events.py`,
  `tools\artlist-mcp\server.mjs`, `tools\artlist-lib.mjs`

**Web**
- [S1] Archival Producers Alliance, *Best Practices for Use of Generative AI in Documentaries* (2024): https://www.mishcon.com/download/apa-genai-best-practices · PBS Standards coverage: https://www.pbs.org/standards/blogs/standards-articles/archival-producers-alliance-develops-guidelines-for-ai-use-in-documentaries/ · summary: https://www.desktop-documentaries.com/best-practices-for-use-of-gen-ai-in-documentaries.html · MIT Open DocLab: https://opendoclab.mit.edu/presents/archival-producers-alliance-apa-best-practices-use-generative-ai-documentaries/
- [S2] *Documentary Filmmakers' Statement of Best Practices in Fair Use* (2005): https://search.issuelab.org/resource/documentary-filmmakers-statement-of-best-practices-in-fair-use
- [S3] YouTube Help, fair use FAQ: https://support.google.com/youtube/answer/6396261
- [S4] EFF, Content ID is not a substitute for fair use (2020): https://www.eff.org/deeplinks/2020/01/tool-removes-copyrighted-works-not-substitute-fair-use
- [S5] Artlist Pro License (sensitive-use clause, AI terms, no automated download): https://artlist.io/license (local copy read)
- [S6] Model sues Getty over a stock photo used in an HIV ad (PetaPixel, 2013, 2014): https://petapixel.com/2013/09/22/model-sues-getty-seeing-hiv-positive-advertisement/ · https://petapixel.com/2014/03/13/judge-rules-models-lawsuit-against-getty-is-going-to-trial
- [S7] Bill Nichols, "What to Do About Documentary Distortion? Toward a Code of Ethics", IDA: https://www.documentary.org/feature/what-do-about-documentary-distortion-toward-code-ethics
- [S8] VIEW Journal on TV history and archive footage (Kuehl): https://viewjournal.eu/articles/10.18146/2213-0969.2015.jethc093
- [S9] Potter et al. (2014), "Detecting meaning in RSVP at 13 ms per picture": https://pubmed.ncbi.nlm.nih.gov/24374558/ · Potter (2012) review, *Frontiers in Psychology*: https://www.frontiersin.org/articles/10.3389/fpsyg.2012.00032/full
- [S10] Smith & Henderson (2008), "Edit blindness", *Journal of Eye Movement Research*: https://doi.org/10.16910/jemr.2.2.6 · Smith (2012), "The Attentional Theory of Cinematic Continuity", *Projections*: https://ualresearchonline.arts.ac.uk/id/eprint/21187/
- [S11] Walter Murch's rule of six (summaries): https://www.studiobinder.com/blog/walter-murch-rule-of-six/ · https://nofilmschool.com/2016/11/6-rules-good-cutting-according-oscar-winning-editor-walter-murch
- [S12] Artlist blog, eye trace and the rule of six: https://artlist.io/blog/eye-trace-and-rule-of-six-editing/
- [S13] b-roll.net, "More tips for writing TV news" (2015): https://b-roll.net/today/2015/02/more-tips-for-writing-tv-news/
- [S14] WBA Newsroom, tips for TV news writers: https://www.wbanewsroom.org/newsroom-tips/tips-for-tv-news-writers/
- [S15] Stock-cliché lists: https://www.trueagency.com/truelies/protesting-against-the-cliche · https://brand.cint.com/?p=775 · https://uppbeat.io/blog/stock-video · https://motocms.com/blog/en/stock-photo-cliches-and-how-to-avoid-them · https://www.creatoressentials.com/glossary/stock-footage/
- [S16] B-roll selection checks: https://visla.us/blog/how-tos/b-roll-footage · https://jupitrr.com/how-to/add-b-roll-to-talking-head-videos
- [S17] Stock search technique: https://blog.depositphotos.com/the-ultimate-stock-image-search-guide.html · https://www.footagesecrets.com/usage/how-to-find-stock-videos-on-shutterstock/ · https://blog.wave.video/blog/how-to-find-best-stock-footage/
- [S18] Visual-metaphor complexity (van Mulken et al. 2014, inverted U; Gkiouzepas & Hogg 2011), via: https://www.frontiersin.org/articles/10.3389/fpsyg.2020.00760/full · https://iafor.org/journal/iafor-journal-of-psychology-and-the-behavioral-sciences/volume-8-issue-1/article-1/ · https://radboud.academia.edu/AndreuvanHooft
- [S19] Getty Images VisualGPS: https://www.gettyimages.com/visualgps/about · https://www.communicatemagazine.com/news/2020/getty-images-promotes-transparency-and-coherence-in-corporate-imagery-with-new-research
- [S20] Editorial vs commercial use: https://www.vecteezy.com/blog/contributor/editorial-vs-commercial · https://blog.kaboompics.com/editorial-use-only-a-clear-guide-for-designers-bloggers-and-brands/ · https://www.gettyimages.com/unreleased-imagery
- [S21] Wikimedia Commons, non-copyright restrictions: https://commons.wikimedia.org/wiki/Commons:Non-copyright_restrictions
- [S22] NASA images and media guidelines: https://www.nasa.gov/nasa-brand-center/images-and-media
- [S23] Internet Archive, Prelinger Archives: https://help.archive.org/help/prelinger-archive/ · rights mix (2002 declaration): https://w2.eff.org:443/IP/P2P/MGM_v_Grokster/20020122_prelinger_decl.pdf
- [S24] PIB copyright policy: https://pib.gov.in/Content/102_2_Copyright-Policy.aspx · ISRO copyright policy: https://www.isro.gov.in/Copyright_Policy.html
- [S25] IDA, "6 essential tips for using archival footage": https://www.documentary.org/blog/6-essential-tips-using-archival-footage
- [S26] Vox video team and Johnny Harris on visual evidence: https://www.niemanlab.org/?p=124626 · https://thelongstory.substack.com/p/why-the-best-journalists-on-youtube · https://www.documentarytube.com/blog/johnny-harris-vs-vox-how-their-documentary-styles-differ/ · https://www.journalism.co.uk/news/how-a-vox-reporter-uses-social-audiences-to-inspire-his-latest-video-series/s2/a709068/
- [S27] Tubefilter, ColdFusion (2017): https://www.tubefilter.com/2017/10/19/youtube-millionaires-cold-fusion-tv/
- [S28] Match cut / graphic match: https://en.wikipedia.org/wiki/Match_cut
- [S29] Frame.io, editing tricks (eye trace): https://blog.frame.io/2022/10/03/7-simple-video-editing-tricks/
