# binance-heist: who does what (2026-11-06)

Script: 02-script/SCRIPT.md (v3, APPROVED, close A). Beats: 02-script/beats.json. Facts: 01-topic/FACTS.md + research_*.md.
Kino project for the cut: r_A8blU2Y5 (the 31 Oct NK build: NightMap / HeistDrain / Globe / Pipeline / SwarmDiagram pages + NK footage already in the library). Back up its App.tsx and edo/ before the first rebuild.

| Who | Job | Writes | Limits |
|---|---|---|---|
| Kino in-app agent (chat "North Korea hacker pipeline and AI agent swarms") | Section A footage: the heist (news segments: DW, Reuters, CNA, Yahoo Finance, Sky, CoinDesk/CZ, KBS) and the North Korea pipeline (AP computer lab, BBC Kim Il Sung University, 7News doc, DOJ WANTED presser). Watches with lookAtFrames, picks 0.5–2.5 s moments, downloads, imports to bin "binance-heist footage". | 04-visuals/kino-agent-picks.json | ≤ 8 downloads, ≤ 20 tool calls, no timeline edits |
| Claude agent "footage" | Sections B–D footage, locally (broll.py, 0 Kino calls): the swarm (XBOW/DEF CON, HexStrike demo, AIxCC, TaiwanPlus), the fake interview (Marcus Hutchins demo, Silent Push, CBS NK operative), the India paradox (Indian IT offices, job fairs, SOC b-roll). | 04-visuals/raw/, 04-visuals/claude-footage-picks.json, sheets/approval_*.jpg | real clips need the user's approval |
| Claude agent "receipts" | Lift-out page captures (headline.py) + post captures + FBI wanted posters + missing logos. | 05-receipts/pages/, RECEIPTS.md, 04-visuals/logos/ | 0 Kino calls |
| Style agent | Metro caption pack (Metromedia study colours: white, red glow for North Korea, acid green for money; no blue). | kit/kino-template/styles/metro/ | ≤ 2 Kino calls |
| Claude (main) | Voice (placeholder), alignment, shot plan, opening animation (HeistDrain → Binance $6.3B, ten chains), assembly, sound, export, master, QA. | 03-voice, 04-visuals/shotlist.json, 06-cut … | Kino ≤ 25 calls for the reel |
| Kino in-app agent 2 (chat "North Korea hacker pipeline and AI agent swarms (fork)") | Section E: places and texture (Binance office/app, job-interview visuals, Pyongyang night, FBI HQ, trading screens). | 04-visuals/kino-agent2-picks.json | ≤ 5 downloads, ≤ 15 tool calls |
