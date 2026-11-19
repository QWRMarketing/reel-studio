# The AI bubble — machine log

## 2026-11-06 12:03 · pipeline · NOTE
Reel created: The AI bubble

## 2026-11-06 12:03 · topic · NOTE
status → running. theme from user: AI bubble, market decline, chip shortage

## 2026-11-06 12:12 · topic · DECISION
User rejected the money-loop and power-bill angles as overdone ('everyone knows this'). Proposed two fresh mechanisms (memory makers; the six-year GPU). User chose MEMORY MAKERS: three companies make almost all DRAM, were convicted of price fixing in 2005-06, and now AI has made RAM ~5x pricier. Framework: first time / this time. Six-year GPU kept as a possible next reel (research_gpu_life.md).

## 2026-11-06 12:22 · script · WAIVER
lint WARNs accepted: hook contrast spans two sentences (like edo's PayPal hook); hook block 8.1 s vs 8 s guide. 309 words ≈ 105 s, within the investigation band (the 7.5M reel was 328 words / 108 s).

## 2026-11-06 12:23 · topic · NOTE
status → needs-approval. BRIEF.md: the memory makers

## 2026-11-06 12:23 · script · NOTE
status → needs-approval. draft v2, 309 words, lint 0 FAIL

## 2026-11-06 12:33 · topic · NOTE
status → done. approved: the memory makers

## 2026-11-06 12:33 · script · NOTE
status → done. approved: draft v2 (309 words), hook option 1

## 2026-11-06 12:33 · script · DECISION
User approved the script as written (draft v2, hook 1). Before recording: verify the Kospi weight (F25) and re-check retail RAM prices (F14, F15).

## 2026-11-06 12:33 · script · FIX
F25 verified as an estimate: 50.0% of Kospi (KRX data via BigGo, late Oct 2026), may slip below 50% after the selloff. Approved line hedged: 'half the stock market' → 'about half the stock market'.

## 2026-11-06 12:42 · script · NOTE
status → needs-approval. v3: edo personality + hook/length/send fixes; 290 words ≈ 93–98 s; lint 0 FAIL 0 WARN; v2 kept

## 2026-11-06 12:42 · script · DECISION
v3 written on user's request ('write the way edo writes, add his personality'): viewer-first hook ('Your next phone costs more because of three companies'), plain opinion ('this shortage might be the best thing that ever happened to them'), first-person digging ('I went through the old Justice Department files'), their own words + one dry aside ('larger, strategic customers.' / 'That's not you.'), fair-play line, two-sided close + send line. Cut: Korea line (length). Fixed my own claim: PS5 → Switch (Sony didn't cite memory).

## 2026-11-06 12:42 · voice · NOTE
edo voice print (3 reels, speech-only): male, F0 median 119–148 Hz, range 11–14 semitones p10–p90, centroid ~1500 Hz, 2.75–3.12 w/s. Artlist 'Gloom' (used in the Fei-Fei edo build) is FEMALE: not a match. Ranked 37 Artlist American adult male voices against the print: Explore (closest), Mentor, Chipper, Mark - Natural Conversations; previews + edo clips in 03-voice/voice-candidates/. Full v3 VO quote: 326 credits; balance 39 (Max Pro, renews 7 Nov 2026 to 7,500).

## 2026-11-06 12:42 · visuals · NOTE
Artlist stock project 'memory-makers' (docu-reel engine): L1–L10 reused from semiconductors/chip-race and ingested (0 downloads); M1–M12 new needs with search links, to be picked and downloaded by hand (licence). Ingest conforms to 1920x1080 25 fps: re-conform to 1440x1080 30 fps for the cut.

## 2026-11-06 12:44 · script · NOTE
status → done. approved: v3 (290 words, edo personality + 3 fixes)

## 2026-11-06 12:44 · script · DECISION
User approved v3. VO-read.md updated to v3; VO-text-v3.txt is the exact TTS text. Next: voice (record, or Artlist voice after credits renew 7 Nov: 326 credits).

## 2026-11-06 12:48 · voice · NOTE
status → running. voice: Explore (Artlist, Eleven v3), stability 0.35, post pitch -1.5 st; full take waits for credit renewal 7 Nov

## 2026-11-06 12:48 · voice · DECISION
User chose Explore. Hook test (24 credits, from the 39 expiring today): 3.10 w/s (edo 2.75-3.12), all words correct, pitch 160 Hz (edo 119-148), range 10.6 st, 0.44 s gap between hook lines (tighten in align). Post pitch -1.5 st → 143 Hz, 11.5 st: inside edo's print. Settings saved in 03-voice/voice.json. Full take: 326 credits, after renewal (7 Nov). Skill updated: edo-voiceover Route B (Artlist) + scripts/voice_match.py.

## 2026-11-06 13:05 · voice · NOTE
status → done. placeholder: fal Eleven v3 'Chris' (stab 0.3), tightened to 98 s / 3.02 w/s; swap for Artlist Explore later

## 2026-11-06 13:09 · receipts · DECISION
User approved real clips C01 (Wolf of Wall Street office, 2 s), C02 (Goodfellas witness stand), C03a (Bloomberg 6 Nov circuit breaker). Rejected C03b (KBS). User accepted the Artlist licence risk: Claude clicks Download in the user's Chrome.

## 2026-11-06 visuals: Artlist M picks (Claude, Chrome clicks approved by the user)
- Picked and downloaded 11 HD clips (quota 11/100 today), ingested to docu-reel project memory-makers, conformed to 04-visuals/approved/stock_M#.mp4 (1920x1080, 30 fps, x264 crf 18).
- M1 motherboard chip macro 6107532 · M2 couple in phone store 752117 · M3 bill counter 382638 · M4 retro office PC 6006859 · M5 prison corridor (orange jumpsuit) 6015297 · M6 CGI "GPU" board 6422456 · M7 server patch panel 6635474 · M9 judge + gavel 6423606 · M10 red line chart on black 6589490 · M11 handshake close-up (no faces) 6366372 · M12 rotary phone, dark 6404998.
- M8 (laptop price in store) not sourced; M2 covers the store beat. Gate: M10 "blurry" is a false positive (thin red line on black); M11 soft bokeh, OK in motion; M6 has the word GPU on the chip (fits the HBM line). Contact sheet: 04-visuals/sheets/artlist_M.jpg.
- Kino build runs in parallel (subagent) with stand-ins tagged "swap": "M#".

## 2026-11-06 13:31 · cut · NOTE
Kino calls this build (10/10 budget): getCurrentKinoContext, getPeerRequest, setCompositionSettings (project was 3840x2160, now 1440x1080), addMediaToKino x3 (24 files; 2 SFX; 11 M clips), projectScreenshot x4 (1 failed on a JSX parse error). mountDir C:/Users/Asus/Documents/KinoProjects/0XkGPTcroc.

## 2026-11-06 13:31 · visuals · NOTE
Kino in-app agent footage job (peer 0c495411) did not deliver: state 'uncertain', the turn was not found on this desktop; no kino-agent-picks.json. Built without it.

## 2026-11-06 13:31 · visuals · DECISION
Shot plan v1 = 04-visuals/assign_v1.py (76 shots, cuts on word onsets with 80 ms lead; old plan_shots list kept as shotlist.plan_shots.json). 12 Lift-outs (R01 twice: 'Plead Guilty' in the hook, '$300 Million' in B07; long page sentences trimmed to exact substrings for R02/R04/R10/R11). $185M now a count over the M3 bill counter (its display reaches 185). 34 shots swapped to M clips via apply_swaps.py; the 2 M8 shots use M2 (not sourced). L10 unused (gate FAIL). Gate: C02 'blurry' and L5/L6/C03 'text' are false positives (dark film frame, wafer/PCB patterns, news board).

## 2026-11-06 13:31 · cut · FIX
build_kino.mjs: Sequence/Stat/audio names are now JSX expressions (name={"..."}); a spoken line with quote marks ("managing its product mix") broke App.tsx (JSX attribute strings have no backslash escapes).

## 2026-11-06 13:31 · cut · FIX
Review fixes: C03 Bloomberg cropped to the board + KOSPI HALTED banner, dim 0.3 (subtitle sat on the anchor); Goodfellas shots keep the frame and move the subtitle to 82% (capLow) so it clears Henry Hill's face. Receipt chips: filled missing dates R01/R02/R04/R10 from RECEIPTS.md.

## 2026-11-06 13:31 · sound · FIX
plan_sound.py: the slam now lands on the first word after the whole pivot line (it used the slate shot's end; here the slate is followed by the M12 phone on 'pick up the phone', so it slammed mid-line).

## 2026-11-06 13:31 · visuals · NOTE
status → done. 76 shots assigned; 34 on Artlist M clips; M8 -> M2

## 2026-11-06 13:31 · receipts · NOTE
status → done. R01-R11 as Lift-outs (12), C01-C03 placed

## 2026-11-06 13:31 · captions · NOTE
status → done. phrases.py on the v1 shotlist; 15 type events (logos, counts, 1999, $185M, $0, CRUCIAL); 9 subtitles moved to 82%

## 2026-11-06 13:31 · cut · NOTE
status → needs-approval. first cut in Kino 0XkGPTcroc: 76 shots, 46.4 cuts/min (band 47-70), median 1.1 s (Lift-out holds); 0 placeholders

## 2026-11-06 13:31 · sound · NOTE
status → needs-approval. bed darkdimensions (default, not user-picked), drop under the pivot, slam on 'AI runs', 24 hits; SOUND.md

## 2026-11-06 13:31 · mix · NOTE
status → running. offline mix done (mixsim.wav, fore 0.251, master gain +12.7 dB); audio in the timeline; export not started

## 2026-11-06 cut v1 review + export (Claude)
- Reviewed footage_v1.jpg: the store couple (M2) was in 6 shots. S045 → L6 dark board; S048 "That's not you." → M2 tight on the shopper's face (one person); S054 "your next phone" → M2 tight on the phone in her hands. Added "swapCrop" (assign_v1.py passes it, apply_swaps.py applies it to the real clip). Rebuilt App.tsx (0 calls).
- The faint mono text behind "−17%" in sheet_v1c (1:30.2) is Kino's loading label for S072 (M10 still processing at screenshot time), not a render element.
- Kino call 11 for this reel: exportVideo → 08-post/export/ai-bubble_raw_v1.mp4 (task b6af1204…, 97.07 s). Watching the folder, no polling.
- Sound bed (Dark Dimensions) was picked by the build agent and is not yet approved by the user.

## 2026-11-06 export v1 + master (Claude)
- Kino export landed: 08-post/export/ai-bubble_raw_v1.mp4 (1440x1080, 30 fps, 97.07 s). master.py → ai-bubble_v1.mp4: -13.9 LUFS, TP -1.9 dBTP, PASS.
- final_qa: 2 FAIL. (1) "stray black" 89.37–89.93 s is the M10 red line chart on black under the −17 % card (dark by design; check by eye). (2) "receipts approved" fails on RECEIPTS.md having no status rows (QA quirk, not a missing approval).
- The user has since rejected this script and the old kit look (fonts, single motion style, Artlist-heavy footage). v1 stays as a reference; next reel = binance-heist with the editorial pack and real footage.
