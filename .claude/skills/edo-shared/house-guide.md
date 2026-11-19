# How to take a story from research to a finished reel (the house way)

The machine copies edo's craft (voice, pace, receipts, editing) for the QWR / HUMBL page. This guide is the job,
start to finish, written as how to do it well rather than as rules to obey. It comes from what worked on the page (the
AR-glasses reel at 50k views, the GTA world-models reel, the chip-race episode), from what edo does best, and from the
Binance script, whose research was the strongest part of the job.
It was written on 2026-11-06 from the user's brief, with one correction from the user: the brief is a guide, not a
law. Where edo's way is stronger (a first-person opinion line, a dry aside), use edo's way.

**Who's watching:** Indian viewers aged 20–35, on Instagram, sound off, thumb hovering over the next reel. They're
smart, but they're scrolling. Each line is read once, in under two seconds. A line that needs a footnote, a second read
or knowing who Elliptic is loses them.

## Phase 1: Research (edo-topic-scout, research agents)
**Gather from the primary record first:** the company's own statement, the agency advisory, the court filing, the
tracker's blog. Then add the two best news reports on top. Note the date of each.
- For a story with more than ~10 claims, run 2–3 research agents in parallel, one per cluster. Each writes a claim
  table with verdicts and a safe wording.
- **Every number gets three things:** the figure, who measured it, and what it is a share of. "19 percent" means
  nothing. "Young workers in AI-exposed jobs, 19 percent below trend, Stanford, Aug 2026" is usable.
- **For every person or institution, find the one detail that makes them real.** For example: the Pyongyang
  apartment big enough for your parents, the 200 eleven-year-olds a year, the fake job interview. Those details are
  the script.
- **When sources disagree, keep both with their dates** (6,000 per the US Army in 2020; 8,400 per South Korea in
  2024). The script uses one and labels it.
- **Verification bar:** a fact goes into the voice only if one primary source states it, or two independent sources
  agree. A single secondary source is Tier 2 at best.
- **When the honest version is stronger, use it.** "North Korea poses as the recruiter" is both truer and better than
  "North Korea recruits jobless engineers".
- **Sort before writing a word.**
  - Tier 1, the spine: 5–7 punches (a number with its unit, a date, a known name, a physical detail).
  - Tier 2, the swaps: strong facts that didn't fit, kept under the script for the editor.
  - Tier 3, context: kept for the pinned comment and for arguments.
- **Write down what you dropped and why.** That list is as useful as the script.

Output: `01-topic/FACTS.md` with F-numbers, the three tiers, and every line carrying its source, date and "share of
what". Research files go in `01-topic/research_*.md`.

## Phase 2: Find the story before writing lines
- **The hook is a pair: the belief the viewer holds, and the fact that breaks it.**
  - "Hackers are geniuses" breaks on "they got in with a fake job interview".
  - "India missed the chip race" breaks on "we were two years from the top in 1987".
- **Build the logic chain, one sentence per link, and read it aloud.** If a link needs two sentences, the story has
  a hole.
- **Choose one running frame and decide its payoff before writing the middle.** The viewer must hold it for the
  whole reel without being reminded.
  - Good frames: "this is a job" → "the best employer in tech"; "two years behind" → "early again, close again".
  - A device the viewer has to remember (a three-question interview, "finding number two") fails, because by the
    second item they've forgotten it.
- **One villain.** Don't let another actor (Chinese state hackers, "one company") take over halfway, because viewers
  merge them.
- **Four proper nouns, give or take.** Everyone else becomes "a defector", "one hacker", "experts", "a company in the
  Netherlands". Name a person only when the name carries weight on its own.
- **Decide where the opinion lives and where QWR enters.**
  - The opinion is one first-person line said plainly, edo style: "I'll say it." / "And honestly…".
  - QWR comes in late, as "we", as the answer to the question the story raised, with numbers and no ask. Some
    stories have no QWR beat; the paradox about India does that job.

Output: one page with the logic chain, the frame and its payoff, the villain, the names, the opinion line and the QWR
position.

## Phase 3: Write it (edo-script)
**The shape.** The structure matters; the signpost words are optional and can be edo's own.
1. **Hook (0–8 s).** The belief-breaking fact with a number, a name or a place, then one line of stakes. No "what if I
   told you", no promise of what the video will show.
2. **How it works.** The mechanism, told as one concrete story.
3. **The twist.** The reframe that changes the meaning of the first half. "Here's the twist." works, and so do edo's
   "And this is where it gets crazy." and "That's when it hits you."
4. **The paradox.** The contradiction that makes it about India or about the viewer. "Here's the paradox." works, and
   so does "And here's what I can't get over."
5. **Our turn (when there is one).** Two or three "we" lines, right after the one founder clip that proves them.
6. **The close.** One durable line: a callback that completes the hook, a question people will argue about in the
   comments, or a pair where both halves are concrete.
   - "So is North Korea the best employer in tech right now? Or are we just the worst?"
   - "Binance didn't lose 6.3 billion dollars to a genius. It lost it to a country that gave its kids a job."

**Building lines**
- **One idea per line, one fact per line.** Ask what picture each line makes.
  - Explain systems in the physical "four jobs" pattern: "One agent maps the network. One finds the weak spot. One
    writes the break-in. One takes the data."
- **Personality, edo's way.**
  - One first-person opinion said plainly ("I'll say it." "Honestly, …").
  - One dry aside ("The perk is an apartment, big enough for your parents.").
  - "You" when the viewer can stand inside the story.
  - "We" for QWR's own facts ("We started in 2017").
  - Don't overdo it: one or two "I" lines make the opinion strong; ten make it a diary.
- **Numbers are punches.** Each one carries its unit and its "compared to what": "300,000 dollars a year. The regime
  keeps 90 percent." Never "19 percent behind" without saying behind what.
- **Plain words for technical things:** hacker college, break-in, a swarm, a machine the size of a bus. Present tense
  once a past story starts ("1976. Taiwan buys chip technology.").
- **Attribution goes on screen, not in the voice.** Write it as `[label: defectors say]` after the line. "According to
  Elliptic, the biggest theft of anything, ever" is a citation inside a sentence. Say "The biggest theft ever" and put
  "per Elliptic" on screen.
- **Don't describe the picture in the voice.** "A map with two pins dropping" is an edit note.
- **Use "not X, it's Y" sparingly.** It's strongest when saved for the close, with both halves concrete.
- **Length:** 55 s ≈ 150 words and 1:45 ≈ 290 words (words ÷ 2.7 = seconds). Our proof is 1:41 at 50k. Go longer
  only when every line is a shock or a turn.
- **To cut, cut whole facts, not adjectives.** Keep the hook, twist, paradox and close whole. Cut the third example,
  the second source and the clever aside first.

Output: `02-script/SCRIPT.md` with:
- the header `voice: house`, `target: <seconds>`;
- `[label: …]` cards;
- `{F#}` on every number;
- a founder-clip marker if there is one;
- a comment block under the script with the frame, the names, the caption/CHAIR line, the pinned comment and the
  Tier-2 swap list.

The keyword CTA ("Comment CHAIR") goes in the caption and the pinned comment, so the voice ends on the line.

## Phase 4: Self-edit with the viewer's thumb in mind
Read it once at speed, as a stranger on a train. Then run the numbers:
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-script/scripts/lint_script.py" "<reel>/02-script/SCRIPT.md"
```
With `voice: house` the linter checks:
- seconds against the target;
- line length (median ≤ 12 words, none over 16);
- the proper-noun count (it prints the list; check it by eye);
- citations spoken in the voice;
- "not X, it's Y" outside the close;
- the how/twist/paradox beats;
- whether the close pays off the hook;
- `{F#}` on every number;
- the opinion line (1–3 first-person lines is the sweet spot).

Then the questions only a person can answer:
- After the first line, can a viewer say what the reel is about?
- Does the twist change the meaning of the first half?
- Is there one villain?
- Does every number have a unit and a "compared to what"?
- Does the last line pay off the first?
- Is QWR a position, with numbers and no ask?
- Does any line need a footnote? If so, rewrite it or move it to the pinned comment.

## Phase 5: Footage, stock and assets (edo-visual-hunt, edo-receipts)
The research pays off a second time: every line already has a fact and a source, and now it gets a picture.
- **Build the shot list line by line, with what the viewer sees in one phrase.**
  - A number shows the thing being counted (the wallet draining, 137 pins on a board).
  - A person shows that person.
  - A mechanism shows the mechanism moving.
- **Real footage first, always.** The FBI wanted poster, AP's North Korea computer lab, the Dholera site, Hsinchu
  Science Park, the 1976 RCA trainees photo. They carry authority stock never will.
  - Source it ourselves: `broll.py` search → frame sheet → section download. Real logos come from `logos.py`.
  - Show the user a contact sheet with the channel and source before a real clip goes in.
- **Stock is for texture and mood only:** a server room, a port, an empty cleanroom, a city at night.
  - Use one subject with room for a caption.
  - Avoid watermarks, stock actors looking at the camera and lens flares.
- **Motion graphics only where a relationship has to be seen and no shot can show it:** the four generations, the
  137 threads, chips flowing into a headset, the agent swarm.
  - About three per reel, each under ~3.7 s, each ending on an action.
  - Build them from the HUMBL motion pack (`kit/kino-template/styles/`, MENU.md).
- **AI reconstructions** are only for events with no footage (the 1989 fire). They carry an "AI reconstruction" label
  on screen every time.
- **Attribution labels** from the script (`[label: …]`) become on-screen cards at the line they belong to.
