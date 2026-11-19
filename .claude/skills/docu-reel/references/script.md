# Script — the house narrative formula

Write for the ear at ~3.1 words/s. Short clauses, concrete nouns, numbers and years. Every sentence should give the
editor a picture. Quotes below are short excerpts from the reference reels, for pattern only; write original lines.

## Length
`words ≈ 3.1 × (target seconds − 3 s end hold − insert seconds)`. 75 s with two 2.5 s inserts ≈ 200 words.

## 1. Hook (first sentence, ≤ 6 s, ≤ 22 words)
Pick one:
| Formula | Shape | Reference |
|---|---|---|
| Identity + pop-culture twin | "This is the [most X person] in [world] right now, and he's basically [fictional icon] in real life." | Palantir, Ackman |
| Hidden owner / origin | "[Huge familiar thing] is secretly [owned by / built on / named after] [one person you've never heard of]…" | Thylmann, Shannon, Social Network |
| Famous move + paradox | "[Famous person] did [X], and he might be the most [role] alive, because [contradiction]." | Nikita Bier |
| Everyone says it | Supercut of famous people saying the phrase → "But what does that actually mean?" | First principles |
| Contrarian question | "[Common belief], but no one tells you why." | (your XR script) |
The hook's first image should contradict or literalise the claim (irony open).

## 2. Source line (optional, 5–9 s)
A real line from a film, news broadcast or the subject's own interview that proves the hook. Mark it as an insert line.

## 3. Name reveal (8–11 s)
"His name's [Name]." / "Meet [Name]." alone on a beat. Then one line of who they are.

## 4. Story (the middle 50 %)
- Chronological. Each sentence carries one hard specific: a year ("Back in 2017", "In 2002"), money ("$1.4 billion",
  "a $10,000 donation"), a duration ("for six years straight", "48 days"), a count ("16 billion visits a month").
- Escalate: setup → obstacle → move → result. Use "Until…", "Then…", "So he…" as hinges.
- Name names: companies, people, places. Each becomes a face, logo or receipt on screen.

## 5. Turn / twist (~40–55 %)
"But [subject] is only the side piece." / "And then he did the exact same thing with [X]." / "But here's the part
nobody talks about." The turn gets an impact sound and a slate or step-zoom.

## 6. Key quote (~60–70 %)
The subject's own most extreme line, as an insert. The music drops out under it.

## 7. Payoff + lesson
Zoom out from the person to a principle anyone building in tech can use: "He was never in the [X] business, he was in
the [Y] business." / "While everyone obsesses over [A], [B] was the point."

## 8. Close (last line)
- **Mirrored one-liner (chiasmus)**: "[Group A] built [the thing you use]. [Group B] built [the thing watching you use it]."
- **Callback** to the hook's words with the meaning flipped: "[Country] served the last revolution. This time, we build one."
- **Loop**: end on a clause that runs back into the hook (sponsored/educational pieces).
- Optional brand CTA, one line: "So if you've built something great and nobody's showing up, that's the part we fix." /
  "Book a call now." Keep it after the close, never before.

## script.txt format (input to tools/tts.mjs)
One beat per line (a beat = what one caption phrase / a few shots will carry). Source-audio inserts on their own line:
```
This is the most powerful man in Silicon Valley right now,
and he's basically Tony Stark in real life.
[INSERT receipts/avengers.mp4 5.90-8.00]
His name's Palmer Luckey,
```
The insert file must be an approved receipt (see sourcing.md) with audio kept (`--audio`).

## Instagram caption
Lowercase, 3–6 short lines restating the thesis as an opinion ("i think he hired one of the few people…"), a soft brand
line ("that's the problem we like solving too."), then 2–3 hashtags.

## Fact check (never skip)
Every number, date and quote that appears on screen or in the VO gets a quick source check before voice generation.
List sources in `public/projects/<slug>/FACTS.md`.
