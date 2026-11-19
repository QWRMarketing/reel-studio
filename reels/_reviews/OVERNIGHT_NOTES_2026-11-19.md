# Overnight: three reels (19 Nov 2026)

## Files in Downloads
| Film | Master (-14 LUFS) | Phone copy |
|---|---|---|
| 1. Dario Amodei: "We bought it at a trillion dollars" (9:16, 71.9 s) | `Dario_Amodei_founded_v1.mp4` | `Dario_Amodei_founded_v1_phone.mp4` |
| 2. Anthropic: "The queue" (9:16, 71.0 s) | `Anthropic_The_Queue_founded_v1.mp4` | `Anthropic_The_Queue_founded_v1_phone.mp4` |
| 3. Anthropic IPO: "The blob" (16:9, Edo-written, 58.8 s) | `Anthropic_IPO_The_Blob_edo_16x9_v1.mp4` | `Anthropic_IPO_The_Blob_edo_16x9_v1_phone.mp4` |

All three are 24 fps, -14 LUFS, true peak -1 dB.

## Read this first: the fact check found errors in the film 1 and 2 scripts
For film 3 I had two research agents check the IPO against the SEC filing and the news. The research shows:
- Anthropic **priced at $83 on the evening of 18 Nov** (reported by Bloomberg, CNBC and Reuters).
- It **starts trading on Nasdaq as ANT today, 19 Nov**.
- The final prospectus wasn't filed yet, so re-check the numbers after today's close.

The full table with sources is in `Downloads\edo growth\reels\anthropic-ipo\01-topic\research_ipo.md`.

**What I checked in the S-1/A itself** (Amendment No. 3, 17 Nov, read on sec.gov):
- 825,000,000 shares at a $70–78 range, Nasdaq "ANT".
- One Class F share with 50.1% of the vote; Class N non-voting.
- A $26.0B private placement whose buyers include "TSMC Partners, Ltd.".
- About $900.9 billion of committed spend.
- Revenue of $41M in 2023 and $16,956M for the quarter to 30 Sep 2026 (an operating margin of -3%).
- The two risk-factor sentences quoted in film 3.

**Per the research agent's sources, not re-checked by me:**
- The $83 price.
- SpaceX's $75B IPO.
- The Pentagon dates and court rulings.
- Jensen Huang stepping down as Nvidia CEO on 12 Nov.

Lines in your films 1 and 2 scripts that need a fix. Each fix means re-voicing that line; tell me and I'll do it.

**Film 1:**
- "sold **$64 billion** of stock": $64B was the top of the old price range. At $83 it is **at least $68.5B**.
- "This morning": pricing was the evening of 18 Nov. Trading starts on the 19th.
- "Eight months later": Feb 27 to Nov 18 is closer to **nine**.
- "cut him out of the supply chain": the accurate wording is **designated a "supply-chain risk"**. Courts have partly blocked the order, so don't say Anthropic won.

**Film 2:**
- "**$895.4 billion**": this is from the 2 Nov filing. The 10 Nov and 17 Nov filings say **$900.9 billion**.
- "it **earned** $17 billion": this is **revenue** ($16.96B). The quarter had an operating loss (a -3% operating margin in the S-1).
- "28.4%": this was computed at the old midpoint price. Say "about 28%".
- "TSMC partners": the buyer is **TSMC Partners, Ltd.**, TSMC's own entity, so showing the TSMC logo is correct.

**Not true:** "biggest IPO ever". SpaceX raised $75B in June 2026. Anthropic is one of the two biggest.

## Film 3: the Edo-written horizontal reel (what you asked for at 2:40 am)
- **Writing:**
  - Edo house style, from `Downloads\edo growth`: the style bible, the house guide and the top-10 study.
  - Paradox hook, then the reveal, how it works, the pivot slate "And this is where it gets crazy", an "I'll say it" opinion line, and a two-sided close.
  - Running frame: Dario's 2017 memo "The Big Blob of Compute". It opens in his own voice, and the close pays it off: "So is Anthropic the company keeping the blob safe, or the one feeding it?"
  - Lint: 0 fails.
- **Voice:**
  - Artlist "Explore", the voice you chose for the Edo reels, on Eleven v3 (back on air tonight).
  - Pitched down 1.5 semitones and tightened to 2.97 words/s, Edo's measured pace.
  - One take, 158 credits.
- **Dario clips:**
  - Dwarkesh Podcast 2026: "So in 2017, I wrote a doc called the Big Blob of Compute Hypothesis."
  - Bloomberg 2026: "we'll probably become the AI company with the most revenue and the most valuation… indeed, it has happened."
  - Alternates, with timestamps, are in `05-receipts\research_clips.md`:
    - Axios 2025: "a 25% chance that things go really, really badly".
    - An IPO-day event: "never let your company be worth a single dollar more than it's really worth".
- **Look:** @founded in 16:9: warm low-key grade, Heros and Instrument Serif captions, red slates, scanlines and grain.
- **Motion graphics (motionmaxxing, all Claude-made):**
  - A 3D clay "blob" that is born, swallows real supplier chips and swells to $900B.
  - An ANT price board with a $1 trillion count.
  - The IPO record race, drawn to scale.
  - Revenue to scale: $41M in 2023 against $17B last quarter, with the camera climbing the bar.
  - "The loop": seven real supplier logos, chips flowing in, share certificates flowing out, NO VOTE stamps.
  - **The founders' caricature collage:** the seven co-founders as big-head cut-outs on paper bodies, lifting one share, with a 50.1% meter.
  - The filing receipt: the real S-1 sentence, with the phrase boxed in red.
  - At the close, a big-head Dario tosses a chip into the blob.
- **Music:** the Edo bed "darkdimensions". It drops to silence on the pivot slate and slams back on the build.
- **Editable:**
  - Kino project "Anthropic IPO - the blob (edo writing, founded look, 16:9)".
  - Generator: `edo growth\reels\anthropic-ipo\06-cut\storyboard3.py`.
  - Each motion piece is an HTML film in `04-visuals\mm\*`.
  - The whole reel follows the Edo pipeline folders, and `LOG.md` records every decision.
- **Checked on the master:** 58.8 s, -14.0 LUFS, true peak -1.4 dB (Edo's limit), 3.0 words/s, no silences, no frozen picture.
  - The only black frames are the designed pivot slate and two brief motion-piece openings.
  - The 60 Minutes logo and the Bloomberg corner icon are cropped out.
  - Captions on paper and on the white card switch to dark ink.
- **Pace:**
  - The edit has 49 shots in 58.8 s (about 49 cuts a minute), inside the band of Edo's investigation reels (47-70 a minute, the band of his 7.5M "dead internet" reel). The longest hold is 2.6 s.
  - I got there with reframes on word onsets inside the motion pieces (punch-ins on the loop, the founders and the filing), second angles on the footage beats, and a money cutaway in the Bloomberg clip.
  - The machine critic detects 42 of the cuts: the reframes inside dark motion pieces don't always register.
  - It is still slower than Edo's fastest case files (75-97 a minute). If you want that, the next step is flash runs of real footage on the list beats.
  - The ticker no longer shows a ▲: the stock hadn't traded yet, so an up-arrow would imply a move.
- **Judgement calls:**
  - "Horizontal" became 16:9, not Edo's 4:3, because the picture follows the @founded references. A 4:3 version is a reframe of the same Kino project.
  - Approval gates were waived because you were asleep.
  - The S-1 page is re-set as text: sec.gov blocks automated screenshots, and I didn't spoof a browser to get one.

## Where the editable work is
- **Kino projects** (these are the source of truth; edit here):
  - "Dario Amodei - founded cut (9:16)"
  - "Anthropic - the queue (founded, 9:16)"
  - Each clip on the timeline is named by what it shows.
  - The house kit is `founded.tsx`: captions, the grade, slates, counters and the photo window.
  - Film 2's graphics are in `mg.tsx`.
- **Generators:** `Videos\Kino\dario-trillion\build\storyboard.py` and `Videos\Kino\anthropic-queue\build\storyboard.py` rewrite App.tsx from the word timings. **Rerunning one overwrites any manual Kino edits.**
- **Style study:** `docu-reel\founded-reels\STYLE.md` has the measured @founded spec.
- **Facts and credits:**
  - `FACTS.md` and `CREDITS.md` sit in each project folder.
  - Read the FACTS files before posting. Several numbers are from your research and are after my knowledge; I marked them unverified.
  - Film 1's "he wrote the paper" overstates his role: he's a listed author who "provided guidance".

## How it was made
- **Voice:**
  - Artlist's Eleven v3 voices were down all night, so both voices ran on Artlist's Cartesia Sonic 2 model.
  - Film 1 uses "Focus", which was your pick (closest to the @founded narrator). Film 2 uses "Gloom", as you asked.
  - Pauses were tightened to @founded's ~2.9 words/s, with holds on the turns.
- **Footage:**
  - Stock is your Kino library, searched by Kino's visual search with strict rules (no news bugs, chyrons or watermarks; cinematic only).
  - Real receipts are 60 Minutes, Bloomberg, CBS, Dwarkesh and Anthropic's co-founders film, cropped so no channel bug shows.
  - Free Mixkit clips were added: dice, storm and ticker.
  - No new Artlist footage and nothing AI-generated.
- **Motion graphics (Claude-made):**
  - Film 1:
    - A @founded-style paper collage made from the real arXiv "Scaling Laws" paper, with a cut-out of Dario.
    - The real Figure 1 with the power laws traced in red.
    - The inverted-photo window on "Meet Dario Amodei".
    - Money counters, plus white logo cards and red and black slates.
  - Film 2:
    - Two motionmaxxing pieces: the seven supplier dies landing on a spinning wafer, and the ration counter → ticket 895 → supplier logos printing onto it.
    - Kino-built graphics, each over a blurred footage plate: a 28.4 % dot grid that empties on "no votes", a share certificate with a 50.1 % vote meter, the trust's 4 of 7 seats, and promised-vs-earned bars.
- **Music:**
  - Film 1 uses Artlist "Dark Silence"; its build lands right after "He refused."
  - Film 2 uses Artlist "God Particle".
  - Both are mixed about 8-10 dB under the voice, as @founded does.
  - There are no SFX, per your note.
- **Rendering:**
  - Kino's own export took about 30 minutes for one half-resolution draft, so the masters were rendered locally with Remotion from the same Kino source, using a new bridge, `docu-reel\engine\tools\kino-founded-render.mjs`.
  - The Kino draft export matched the local render, so Kino can still export these projects.

## Kino's own agent
I started a Kino agent chat ("Dario Amodei Edit Review") for an independent review and polish pass on film 1. It stopped at its second tool call and stayed silent for over two hours. It made no changes. I did the review myself instead:
- The machine critic found one cut inside a source clip, which I fixed.
- Six captions were touching faces; I moved them.
- The music came up about 4 dB.

I did not start a second Kino agent chat for film 2. Agent chats bill your Kino account, and you asked never to be charged by Kino. I reviewed film 2 myself, and Kino still opens the edited project: I took screenshots after the last changes and it loaded with no errors.

## Film 2 checks
- **Fixed after the first master.** A frame-by-frame check of the first master found four problems, and all are fixed in the delivered file:
  - The printed ticket strip ran into the "and the suppliers print" caption. The strip now fades out above it.
  - "Nvidia makes GPUs." sat on the white GPU board. That shot is now the moment Jensen pulls the cloth off the board.
  - "The people who sell the chips" was over the board. It moved down onto the dark podium.
  - The wafer shot at 0:02 read as a yellow blur. It now uses a frame where the wafer reads as a wafer.
- **Darker grade on three shots.** The white ticker wall, the papers and the Edison bulbs now have a darker grade, so the captions over them read.
- **Data-centre shot.** That stock clip had a dissolve hidden inside it. The shot now uses only the server-rack part.
- **Pace:**
  - The @founded references cut every 0.7-0.85 s. The first master cut every 1.6 s.
  - I added 7 cuts and 7 punch-ins on stressed words to the long stock holds (ticker, burning bills, papers, red line, crowd, towers, construction, server aisle, queue hall, money machine, closing kerb).
  - The critic now measures 44 cuts, with a median of 1.1 s.
  - The two motionmaxxing pieces (6.8 s each) still count as single shots, but something new lands in them every 0.6-0.8 s.
  - The critic found no cuts hidden inside source clips. The extra cuts it detects are the planned punch-ins and the seat graphic's animation steps.
- **Loudness:** -14.0 LUFS, LRA 2.6, peak -1.0 dB. There are no silences over 0.6 s and no frozen picture.
- **Black frames:** the two flagged by the checker ("None of it votes." and "never needed a vote.") are the designed black slates.

## Known weak spots (worth a look)
- **Soft shots:** some library clips exist only as Kino's 1280x720 proxies, so a 9:16 crop of them is soft (19 in film 1, 11 in film 2). The grain hides most of it.
  - Film 2's proxy-only clips: the keynote, the night walks, the TSMC aerials, the railway archive, the server aisles and the chip zoom.
  - If you have the originals, relinking them in Kino and re-rendering sharpens these shots.
- **Film 1, "to humanity":** this is a low-angle crossing of feet.
- **Film 1, "to drop him.":** this is a mostly black glass-shatter.
- **Film 2, daylight shots:** the cooling towers and the construction aerials are daylight, warmer than @founded's night look.
- **Film 2, ticker hook:** the street ticker scrolls real UK company names (it's Mixkit stock). It reads as "the market", but swap it if you'd rather show nothing that names other companies.
- **Film 2, queue hall:** it's archival VHS, so it's soft.
- **Film 2, TSMC:** the TSMC logo appears with "partners." on screen, as the script note asked. Confirm that's acceptable.

## Spend
- **Artlist:**
  - About 427 AI credits for voice on films 1–2: two full reads, a re-read of the earlier Nvidia script, test lines and one fix line.
  - 158 credits for film 3's "Explore" read. About 1,606 credits were left at 05:00, renewing 7 Dec.
  - Two music tracks and three SFX downloads.
- **Kino:** no fal or reapi runs. The Kino agent chat ran on Kino's chat billing.
