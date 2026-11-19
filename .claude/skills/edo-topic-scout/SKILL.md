---
name: edo-topic-scout
description: Stage 1 of the edo reel machine. Finds and scores reel topics in the @edo.growth style (known name + hidden mechanism + two-sided tension + receipts + a money spine), researches the chosen one on the open web into a sourced FACTS.md, and hands the user a one-screen TL;DR brief to approve. Use when the user asks for topic ideas, "what should the next edo reel be", "research X for a reel", "is X a good topic", or hands over a link/news story to turn into a reel. Does not write the script (that is edo-script).
---

# edo topic scout

Output: `reels/<slug>/01-topic/` → `CANDIDATES.md`, `RESEARCH.md`, `FACTS.md`, `BRIEF.md` (the TL;DR). The stage
ends when the user approves one brief. Read `edo-shared/style-bible.md` §1 (topic DNA) first.

Who does what (see `edo-shared/roles.md`): **Claude** finds, judges and writes; the **scout script** measures heat and
receipt supply; **Kino is not used** (0 calls); the **user** picks.

## House mode (QWR / HUMBL page, default since 2026-11-06)
When the user hands over the topic and context, skip candidate scouting and do `edo-shared/house-guide.md` phase 1:
- Research the primary record first, with research agents per claim cluster.
- Give every number its source, date and "share of what".
- Sort the facts into Tier 1 spine / Tier 2 swaps / Tier 3 context.
- Keep a list of what was dropped and why.

The Binance reel (`reels/binance-heist/01-topic`) is the worked example.

## Step 1: Gather candidates (10–15 raw ideas)

Pull from several places, because each sees different things:
- `scripts/scout.py discover`: today's Google News business + tech headlines and the Hacker News front page.
- WebSearch (standard) for the user's theme, plus angle queries that surface hidden mechanisms:
  `"<company> internal documents"`, `"<company> lawsuit filing"`, `"<industry> how it actually makes money"`,
  `"<person> said in an interview"`, `"<platform> quietly"`. Use extended search for niche or very recent facts.
- Evergreen mechanisms that fit the DNA (business models, cartels of alumni, platform tricks, naming stories, scandals
  with filings) are fine without news, but give them a fresh angle.
- Avoid what the account just did (`study/edo-machine/reference-reels/REELS.md`): no repeat subject inside ~4 weeks unless it is a new
  mechanism (the two McKinsey reels worked because the mechanisms differed).

## Step 2: Score and shortlist (CANDIDATES.md)

Score each idea 0–3 on the seven DNA traits, then measure the top 6 with the script:

| Trait | 0 | 3 |
|---|---|---|
| Known name | nobody has heard of it | household name (Instagram, Musk, McKinsey) |
| Hidden mechanism | just events | a "here is how it actually works" reveal |
| Two-sided tension | everyone agrees | a real fight: genius vs scam, good vs bad |
| Receipts | nothing to show | headlines, filings, video of them saying it |
| Money/number spine | no numbers | an escalating ladder of $ and counts |
| Viewer inside it | far away | it is their feed, career, money, phone |
| Fresh angle | saturated (Theranos) | new mechanism or new evidence |

```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-topic-scout/scripts/scout.py" signals "<topic query>" --wiki "<exact Wikipedia article>" --yt "<what footage you'd show>"
```
Read the signals: `wiki.spike` ≥ 1.5 = people are looking now; `news_7d.count` ≥ 10 = in the news; HN points = tech
heat; `yt_receipts` = real footage exists (interviews, hearings, news). High-view YouTube explainers on the exact angle
= saturation risk; look for a different mechanism.

CANDIDATES.md: a table (topic, angle in one line, DNA scores, total /21, why now, receipt supply, risk), the top 3
marked. Keep every row to one line.

## Step 3: Research the top pick (after the user leans toward one, or the top 2 if unsure)

- Primary sources first: filings (SEC EDGAR full-text search), court records (CourtListener), DOJ/FTC/SEC releases,
  the company's own website and careers/alumni pages, earnings calls, the person's own interviews and posts.
  Then quality press (Reuters, AP, Bloomberg, FT, NYT, WSJ, The Atlantic, The Information) for numbers and quotes.
- Paywalls: read the outlet's syndicated copy (Yahoo/MSN), the Wayback snapshot, or another outlet citing it. Don't
  use archive.ph/12ft-style bypassers.
- Every claim goes into `FACTS.md`: `| F# | claim | number/date | source URL | type (primary/press/secondary) |
  confidence (high/med/low) |`. A number used in the script needs a primary source or two independent press
  sources. Mark disputed claims and record both sides (this feeds the script's "play fair" line).
- Note receipts as you go in `RESEARCH.md` → "Receipts we can show" (exact headline text + URL, the video where they
  say it with a timestamp if found, the page with the damning line). This seeds blocks 4 and 5.
- Watch for: dates that differ between outlets (use the primary), currency/units, "reportedly" claims, numbers from
  press releases (attribute them: "it says"), anything about a private person (don't).

## Step 4: The TL;DR (BRIEF.md): the one screen the user reads

```
STATUS: PROPOSED
# <Working title>  ·  mode: case file | investigation  ·  target 75–95 s
**Angle (one line):** <the hidden mechanism as a claim>
**Hypothesis / my view:** <arguable thesis, the line the reel defends> — the other side: <best counter>
**Hook options:** 1) … 2) … 3) …   (contrast in two clauses; name withheld where it helps)
**Framework:** <the device: report findings / the loop / age ladder / scroll investigation / first time–this time …>
**Spine (6–8 bullets, each with a year, $ or count, each → F#):**
**Receipts we can show:** <3–6 strongest, with source>
**Visual world:** <anchor picture, film metaphors, literal b-roll>
**CTA:** <the two-sided question or the action>
**Why now:** <signal numbers>   **Risks:** <legal, thin receipts, saturation>
```
Show the user exactly this in chat (not a link to it), plus the next two runners-up as one line each. Mark the stage
`needs-approval` with `reel.py set <slug> topic needs-approval`. On approval, change line 1 to `STATUS: APPROVED`,
set the stage `done`, log the decision.

## Roadblocks and fixes

| Problem | Fix |
|---|---|
| Wikipedia spike resolves to the wrong article | pass `--wiki "<exact title>"` (the script warns when it auto-resolved) |
| Google News returns 0 | shorten the query to the entity name; the RSS search ANDs every word |
| Only one source for a number | find a second or attribute it in the script ("according to…"); never present it as settled |
| Topic is a person in a legal fight | facts only from filings and rulings; both sides' statements in FACTS.md |
| Everything is saturated | look one level down: the mechanism inside the famous story (alumni loop inside McKinsey) |
| User gives a vague theme ("AI") | return 5 concrete angles that each pass ≥ 14/21, not a definition of AI |
