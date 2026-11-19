# Anthropic IPO: the safety company that sold itself — machine log

## 2026-11-19 03:03 · pipeline · NOTE
Reel created: Anthropic IPO: the safety company that sold itself

## 2026-11-19 03:00 · brief (Claude, owner asleep)
- Owner's request (chat, 19 Nov, overnight): "take the writing style of edo… give the anthropic ipo topic… write an edo styled crazy viral script… horizontal video under 60 seconds… can include podcast clips of Dario Amodei… pacing like the top 10 performers we analysed… use the credits and do the job". Follow-up: new, better stock; complex motion graphics with motionmaxxing; real company logos and downloaded images; founder caricature cut-out collages; the picture follows the reference style.
- Reading of the brief: the WRITING is edo (style-bible.md, house-guide.md, study/edo/WRITING.md); the PICTURE follows the @founded references used tonight (docu-reel/founded-reels/STYLE.md) in a horizontal 16:9 frame; the VOICE is the one chosen for edo reels, Artlist "Explore" (Eleven v3), pitch −1.5 st.
- Approval gates (topic, script, clips) are WAIVED for this reel: the owner is asleep and said "you will give feedback… do the job". Every decision is logged here and in the morning notes.
- Music: the edo house bed "darkdimensions" (Artlist, already licensed, %USERPROFILE%/Videos/Kino/feifei-amd/music/darkdimensions.wav), drop style at the pivot. No SFX (owner: Artlist SFX "too bad").
- Kino: free tools only (no fal / reapi).
## 2026-11-19 03:30 · setup
- Kino project "Anthropic IPO - the blob (edo writing, founded look, 16:9)" = Yh8h8tJDym (1920×1080, 24 fps).
- Clips found in our own receipts (transcribed with faster-whisper medium.en, 05-receipts/asr/):
  - Dwarkesh (n1E9IZfvGMA, 2026): "I wrote a doc called the Big Blob of Compute Hypothesis" 127.80–131.24; "how close we are to the end of the exponential" ~57.9–61.8.
  - Bloomberg The Circuit (x2VHFgyawPE, 2026): "we'll probably become the AI company with the most revenue and the most valuation sometime around this time. And indeed, indeed, it has happened." 170.55–180.37; "nothing's happening, nothing's happening… and then zoom, it goes crazy" 151.05–159.69.
- Running frame chosen: the 2017 "Big Blob of Compute" memo → Wall Street pays for the blob (payoff at the close).
- Hero motion graphic prototyped: 3D clay blob (motionmaxxing hero3d, custom displaced icosphere) swallowing supplier chips with a $ count (04-visuals/mm/blob).
## 2026-11-19 04:00–05:30 · research → script → voice → visuals → cut (Claude, gates waived)
- Research: 2 agents. research_ipo.md (claim table, S-1/A-3 primary) and 05-receipts/research_clips.md (15 Dario clips with timestamps).
  Corrections that also touch films 1–2 (owner's scripts): $64B→≥$68.5B at $83; $895.4B→$900.9B; "$17B earned"→revenue; TSMC Partners, Ltd. is TSMC's own entity; "biggest IPO ever" is false (SpaceX $75B, Jun 2026).
- Script: house mode, 139 spoken words + 2 Dario clips; lint 0 FAIL / 3 WARN (length vs target 46 s is fine with the clips counted separately; proper-noun warn is false positives).
- Voice: Artlist Explore (Eleven v3, stab 0.35), 158 credits, 1 take; rubberband −1.5 st; tighten.py max-gap 0.2; atempo 1.07 in assemble.py. Speech 2.97 w/s. "That was twenty seventeen" cut: Dario's own "So in 2017" opens.
- Dialogue track: 03-voice/assemble.py → dialog.wav 58.82 s + timeline.json (words on the reel clock). Clip 2 start moved 170.47→170.545 to drop the tail of "yeah".
- Receipts: sec.gov 403s automated tools; the S-1 sentences were copied as text from a normal browser visit and re-set (Lift-out).
- Motion: 7 motionmaxxing films in 04-visuals/mm (blob, ticker, ipo, rev, loop, share, filing), 24 fps, grain 0.03.
- Cut: 06-cut/storyboard3.py → Kino Yh8h8tJDym App.tsx (24 shots, 30 caption phrases, 1412 f). Local render via engine/tools/kino-founded-render.mjs --size=1920x1080.
- Fixes after the first stills: 60 Minutes logo (zoom 1.32), Bloomberg corner icon (zoom 1.13–1.2), dark caption on the white card, the loop's duplicate "$26 billion" caption hidden.

## 2026-11-19 04:11 · publish · NOTE
status → needs-approval. master in Downloads; owner to review (gates waived overnight)
## 2026-11-19 · second pass (advisor review)
- Flash frames at the blob cuts (shots ran into the next blob segment) fixed by anchoring every motion piece to the reel (ANCHOR table in storyboard3.py); IPO/revenue shots no longer run past their file ends.
- Pace: 24 → 49 shots (reframes on word onsets inside the motion pieces via the kit's new `orx` zoom origin, second angles, a money cutaway in the Bloomberg clip). Critic: 42 cuts detected, median 1.21 s; longest designed hold 2.6 s.
- Ticker ▲ removed (no trade yet). Facts re-checked in the S-1/A myself (825M shares, $70–78, ANT, Class F 50.1%, Class N non-voting, $26.0B placement incl. TSMC Partners Ltd., $900.9B, revenue $41M 2023 / $16,956M Q3 2026).
- Master: -14.0 LUFS, TP -1.4 dB, LRA 2.4. Kino project screenshots match the local render.
