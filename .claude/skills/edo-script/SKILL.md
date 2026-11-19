---
name: edo-script
description: Stage 2 of the edo reel machine. Writes or rewrites a faceless voice-over script in the @edo.growth voice from an approved brief and FACTS.md. It covers the hypothesis and opinion, the framework device (their-own-format, the loop, scroll investigation…), the personal layer (I / you, one dry aside, playing fair), hook, pivot, evidence run, irony turn and the two-sided CTA, at 2.7–3.1 words/s. It also writes beats.json with what each line should show and which type device it gets. Use for "write the script", "make it sound like edo", "tighten this", "better hook", "new CTA", or when a draft needs to fit the edo shape.
---

# edo script

Reads `01-topic/BRIEF.md` (must say `STATUS: APPROVED`) and `01-topic/FACTS.md`. Writes `02-script/SCRIPT.md`,
`beats.json`, `lint.txt`. Ground truth: `edo-shared/style-bible.md` §2 and `references/frameworks.md`.
Who does what: **Claude** writes (all of it); the **linter** measures; **Kino** is not used; the **user** approves.

## Process

1. **Write the close first.** Take the brief's hypothesis and its best counter and write the final line: a two-sided
   question ("So is X <thesis> or <counter>?"), a test the viewer can do now, or (rarely) a share prompt. The whole
   script argues toward that line.
2. **Pick the framework** (`references/frameworks.md` → "Picking one"). Announce it inside the first ~30 % of the
   script, in the subject's own vocabulary when possible.
3. **Write the hook** (3 options, then pick): two clauses in contrast, ≤ 22 words in the first sentence, the name
   withheld when the fact is strong enough ("This guy…", "One company…", "a consulting firm…"). Options to try:
   opinion-first ("I'll say it. …"), their-own-words irony, looks-vs-reality, numeric paradox, a named theory "getting
   real". No superlative without a fact behind it, no question as the very first line unless it twists a known phrase.
4. **Reveal + thesis by ~8 s**: "That's <name>, and <arguable claim>." / "His name is <name>, and <escalation>."
5. **Evidence run**: one fact per sentence, each with a year, a $ figure, a count or a named company, each tagged
   `{F#}`. Order for escalation (smallest → most damning). Lists become runs of names. Keep sentences 9–21 words.
6. **Pivot**: 3–7 words on its own line ("And this is where it gets crazy." / "That's when it hits you." / "But
   nobody calls it pushed out."). It gets the black slate.
7. **Personal layer**, by the rules in the style bible: the opinion said plainly once; "you" for systems and
   experiences, "I" for your own digging; one dry aside (two at most); one "play fair" line with the other side's
   statement.
8. **Turn**: pay the hook back with the biggest number or the reversal, ideally echoing a hook word.
9. **Read it aloud at 2.95 words/s.** Target 64–95 s for case files, up to ~110 s for investigations that earn it
   (the 7.5M reel is 108 s and has no slack). Cut adjectives before facts.
10. **Lint**, fix, and write the beats skeleton:
    ```bash
    .venv/Scripts/python.exe -I ".claude/skills/edo-script/scripts/lint_script.py" "<reel>/02-script/SCRIPT.md" --beats > "<reel>/02-script/lint.txt"
    ```
    Zero FAIL is required. A WARN is fine with a reason in LOG.md.
11. **Fill beats.json** (`visual` and `type` per line, see below), then show the user the script as plain text, the
    lint summary in one line, and the 3 hook options. Set the stage `needs-approval`. On approval write
    `STATUS: APPROVED` as line 1.

## SCRIPT.md format
```
STATUS: DRAFT
mode: investigation        (case | investigation; it sets the pacing band later)
[hook] …  {F1}
[reveal] …
[framework] …
[evidence] …  {F3,F4}
[pivot] …
[turn] …
[cta] …
```
One sentence per line. Voice directions go in `(( … ))` (e.g. `((beat))`, `((dry))`) and are not spoken.
Numbers are written as they should be said ("$14,810", "about 800,000", "one in 100").

## beats.json: what each line should show (the hand-off to visuals, receipts and type)
For every line set:
- `visual.mode`: `receipt` (the fact's proof on screen; the headline/filing/post), `literal` (the person/place named),
  `metaphor-film` (a famous film/TV/meme beat that says the feeling), `archival`, `ui` (a platform or website as the
  viewer sees it), `stock` (literal b-roll: pills, phones, servers), `logo`, `slate` (pivot), `photo`.
- `visual.want`: one concrete sentence a picture researcher can act on ("the DOJ press release headline about the
  $650M settlement, 'Senior Partner Charged' visible"), never "something about money".
- `type.kind`: `money` (a count-up: value, from ≈ 85 %, unit), `count`, `year`, `title` (coined caps: "UP OR OUT",
  "FINDING"), `strike` (word struck through, then its replacement), `logo` (white wordmark), `pivot`, or `none`.
Rules of thumb: every `$` figure is a money count unless two land within 3 s; the framework's section labels become
`title` cards ("FINDING" ×3); the anchor picture is the reveal shot and the CTA shot.

## House mode: QWR / HUMBL page reels (the default since 2026-11-06)
Follow `edo-shared/house-guide.md`, phases 2–4: find the story, write it, then self-edit. Put `voice: house` and
`target: <s>` in the SCRIPT.md header, and the linter runs the house check.

In short:
- An Indian 20–35 audience, sound off: one idea per line, plain words, about 4 names and one villain.
- Sources go on screen as `[label: …]`, never spoken.
- The shape is hook → how it works → twist → paradox → (our turn) → close.
- Personality stays edo's: one plainly said first-person opinion line ("I'll say it."), one dry aside, and "you"
  where the viewer stands in the story.

The user's words: "don't take everything [from the brief]… when edo says first person it makes the opinion strong."
Signposts like "Here's the twist" are optional; edo's "And this is where it gets crazy" is just as good.

## Context mode (the user hands over context, a draft from another tool, facts, a logic chain)
This is how reels arrive since reel 2 (user, 2026-11-06: "I give you the context, you write it edo style"). It runs
together with house mode above.
1. **Keep their logic chain and their best lines**; the structure and the voice are ours. Save the paste to
   `01-topic/CONTEXT.md` and list every factual claim in it.
2. **Verify every claim before writing** (edo-topic-scout step 3; for 10+ claims run 2–3 research agents in parallel,
   one per cluster, each writing a claim table with verdicts and safe wordings to `01-topic/research_*.md`). Merge into
   FACTS.md. A claim that is only defector testimony or a vendor forecast gets an on-screen attribution.
3. **The house shape, edo's personality** (house-guide.md phase 3).
   - Keep the how → twist → paradox structure, but the signpost words are optional.
   - Short lines, one idea each.
   - One first-person opinion said plainly, and one dry aside.
   - Use fragment chains ("Trained. Unemployed. Armed.") at most once, where they hit hardest.
   - Note: the first humbl-framework draft read as formulaic, and the first edo draft (three-question interview, 16
     names, sources in the voice) read as too complex. The house guide is the middle.
4. **Technical beats must be specific.** When the story has a mechanism (an AI-agent attack, a scheme), show the actual
   workflow step by step with a real, sourced example, not a vague "it got easy".
5. **The ending is the product.** Write 5 closes before anything else, score them (does it pay back the hook word,
   reframe the whole story, name something concrete on both sides, and give a reason to comment or send?), and show
   the user the best 2. A close that only restates the thesis scores 5/10.
6. Deliver: the script as plain text, 3 hook options, the 2 closes, the fact check in one table (claim → verdict →
   source), and what was cut.

## Rewrite mode (user pastes a draft)
Keep their facts and order where possible; restructure into the shape; flag every number that has no source with
`{F?}` and list them for the scout; give the 3 hook options; show a before/after of the close.

## Roadblocks
| Problem | Fix |
|---|---|
| Too long (> 330 words) | cut the softest evidence line, merge two story lines, drop adjectives; never cut the turn or the close |
| Thesis feels unfair | add the play-fair line with the subject's own statement; soften "is" → "might be" |
| Hook needs context to land | move context to the reveal; the hook only has to make them stay 3 more seconds |
| Facts are disputed | say who says it ("according to the DOJ…"); put both sides in FACTS.md |
| No natural framework | use the paradox or the first-person count; never force "Finding number one" onto a non-format subject |
