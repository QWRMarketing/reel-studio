---
name: edo-visual-hunt
description: Stage 4 of the edo reel machine. Plans every shot from the timed beats with edo's measured cut rhythm, then finds, downloads and quality-gates the pictures. That means metaphorical film/meme beats, literal b-roll, archive film, logos and HD founder/person photos (one person in frame, sharp, recent, really them) from free stock, archives, Commons and Kino's Are.na/Moving-Image-Archive search. Use after the voice-over is aligned, or when the user says the visuals feel generic, a shot is wrong, they need better or more metaphorical stock, a founder photo, a logo, or "find footage for this line". Real clips with audio (podcasts, interviews, quotes) are edo-receipts.
---

# edo visual hunt

Reads `03-voice/beats-timed.json`, `words.json`, `01-topic/FACTS.md`, `RESEARCH.md` (receipt leads). Writes
`04-visuals/shotlist.json`, `ASSETS.md`, `raw/` (candidates), `approved/` (picks), `sheets/` (contact sheets).
Ground truth: `edo-shared/style-bible.md` §3, `references/metaphor-map.md`, `edo-shared/sources.md`.

Who does what (`edo-shared/roles.md`):
- **plan_shots.py** decides how many shots and where each cut falls (numbers, not taste).
- **Claude** decides what each shot means (register + concrete want), writes queries, and picks from contact sheets.
- **Local downloaders** (docu-reel tools, yt-dlp, Commons API) fetch candidates for free.
- **asset_gate.py** measures resolution, sharpness, faces and text, and ranks fit.
- **Kino** is used for the jobs only it does well, 1 call each: `searchArenaCorpus` (2.5M curated stills) and
  `searchMoods {search:{type:"archives"}}` (Moving Image Archive) for abstract or mood metaphors,
  `visualSemanticSearch` to reuse footage already in the Kino library, and `decisionTool` to screen more than 30
  candidates in one call.
- **The user** vetoes anything off-brand.

## House mode
Follow `edo-shared/house-guide.md` phase 5:
- Build the shot list line by line, describing in one phrase what the viewer sees.
- Real footage first; stock only for texture and mood.
- About three motion graphics per reel, under ~3.7 s each, from the HUMBL pack.
- AI reconstructions are labelled on screen.
- The script's `[label: …]` cards become on-screen attributions.

## Real first (the user's rule since 2026-11-06)
The memory-makers cut leaned on Artlist stock and the user rejected it: "I need real footage of companies and their logo
and everything real and properly relevant." So:
- **Every named company, product, person, place or event is shown with real footage or a real photo of that exact
  thing.** Ladder: (1) the company's own channel/newsroom b-roll, keynotes, product launches; (2) news coverage
  (Reuters, AP, Bloomberg, CNBC, BBC, Arirang, Yonhap, NHK, WION, CNA, DW) as short editorial excerpts; (3) official
  government/agency video (FBI, DOJ, UN, committee hearings); (4) archive film; (5) Commons/Flickr-CC photos; (6) only
  then stock, and stock only for openly metaphorical or generic beats (a gavel, cash counting). Target ≥ 70 % real.
- **Every named company gets its real logo on screen** at first mention (white wordmark or a logo card from the motion
  pack): `scripts/logos.py <reel> "<Company>" …` → `04-visuals/logos/*.png` + `sheet.jpg`.
- **Do the sourcing ourselves, don't wait on the Kino agent** (on reel 1 it delivered nothing):
  `scripts/broll.py search "<company> b-roll" --official "<Company>"` → `broll.py sheet <url> sheets/<name>.jpg --every 2`
  (look, pick exact seconds) → `broll.py get <url> <in> <out> approved/<shot>_<name>.mp4`. The Kino agent is an optional
  extra with a deadline, never the plan.
- **Approval:** real clips are shown to the user as a contact sheet with channel + source per clip before they go in.
- **Clean frames, not crowded ones** (user, 2026-11-06: "most of the stock is very crowded, it will not look great").
  - Every full-frame shot reads as one subject with empty space for the caption: a face, a hand on a keyboard, one
    screen, one building, one line of a list.
  - `asset_gate.py` reports `clutter` (share of busy cells after the 4:3 crop; ≥ 0.6 = crowded) and flags 3+ faces.
  - A crowded clip is punched in to one subject (`asset.crop`), or put small and framed on a clean page (the metro
    `TileShot` gfx: the crowd becomes texture), or dropped.
  - Also crop out burned-in subtitles, sign-language insets, channel bugs and picture-in-picture speakers.
  - Pick moments that leave room for the motion graphics the cut alternates with (the AGI-reel rhythm: clean footage
    ↔ clean motion page).
  - Put this rule in every Kino agent brief (see edo-shared/kino-instructions.md).
- Re-use what earlier builds already found (e.g. `docu-reel/engine/public/projects/<slug>/receipts|stock`).

## Step 1: Plan the shots (deterministic)
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-visual-hunt/scripts/plan_shots.py" "reels/<slug>"
```
It self-calibrates to the mode's measured rhythm (case file: ~0.57 s median, 75–97 cuts/min; investigation: ~0.8 s,
47–70 cuts/min). On the real McKinsey script it gives 57 cuts/min, 0.82 s median and CV 0.80; the real reel measured
59, 0.85 and 0.79. Each shot carries `spoken` (the words over it), `kind` (from the beat's visual mode) and `type`.
Re-running refuses to overwrite shots that already have assets (use `--force` deliberately).

## Step 2: Decide each shot's register and want (Claude)
Walk the shot list beat by beat with `references/metaphor-map.md` open:
- Fill `want` for every shot: one concrete, searchable sentence ("Michael Corleone closing the door on Kay, The
  Godfather 1972", "rows of phones on racks running Instagram, phone-farm news footage", "Bob Sternfels
  close-up, alone, from the 2024 Sibos panel").
- Set `kind` per shot: receipt, ui, literal, film-metaphor, archival, stock, logo, photo, slate. Mix registers inside
  a beat (literal → metaphor → literal) the way edo does; receipts get 2–4 re-crops of the same page.
- Pick the **anchor picture** first and assign it to the reveal shot, any title-card shots and the CTA shot.
- Fill `query`: 2–4 search strings per shot, the most specific first.
- Shots whose `kind` is receipt, ui or a real quote go to `edo-receipts` (set `status: "to-receipts"`), as do film
  scenes that need an exact moment.

## Step 3: Search and download candidates (cheapest route first)
| Need | Route |
|---|---|
| Real person photo (HD, alone) | Wikimedia Commons API → Flickr CC (event photographers, TechCrunch / Web Summit / WEF) → official press kit → a 1080p frame grab of their own interview/talk (yt-dlp section + ffmpeg) |
| Logos | Commons SVG / company brand page; render SVG to 1440-px PNG; white-wordmark version is built in code later |
| Generic literal b-roll | `node tools/stock.mjs <slug> search "<q>" --type video` (Pexels/Pixabay keys in env), `destockd.mjs`, Mixkit/Coverr per sources.md |
| Archive / period film | `archive.mjs` (Internet Archive, Prelinger), NASA, Library of Congress, British Pathé/AP via YouTube (editorial; short) |
| Famous film/TV/meme beat | yt-dlp search "<film> <scene> scene" → section download of only the 1–3 s needed (fair-use commentary; ≤ 2 s) |
| Abstract/mood metaphor | Kino `searchArenaCorpus` (stills) or `searchMoods` archives (moving), 1 call each; import picks with `addMediaToKino` |
| Footage already used in a past reel | Kino `visualSemanticSearch` over the library (1 call) |
Commands and APIs: `edo-shared/sources.md`. docu-reel tools run from `.\engine`; keep downloads
for this reel in `04-visuals/raw/<shot>_*`. Grab 3–6 candidates for hard shots, 1–2 for easy ones.

## Step 4: Gate and pick
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-visual-hunt/scripts/asset_gate.py" "<reel>/04-visuals/raw/S014_*" --want "<shot want>" [--one-person] [--min-short 1600] --sheet "<reel>/04-visuals/sheets/S014.jpg"
```
- FAIL = do not use (too small, blurry, wrong face count with `--one-person`).
- LOOK = Claude opens the sheet and decides.
- `fit` ranks candidates for one shot only. CLIP is a filter, not a judge: **always look at the sheet** before
  approving.
- Person photos: `--one-person --min-short 1600`, and it must really be them (check the source caption or filename
  against FACTS), recent enough for the story's year, with eyes on the upper third after a 4:3 crop.
- For more than 30 candidates, one Kino `decisionTool` call can screen them: frames from `lookAtFrames` as labelled
  images; a boolean or score question per shot. Use its probabilities to shortlist, then look.

Copy picks to `approved/<shot>_<slug>.<ext>`, conform videos to 30 fps H.264 (`ffmpeg -i in -vf "fps=30,scale=-2:1080"
-c:v libx264 -crf 17 -an out.mp4`), and fill `asset` (`path`, `source` URL, `licence`, `credit`, `in`/`out` for clips)
plus `checks`. Set `status: "approved"`. Add a row to `ASSETS.md` for each pick.

## Step 5: Hand over
- Contact sheet of all approved shots in order (`asset_gate.py <reel>/04-visuals/approved --sheet sheets/approved.jpg`):
  show it to the user with a one-line list of anything risky (copyrighted film beats, AI inserts, weak fits).
- Done when every shot is approved, built or dropped (`reel.py status` shows it). Shots marked `built` (number
  plates, wordmarks, black slates, title cards) are made in code by edo-first-cut and edo-captions.

## Roadblocks
| Problem | Fix |
|---|---|
| Only group photos of the person exist | crop from the group (one-person check on the crop); or a frame grab from their solo interview |
| Commons photo is old | mention the year in ASSETS; for "today" lines use a recent talk/interview frame |
| Stock is generic | go one level more specific (the actual building, the actual product, the actual document); then metaphor-map |
| Film clip has burned subtitles/watermark | find another upload, or crop if the text sits at an edge; `textish` flags it |
| A 403 / hotlink block on a direct URL | use the source's API or the page through yt-dlp/gallery tools; never scrape behind logins |
| Getty/AP/Reuters images | not free: don't use; find a free equivalent (Commons, press kit, their own YouTube) |
| Kino weekly calls running out | skip Kino searches; Arena alternatives: Commons + Internet Archive + yt-dlp search |
| Too many candidates to look at | gate first, sheet only PASS/LOOK, max 12 tiles per sheet |
