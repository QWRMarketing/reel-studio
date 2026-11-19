---
name: stock-picker
description: Choose the right footage for every line of any video — receipts, stock, B-roll, archive, AI or built graphics — the way top faceless/documentary editors (Metromedia, MagnatesMedia, Johnny Harris) do. Use whenever picking, searching, auditioning, trimming or replacing stock footage, B-roll or YouTube clips for a reel, explainer, documentary, ad or social video; when writing stock search queries or an Artlist/Pexels shot list; when the user says footage is generic, wrong, "won't work", cliché, or asks for "better/metaphoric/specific stock". Makes generic picks (skylines, flags, AI brains, smiling teams, ports, typing hands) impossible.
---

# stock-picker

Evidence: `.\study\research\stock-selection_2026-10-22.md` (our frame-by-frame tagging of the
Metromedia reels: 94 + 447 shots, the craft research, sources). Numbers below are measured there.

## The rule
Every 1–3-word span of the voiceover is about **something**. If it names a person, company, product, place, event,
number or document, the picture is **that exact thing** (a receipt). If it uses the film's governing metaphor, the
picture comes from **one recurring metaphor world**, the only place generic stock is allowed. There is **no third
vocabulary** of generic "business / tech / country" imagery. Metromedia's poker reel has 0 generic stock: 85 % of its
shots are a named person, real event, real artefact, named film or built page, and every stock shot sits in the poker
world on a poker word.

## Before any search: two sheets
1. **Entity sheet**: every named person, company, product, place, event, date, number and document in the script,
   with the receipt it needs and where to find it. Gate: 100 % of names and numbers get a receipt or a built card
   before you consider any stock.
2. **World sheet**: the script's governing analogy (poker, the camera, a heist…). Pick ONE world (plus at most one
   film set in it), list the script words that belong to it — only those words get world shots. No analogy → no
   world; stock is then only named-place or burst-member stock.

## Per span: what must the viewer believe or feel at THIS word?
- **Named thing** → the thing in motion (interview, keynote, news with chyron, launch, company footage) → its artefact
  (archival photo, first UI via Wayback, headline, filing, logo) → a built page holding it → named-place stock of it
  (its HQ, its sign). Never a stand-in ("an office", "a skyline").
- **Number / money / date** → the document that states it with a highlight, held ≥ max(1.5 s, 0.75 × (0.5 + 0.3 × words
  read)) — documents are the long holds (poker 1.7 s average; the $1B headline 3.1 s); or a built number; scale words →
  a burst of named members, one per word.
- **Claim** → the evidence (article/search highlight, the person saying it, a chart, news); none → a built quote card.
- **Group / plural** → a roll call of named members (faces, logos, chyrons), 0.3–0.9 s each.
- **World word** → the world: macro / top-down stock, the world's film, or a title on the world's texture.
- **Abstract idea** → a pun object that makes an idiom literal (rook = "side piece"), a built animation of the
  mechanism, or ≤ 1 s abstract CG; never a cliché.
- **Emotion** → the subject's own face, or a reaction still from the chosen film.
- **Connective** ("and", "which means") → hold the current subject or world; never open a new topic.
- Both a name and a world word → the name wins the picture, the world word stays in the caption.

## Build instead of shooting stock
Numbers, comparisons, mechanisms, lists of named players, chapter titles, CTAs — and any receipt that exists but is
unreadable in 0.5 s. Built pages are 14–33 % of shots and use the video's one type system. A built animation that
carries the idea beats a literal clip (user verdict: "add animations wherever necessary with great creativity").

## Queries (write 3 phrasings per need BEFORE seeing results)
- Receipt: `<entity> <event/verb> <year> <source word>` (interview, keynote, launch, news report, CNBC, Bloomberg,
  NDTV Profit, ET Now, official) → `node tools/receipts.mjs <slug> find "<q>"` (metadata only; the user approves
  each clip before download; pin windows from captions with `yt-dlp --skip-download --write-auto-subs`).
- Artefact: `<entity> <artefact>` ("first homepage 2010", "press release", "S-1", headline + figure).
- Named-place stock: `<proper-noun place/brand> + <shot grammar> + <action>`.
- World stock: `<world object> + <verb mirroring the claim> + <macro | top-down | slow motion | close-up>`.
- Metaphor stock (when the user asks for one): an object doing the claim's verb *by itself* (a typewriter typing with
  no hands for "AI writes code"), shot low-key with clean negative space where the caption sits.
- Skip any result titled with: business, corporate, concept, success, teamwork, futuristic, digital transformation,
  hologram, abstract technology, smiling, diverse team.

## Audition: downloaded ≠ used
Get 2–3 candidates per need, put each under its real caption on its real beat, and keep only what reads in half a
second. Show the user a keep / cut table with the reason. Typical cuts: a tiny-text UI, a talking head whose point is
in a subtitle, a clip whose action needs 2 s to unfold. Be ready to go back to the drawing board.

## Trim window (0.4–1.2 s shots)
- Subject full in frame from frame 1 — no fade, black or empty pan start (brightness 18–235).
- The gist is in **every** frame: 79 % of the reference's sub-second shots have no motion event.
- Motion already under way at frame 1, drifting not swinging; an action's peak in the first 0.3 s.
- No burned-in captions or watermarks in a 10-frame strip.

## Score every shot 0–2 on 8 criteria (pass ≥ 12/16, no 0 on specificity, legal, first frame)
Specificity (caption test: can you write a true who/what/where caption? swap test: would it fit another video?) ·
word-fit (CLIP ≥ 0.24 via `tools/stock-rank.py`) · readable in 0.5 s · first-frame strength · continuity with
neighbours (brightness jump ≤ 31, eye jump ≤ 0.10; `tools/critic/analyze.py`) · authenticity (unposed, era-correct) ·
legal clarity · freshness (not a cliché). Hook shots, names, numbers, claims: specificity 2 and ≥ 14/16.
Film gates: ≥ 80 % of shots specificity ≥ 1, ≥ 60 % = 2; stock ≤ 25 % of shots; 0 clichés used as mood.

## Banned as mood (allowed only if the VO literally names it, ≤ 0.8 s, or as a pun) → show instead
Skyline / aerial for a country → the named place where it happens · smiling office team → the company's own footage,
the founder · AI hologram brain / glow → the real AI product UI, the lab, a built UI · binary rain, hooded hacker → a
real screen recording, the incident's news · generic typing hands → a recording of the product · handshake → the deal
headline, both CEOs · lightbulb → the person, the first artefact · chess → only as a pun · spinning globe / network
lines → a built map with the exact named points · waving flag → a national receipt (ISRO/PIB event, a launch) · street
crowd → the specific people the line is about · container port for service exports → the export figure, client logos
· welding sparks → a named factory or robot · anonymous soldering hands → a named startup's lab · arrow charts, money
rain → the real chart, the exchange board · generic rocket → only the named rocket · silhouette at a window → the
subject's face · night-city timelapse for "the future" → the claim's evidence · person in a VR headset waving → real
named deployments.

## Per beat
Hook: famous faces / the famous image / irony / supercut — ~7 strong specific shots in 7 s, never more than ~18 cuts
in 5 s. Name reveal: head-on medium shot with chyron. Number: the document with a highlight, held longest. Turn: slate,
step-zoom or the world's chapter title. Mechanism: built canvas, UI recreation, the company's explainer. Group: roll
call of named members. Quote: the real person, own audio, music drop. Close / CTA: back in the metaphor world.

## Sourcing hierarchy and hard stops
Own material → the subject's own channels / press kits → news (keep chyrons; fair-use receipt, short, approved, logged)
→ government / public domain (ISRO, PIB: credit; NASA: no logos, no endorsement; **Destockd** — 41k shots of US-government
FedFlix films, visual search, no account: `node tools/destockd.mjs <slug> find "<what is on screen>"` → keyframe sheet,
`get "<film>" <shot> <name>` → conformed clip + CREDITS.md line; archive machines, labs, factories, lenses; tags are
visual guesses, so check the sheet: "lens" returned car hubcaps) → licensed stock (Artlist, Pexels) →
AI generation (metaphor or set dressing only, disclosed, never a real person, brand, place or event).
Never: caption a stock actor as a real person; pass off footage of another event or place as the named one; use an
editorial-only clip in a sponsored or CTA video; ship watermarks or burned-in text; use a clip not logged in the
project's RECEIPTS / CREDITS ledgers. A creator's drone video of a named place is weak fair use — prefer official footage.

## Learned from the user (keep adding)
- 2026-10-22: generic picks for "India's biggest tech export…" "will never work"; downloaded clips must earn their
  place; the Claude Code terminal was too busy under text — they wanted "a great metaphoric one which looks good with
  text in front". Hooks: readable, ~7 strong shots in 7 s.
- 2026-10-22 (vibe-code hook): 8 shots in 10 s was "very slow"; the same built map three times in one segment got "why
  are you using the same india motion everywhere — rapid and crazy and creative". Match the tempo to the film's style
  reference (this one: 18 shots in its first 10 s), never reuse a device inside a segment, and fill fast runs with
  receipts you already have (a 0.25 s flash of a busy UI reads; a 1.9 s hold under text doesn't).
