# The user's verdicts

What this user has actually said about films made for them (2026-09-28 → 2026-09-30), with context. Read it before you choose an idea. These are reactions to specific films, not universal rules; generalise them only as far as their context goes. When the user reacts to a new film, append an entry: date, film, quote, what they reacted to, and the narrowest lesson it supports.

## Rejected
- **Slide/PPT layouts are the strongest dislike.** "This looks like a PPT, there is a text on left side, it's in structured." "Clear AI slop… the header, the footer, the text in left side, it is like presentation, it's like slides." Reacting to: header bars with product/version/year, left headline + grey subtitle, kicker above a headline, terracotta hairline, footer CTA with arrow circle.
- **"Still slop, not perfect"**: a big claim on an empty flat ivory field, underline wipe, long holds, ivory/coral "editorial" palette.
- **Copying the example instead of the brand.** "It was just an example. Don't just take the reference from my site… its brand colour is orange, so it should put orange." The look comes from the subject's brand.
- **Copying one reference.** "The goal is not to copy/steal the recreation… take typography from this, gradient from another, effect from another… make something unique."
- **Too sparse.** "It should have more stuff than this, but it should use the animations, the fonts, the logos." Type alone on an empty ground was not enough; they wanted layered product, object and logo motion. (Richness ≠ clutter: see the calm-film pick below.)
- **Vibe-coded objects**: a "patch" drawn as a flat rounded yellow card with a dashed CSS-stitch corner was called slop; so was a dark rounded "Good morning / ● Rent in 3 days · $1,450" card. Objects and UI need real identity, not generic web-component styling.

## Preferred
- Films where every joint had a physical cause (a click floods the frame, a caret becomes a number, the camera dives through a decimal) beat films of repeating cards.
- A film where one small motif carried through every beat of a specific, funny problem ("very good").
- Richer surfaces (photographic plates, a paper ground, a 3D object, real shutter blur) and designed sound (sectioned music, SFX, VO at −14 LUFS) beat flat-vector, silent versions: "Left is better in everyone."
- In one round the user picked a calm, legible film over a frantic, constantly moving one. Energy is not the goal; the right energy for the brand is.
- The user's standing goal: films that look "like an actual motion designer made them, like the references", killing AI slop without boxing the model's own creativity in.

---

## Added 2026-10-05 (motionmaxxing v2)

### Rejected
- **The v1 Wispr Flow film (motionmaxxing v1 test).** User-reported frame: tracked caps `WISPR FLOW` top-left, a chapter counter `02 / SPEAK` top-right, a left-aligned headline on a flat dark ground. It is a slide/HUD template, the same anatomy as the three slop films the user rejected earlier (SuperX reel, "Claude motion reel", "muda": corner name, running counter or timecode, BPM/FPS text, left headline, card on a swatch). Caveat: an autopsy could not find that exact frame in `film/final.mp4` (19.5 s), only its near-twin in the rejected "muda" film; treat the frame as the user's report and the film's other faults as measured. What the same film did, and why each is a fail:
  - Page chrome of any kind (brand label, counter, timecode, metadata, progress hairline) is not rescued by a reason. v1's law text said nothing about it, so the agent shipped label chips ("Messages", "Mail", "Editor") on every shot.
  - Five flat swatch grounds in 19 s (cream, ink, cream, lavender, green) is a deck. v1 had prescribed "ground = brand's darkest or lightest surface, flipped by act". 0 of 9 captured media/screens were used.
  - A 7 s hold on one generic rounded composer card (invented sender names, invented subject lines) is vibe-coded UI, 36% of the film.
  - Headline typed letter by letter with a caret on an empty field: the rule (typing is for the product's input only) was clear and was rationalised away.
  - A stat slide (centred 440 px "4x" over a small label) and a web-footer end card (logo, button, cursor).
  - A pill pinned at one coordinate through five shots reads as a footer dock, not a carrier.
  - 0.9 s of unchanged picture while a card waited; no NOTE.md was written, so nothing was self-reported.
  - Lesson for v2: chrome, deck layouts and swatch grounds are mechanical fails (G5, "Never ship"); the picture is built from the captured material; every delivery has NOTE.md with measured numbers.

### Self-reported, not a user verdict
- **Resend v1 test (a private test run).** The agent's own NOTE.md named the weakest spots: the emptiest stretch is a single small "Email"; the delivered card was 0.33 W for a 0.8 s read; two panels at 0.43 W; the music loop restarted; the end card ran about 5 s. That is the "small card on a void" failure (cf. the dark card on near-black the user called "vibe-coded" in the Kiln round, and the "too sparse" verdict above) and the "6 s static end card read as 'the film gave up'" lesson from the Astra round (see `edits.md`). No user reaction is stored. Lessons: a proof object is magnified by the camera or cropped by the frame, it sits in a lit, textured world, and the end card holds 0.6-1.4 s.

### Picks stored in the evals (for calibration; single rater)
- 09-29 sonnet-55: killing page chrome beat an ivory serif editorial with chrome and bar charts ("L is better").
- 09-30 spotify: one carried motif and a real material beat a left headline + phone; of three builds the one with real cover art won ("C is very good").
- 09-30 five invented brands, two models: 9 of 10 picks were with-skill; the one exception was a calm, legible film over a frantic one.
- 09-30 v2 (rich surfaces, designed sound) over v1 on all three reels: "Left is better in everyone."
- **Pending:** the 10-02 motion-eye A/B results (Spotify, OpenAI Dots) have no stored user pick. Ask before citing a winner; append it here when the user states it.

### Standing instruction for appending
Date, film, quote, what they reacted to, narrowest lesson. Do not generalise beyond the film's context.

---

## Added 2026-10-23 (side-by-side tests against the user's docu-reel / Metromedia look)

### Preferred
- **"Capital is returning to atoms" (17.4 s, silent, vibe-30 script section; `mm/_test-atoms/film`).**
  "its better that metro media i feel - but we can metro media as an option". The user was reacting to:
  - two real material worlds (code as weightless glyphs on a paper scan, atoms as steel line icons crashing onto a concrete
    scan);
  - a whip across a floor of hard-tech objects, one per word;
  - money as two piles of blocks with gauge readouts climbing to the real numbers;
  - a moat ring closing round the atom.
  Narrowest lesson: for a script section with an abstract claim and real numbers, an animated material-and-object film beat
  the user's own Metromedia-style docu-reel cut. Keep the Metromedia look available as an option; don't delete it.

### Rejected
- **Gigawatt sting (6 s, the first test; `mm-tests\gigawatt\film`).** "you got a bad footage to work around". The film was
  built on a white blog-page screenshot. Narrowest lesson: a plain screenshot is too thin to carry a motion test; give the
  film material that can move (objects, surfaces, icons, a real idea in the copy).
- **Quality bar named by the user (2026-10-23):** Nike "Air Max Day '17" by ManvsMachine
  (https://www.youtube.com/watch?v=UZYp5XFm1Mk): "this is a great reference". What it has: every frame a lit 3D world with
  real materials, one line re-materialised every 2–4 frames, a motif in every shot, portal and matched-motion cuts, cuts every
  0.4 s, and a motion level of 19.4. The breakdown is in `.\mm-tests\refs\BRIEF-airmax17.md`. The
  user called the earlier 2D icon-on-flat tests "too bad". Narrowest lesson: for this user, Lucide icons on flat grounds are
  below the bar; build lit 3D material worlds (hero3d) for hero beats.

---

## Added 2026-10-31 (North Korea hacker pipeline explainer)

### Preferred
- **"The Desk" (29.5 s, VO-led explainer, user-supplied script; Artlist "Gloom" voice, Gal Lev "Empty Rooms").** "Looks good".
  The user was reacting to the final film:
  - a lit Three.js diorama world (hero3d) in which one carried object, a school desk, performs every line of the script: it rises
    on "top", hops between rooms, gets a 1980s CRT, lands alone before 6,000 instanced desks rain in around it, and is the only
    lit screen at the end;
  - a light logic that darkens stage by stage (daylight classroom to near-black), with one amber accent meaning "light =
    privilege";
  - a counter tied to its cause (it counts landed desks), hard cuts on spoken words, a pull-back to one point of light, and a
    0.87 s end hold;
  - claude-video-effects `dot-reveal` as the opening (amber dots resolving into the classroom).
  Narrowest lesson: for a factual script with no brand, a 3D object world with one carried object and a darkening light
  arc was accepted at first viewing. No A/B was run, so this is approval, not a pick between versions.

---

## Added 2026-11-02 (Fei-Fei Li / AMD reel, insert for a Kino edit)

### Preferred
- **"49,000 workers" map insert (5.87 s, silent, inside a Kino-built 4:3 edo/Metromedia reel; `.\mm\feifei-workers\film`).**
  "yess this is great use it to the fullest and do crazy motion and use the creative ness of motionmaxxing". The user was
  reacting to the stills sheet:
  - a lit 3D paper world map (Natural Earth paths drawn to a canvas texture, CC0 paper fibre) on a dark desk under one lamp;
  - one instanced pin per worker (48,940) raining on, landing exactly as the counter counts (the counter is the cause);
  - countries taking red ink as "167" counts, then a flash wave in landing order as "14,197,122" images count;
  - Metromedia type (Heros Bold, size by meaning, charcoal on paper / white on the desk, phrases replaced not faded),
    placed in empty Pacific paper or on the desk band, never over land.
  Narrowest lesson: for a factual line with real numbers, a data-driven 3D object world whose counters cause the picture
  was accepted at first look; the user asked for more of it, with crazier motion.

### Rejected
- **Fei-Fei Li reel, motion hook insert (5.53 s; `.\mm\feifei-hook\film`).** "i didnt like the starting
  hook to be motion bcoz that doesnt work - kino has done a better job for the hook so let that be". The insert: AMD's real
  chip (lid from AMD's own film) crashing onto the paper map, 82 gold bars counted to $8.2B, 40 pawns ringing it, a red-bar
  "never" and a dive into the logo. The Kino cut's hook was real AMD chip footage with a $8.2B count.
  Narrowest lesson: for this user's documentary reels, the first seconds stay real footage; motion-designed worlds work as
  mid-reel inserts (the workers map, the founder deal piece, the blueprint close were kept), not as the hook.
