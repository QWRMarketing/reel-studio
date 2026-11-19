# The next PayPal mafia builds in atoms (ANTS) — machine log

## 2026-11-17 09:49 · pipeline · NOTE
Reel created: The next PayPal mafia builds in atoms (ANTS)

## 2026-11-17 · topic (edo-topic-scout)
- Source given by the user: Fifty Years film xbE4_85WS4I ("The Next PayPal Mafia Is Building in Atoms. Meet ANTS."). Transcript saved; speakers pinned from the film's name tags (RESEARCH.md).
- Decision: the film is a VC's recruiting piece → one interested source. Its "24% of private US energy market cap" stat has no method anywhere → dropped. Turbine "300 kW / dinner plate" → dropped (only Arbor's 25 MW is sourced).
- Research: two agents (sonnet) → research_A_lineage.md, research_B_founders-india.md. Claude spot-checked the hook (TechCrunch 2021: "seventh employee at Tesla Motors") and the India beat (Skyroot founders ex-ISRO flatmates; seed from Myntra co-founder Mukesh Bansal, several outlets, amounts conflict → no figure).
- Problems: Paril Jain's Indian origin is not sourced → never said. "All four ANTS trace to PayPal" fails for Neuralink's money → safe wording F9. Musk's "$100M into SpaceX" primary interview not found → no figure.
- Brief written (PROPOSED): frame "experience", twist "the next PayPal mafia is the PayPal mafia", India paradox = Skyroot + the Myntra cheque, close = Gene's medium-hard rule. Waiting for the user.

## 2026-11-17 09:59 · topic · NOTE
status → needs-approval. brief proposed: experience frame, PayPal-grandchildren twist, Skyroot/Myntra India beat

## 2026-11-17 · topic: hook
- User asked "hook 2 or 3 or both?". Added hook 4 = 3 then 2 (opinion first, then "its graduates build batteries, turbines and satellites"); frame becomes "the school"; hook 1 moves to the first proof; "PayPal mafia" held for the twist. Brief still PROPOSED.

## 2026-11-17 · topic APPROVED (inferred) → script (edo-script, house voice)
- User: "I WANT TWO DIFFERENT HOOKS SO i CAN TEST". Read as approval of the brief with an A/B hook test. BRIEF.md → APPROVED (note in file); hook 4 ("school" frame) withdrawn so the body reads the same after either hook.
- Pre-script checks (Claude): Musk's $100M of PayPal money into SpaceX = his own words, TED 2017 (F7, "funded" not "started"); India opened space to private companies 24 Jun 2020, PIB 1633901 (F17, wording "opened space to private companies"); ISRO flatmates quote, Deccan Chronicle 22 Jul 2026 (F10); Gene's degree conflict → VO "barely out of college", "20, no degree" only in his clip (F2).
- Format: founder clips written inline as (( CLIP n · speaker · film time · "words" )): lint and align strip (( )), so the TTS won't speak them and the length check counts voice only. target: 75 = voice seconds; total with ~13 s of clips ≈ 86 s.
- SCRIPT.md = version A (hook 3, "I'll say it… four companies"); SCRIPT_B.md = version B (hook 2, "doesn't build apps… batteries, turbines, satellites"). Body, twist, paradox, close word-identical. beats.json from version A (B differs only in B01–B02).
- Lint: A 201 words ≈ 74 s, B 199 ≈ 74 s, 0 FAIL. WARN proper nouns: real list = Tesla, ANTS, SpaceX, PayPal, India, ISRO, Myntra (7; the rest are false hits). Kept: each carries a beat (ANTS = topic, PayPal = twist, ISRO + Myntra = the India payoff). Anduril/Neuralink kept as logos only.
- Trims: "Then comes the squeeze" → "Then the squeeze"; "one of Myntra's founders" → "a Myntra founder"; "Everyone calls them" → "People call them" (only the film says it); "two men from PayPal" → "two PayPal founders".

## 2026-11-17 10:10 · topic · NOTE
status → done. approved with an A/B hook test (user, 2026-11-17)

## 2026-11-17 10:10 · script · NOTE
status → needs-approval. two versions: A opinion hook, B apps-vs-atoms hook; 0 FAIL
- Review fixes (advisor): "Nobody had ever built one" was false (AC Propulsion's tzero had a lithium-ion pack first) → VO line cut, CLIP 1 now starts at 1:39 so Gene says it himself; "two PayPal founders" reverted to the researched "two men from PayPal"; "His battery company" → "The Tesla kid's battery company" (it followed the Arbor clip); CLIP 2 ends before "critical path" (never explained). Verified: Arbor "if fully fulfilled, represents 200 units" (TechCrunch, read); K2 $500M at $6.8B (Bloomberg/Cooley/GeekWire/Payload, 30 Jul 2026); Musk's $100M quote venue not confirmed → label "in his own words". Re-lint: A 199 words ≈ 74 s, B 197 ≈ 73 s, 0 FAIL, 1 WARN (names, kept). beats.json visual/type to fill after the user's yes.

## 2026-11-17 10:14 · script · NOTE
status → running. approved by the user (both versions); filling beats.json

## 2026-11-17 · script approved → voice (edo-voiceover) → storyboard
- User: "Approve both". SCRIPT.md + SCRIPT_B.md → STATUS: APPROVED. beats.json visual/type filled for A and version-B (24 beats each).
- Voice: a fal "Chris" placeholder was started first (~$0.15); the user then said "use artlist please" → kept only as reference in 03-voice/fal-chris/.
- Artlist voice "Explore" (the user's earlier pick for the real voice, per binance-heist LOG), Eleven v3, English, American, stability 0.4. Six generations (hook A, hook B, body split at the three founder-clip points) = 251 credits (3,761 → ~3,510).
- Problem: the voice read slow (≈2.5 w/s without clips; Explore has no speed setting). Fix (same filter on every piece, so the body is identical in A and B): pauses capped at 0.18 s (−36 dB catches breaths; hooks 0.08 s) + atempo 1.10 (pitch kept). Result: A 84.9 s, B 85.7 s total; speech-only pace A 2.93 w/s, B 2.87 w/s (align.py prints 2.3 because it counts the clip holes as silence). Hook A gap-free; hook B 0.38 s after "apps." (a beat between the two contrast clauses, kept). ASR variants only (kid's/kids', cheque/check, "$300 million" absorbing "dollars" → interpolated).
- Founder clips are silent holes in vo.wav at their exact film lengths (word-timed captions): CLIP1 1:39.65–1:48.45 (8.8 s), CLIP2 3:59.95–4:04.15 (4.2 s), CLIP3 7:23.45–7:25.35 (1.9 s). Hole times per version in 03-voice/clips.json.
- 04-visuals/STORYBOARD.md written (line → picture, version A times; B = +0.79 s after the hook). Waiting for the user's approval before any sourcing.

## 2026-11-17 10:27 · script · NOTE
status → done. approved, beats filled

## 2026-11-17 10:27 · voice · NOTE
status → done. Artlist Explore, A 84.9 s / B 85.7 s, 2.9 w/s speech-only

## 2026-11-17 10:27 · visuals · NOTE
status → needs-approval. storyboard written
