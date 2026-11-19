# Pick a side (Binance heist) — machine log

## 2026-11-06 14:13 · pipeline · NOTE
Reel created: Pick a side (Binance heist)

## 2026-11-06 · topic-scout · research B (agentic AI)
Wrote 01-topic/research_B_agents.md (claim table, 7-step workflow, receipts, footage leads).
Problems found: Dream never named Taiwan, no RCE, nuclear agency only scanned; HexStrike/Citrix = dark-web claims;
Cairn 54/54 self-reported (3rd place); "Claude Code" = harness running DeepSeek; $50 = per successful hack (Reuters),
NorForge says ~$5/task; Cummins only "investigating"; GTG-2002 ransoms "exceeded" $500K (not "up to");
"team of twenty" / "ten years of skill" unsupported. Gambit (Strix+Cairn+Hermes, $25.46/target) is a separate campaign.

## 2026-11-06 · topic-scout (research A) · NOTE
Wrote 01-topic/research_A_binance_nk.md (claim table, pipeline verdicts, receipts, footage leads).
Corrections to the brief: the hack was 29 Oct 2026, not ~4 Nov. Entry was three engineers over ~4 months (June
Homebrew, Sept fake interview, 20 Oct internal AI tool), not one laptop. Frozen is ~$2.7–2.85B; Ripple's "$200M" is
unverified (only 40.5M RLUSD on-chain). "Biggest theft of any kind" is Elliptic's claim. Mirim "1,300 hackers" has one
secondary source: drop it. "$300K" is a best case. "90% withheld" is an FBI/MSMT estimate.
Problems: fbi.gov, The Diplomat and the ATP PDF block bots (wording via press); the Reuters 6 Nov original URL was not found.

## 2026-11-06 14:34 · topic · NOTE
status → done.

## 2026-11-06 14:34 · script · NOTE
status → needs-approval.

## 2026-11-06 topic + script draft (Claude)
- Topic from the user's context pack (CONTEXT.md). 3 research agents verified it (research_A_binance_nk, research_B_agents, research_C_jobs) → FACTS.md F1–F18.
- Corrections vs the user's drafts: hack was Thu 29 Oct (not "two days ago"); entry was a fake job interview + Binance's internal AI tool (3 engineers over months, not one laptop); frozen ≈ $2.85B ("almost 3B"), Ripple $200M disputed; 8,400 = South Korea's estimate; $300K is a ceiling; Mirim "1,300", India "1.07M", "worst since 1989" unsupported → dropped; ISC2 4.8M is not job openings and was dropped in 2025 → not used.
- Agents section rebuilt on Anthropic GTG-1002 (fake cybersecurity-firm job = the jailbreak; boss agent splits innocent-looking tasks), Taiwan/Dream (8 agents, 21 systems, best odds) and Reuters/NorForge (100+ sites, ~$50 each). Jobs section: Stanford Aug 2026 (19 %, reduced hiring) + joint advisory CSA-260918 (fake recruiters, 30,000+ devices).
- Framework: their own format = a job interview (3 questions). SCRIPT.md v1: 289 words ≈ 98 s, lint 0 FAIL / 1 WARN (hook block 9.2 s: two shocks, kept). Stage script → needs-approval.

## 2026-11-06 script v2 (house voice) (Claude)
- The user found v1 too complex (16 names, sources spoken, three-question device, Chinese hackers as a second villain) and pasted a house writing guide; they also said keep edo's first-person opinion. Wrote that blend as edo-shared/house-guide.md (research → story → write → self-edit → footage), pointed edo-topic-scout / edo-script / edo-visual-hunt to it, and added a `voice: house` check to lint_script.py.
- v1 kept as SCRIPT.v1-edo.md. v2: 259 words ≈ 96 s at 2.7 w/s, 4 names (Binance, FBI, North Korea, India), one villain, frame "a job", 2 first-person lines, 8 on-screen labels, swap list under the script. Lint 0 FAIL, 1 WARN (6 s over the 90 s target).

## 2026-11-06 script v3 + style redirect (Claude)
- User: v2 "not telling the Binance story fully" → v3 tells the heist in order from Binance's 3 Nov report (June fake download → Sept interview + coding test → Oct internal AI tool → the night: script in the signing system, no key stolen, wallet drained for hours after withdrawals stopped → FBI names North Korea, NK calls it absurd). 296 words ≈ 110 s at 2.7 (≈ 99 s at a 3.0 voice). v2 kept as SCRIPT.v2.md.
- User: the "best employer in tech" close is "very bad" (flatters the villain, vague "we") → close A: "So if a stranger sends you a coding test, open it like it came from North Korea. That's how 6.3 billion dollars walked out of Binance." B and C in the swap list.
- User rejected the HUMBL caption/motion look after seeing it in Kino → style agent porting the Metromedia captions of the GTA world-models video (docu-reel engine Captions.tsx) as kit/kino-template/styles/metro (default); editorial/HUMBL stays selectable.

## 2026-11-06 14:57 · script · NOTE
status → done.

## 2026-11-06 15:08 · voice · NOTE
status → done.

## 2026-11-06 voice (Claude)
- Placeholder VO: fal Eleven v3 "Chris", stability 0.3 (same as memory-makers), text = 02-script/VO-text.txt (296 words). Raw 110.0 s → tighten.py (max gap 0.32 s, breath 0.5 s) → re-aligned. Swap for the chosen voice later (Artlist Explore after credits renew, or the user's own recording).
- align.py and lint_script.py now skip the house header (voice/target) and [label: …] cards (they were being counted as spoken words).
- Split of work: TASKS.md (Kino agent = heist + NK footage; Claude agents = swarm/interview/India footage and receipts; style agent = metro captions).
- Opening: 06-cut/pages.tsx (copy of the r_A8blU2Y5 NK pages) + BinanceDrain (ten hot wallets drain into North Korea, +20:00 MIN clock, $6.3B counts up in acid green, NORTH KOREA red glow). r_A8blU2Y5 App.tsx + edo/ backed up to 06-cut/backup_r_A8blU2Y5/.
- 2026-11-06: TeX Gyre Heros Bold installed per-user (user approved): %LOCALAPPDATA%\Microsoft\Windows\Fonts\texgyreheros-bold.otf + HKCU Fonts entry. Kino picks it up after a restart of the Kino app. Palette: user asked for Pantone Super Sonic #326EE7 / Ethereal Green #FAF9E5 / Surf the Web #0C0E84 instead of acid green + red; style agent rendering 2 mappings (palette_preview.jpg).

## 2026-11-06 15:15 · receipts · NOTE
Captured 14 page receipts + 2 stills locally (headline.py, PyMuPDF; 0 Kino calls) → 05-receipts/pages/R01–R16, table in
05-receipts/RECEIPTS.md, numbered in script order. All PNGs opened and checked (no banners, boxes on the right words).
- Live pages loaded fine, including fbi.gov (no BleepingComputer fallback needed) and both FBI wanted posters (PDF).
- IC3 CSA-260918 p.1 rendered with PyMuPDF (no pdftoppm on this machine); boxes from the PDF text layer.
- Fixes: Binance "internal AI tool" first matched the summary's "internal AI tool**ing**" → boxed the 20 Oct line
  ("used an internal AI tool to gain control") instead. TRM's nav header (absolute, not fixed) covered the date and
  BNN's empty video player was a black block: re-shot with extra CSS (headline.py has no --css option yet). CNBC/FBI
  sentences picked up nav text → set to the headline; noted in each JSON.
- Extra R03 (June tampered Homebrew download): the [label: Binance report] card sits on that line.
- Wanted posters (Park Jin Hyok, Rim Jong Hyok) are NOT Binance suspects (Lazarus/Sony-WannaCry; Andariel/Maui):
  illustrative only, need the user's OK.
- Circle logo: no Wikidata P154 and the Commons fallback picks ABC's logo → used Circle's official brand kit
  (Circle.png + "Circle (on dark).png"); sheet.jpg rebuilt. Found: the existing FBI logo is the "Today's FBI" TV logo,
  not the seal: needs replacing.

## 2026-11-06 15:18 · receipts · NOTE
FBI logo replaced with the real seal (Commons "Seal of the Federal Bureau of Investigation.svg", PD; sheet.jpg rebuilt); headline.py gained --hide "<selector>" and a new scripts/pdf_page.py renders PDF receipts (both reproduce R02/R14 pixel-for-pixel).
- 15:22 Kino: job 1 (heist + NK) state 'delivered', last background step 'check in/out frames for remaining picks, incl. library clip r3'; no picks file yet. Job 2 sent to the fork chat (places & texture, request a965d52e). 10-minute progress updates scheduled (session cron, local checks; Kino API only every ~20 min). kino.py now prints UTF-8. Kino calls used for this reel so far: listPeerChats 1, sendPeerRequest 2, getPeerRequest 2, getChatMessages 2 = 7.

## 2026-11-06 footage B–D (Claude agent "footage", 0 Kino calls)
- Sourced locally with broll.py (search → sheet → get) + asset_gate.py: 20 real clips in 04-visuals/raw/ (B 8, C 6, D 6), all 1920x1080 30 fps, 1.4–3.6 s, each one shot (scene-cut check; 6 clips trimmed before an internal cut). Picks + in/out + crop notes: 04-visuals/claude-footage-picks.json. Approval sheets: sheets/approval_B.jpg, approval_C.jpg, approval_D.jpg (gate sheets gate_B/C/D.jpg). Nothing approved yet.
- B swarm: 60 Minutes (Anthropic GTG-1002 report cover, Claude Code terminal, Overtime terminal), XBOW official demos (traffic log, findings card, exploit trace), DARPA AIxCC finals visualiser (crop out speaker PiP), TaiwanPlus server room.
- C fake interview: Silent Push DPRK job ad (crop to top half: the ad shows a scammer phone number + Telegram handle), Marcus Hutchins (recruiter chat, fake test repo README, base64 'API key' decode), CBS News call with the suspected NK operative (2 shots).
- D India: Bloomberg TV Bengaluru doc (aerial, Wipro gate, youth on phones; 'Wall St Week' bug bottom-left → crop), C-DAC CSoC (official), OfficeChai HCL walk-in queue (2016, 720p phone), IIT Patna placement waiting room (720p; UG/BBA students, not strictly engineers).
- Problems: Indian news channels (Mint, NDTV Profit, India Today, Reuters podcast) had no clean frames (anchors, lower thirds, burned subtitles, sponsor overlays). No usable Hyderabad footage (vlogs only). HexStrike demo = tiny low-contrast desktop UI, not used; XBOW DEF CON 33 talk skipped for XBOW's own channel. Lead not used (different incident): CBS "How a 'swarm' of AI agents hacked Hugging Face" https://www.youtube.com/watch?v=RA0m6kcX6sc and Reuters https://www.youtube.com/watch?v=hE-4RXFVREk.
- 15:26 User picked caption accents A3 + A6 (enemy name muted red #D8141C with glow; tiny caps kickers STOLEN / THE THIEF over the XL words); layouts automatic (style agent). Kino job 1 done (18 picks); job 2 re-sent as cfb9a6ea…, still queued. Claude footage: 20 picks. Approval sheets A–D sent; awaiting the user's footage approval.
- 15:30 Kino job 2 (places & texture) cancelled: still queued after the restart; footage is covered by the 38 approved clips + the motion pages. Clean-frame rule added (visual-hunt SKILL.md, kino-instructions.md brief text, asset_gate clutter score + 3-face flag). Assembly agent building cut v1 in r_A8blU2Y5; style agent building the 8 metro motion moments + TileShot.

## 2026-11-06 15:39 · visuals · NOTE
status → done.

## 2026-11-06 15:39 · receipts · NOTE
status → done.

## 2026-11-06 15:39 · captions · NOTE
status → done.

## 2026-11-06 15:39 · cut · NOTE
status → needs-approval.

## 2026-11-06 15:39 · sound · NOTE
status → needs-approval.

## 2026-11-06 cut v1 built in Kino r_A8blU2Y5 (assembly track)
- Shot plan: 04-visuals/assign_bh.py → shotlist.json, 62 shots (37.6 cuts/min, median 1.5 s: Lift-outs hold; motion pages will add cuts). Sources: 16 Kino-library picks (registered as kino/<mediaId>), 17 Claude clips, 13 Lift-outs (R01–R07, R09–R14; long sentences trimmed to exact page clauses), 1 report page still (R03), 3 reel pages (BinanceDrain open + close, NightMap), 1 pivot slate. A02 dropped (R02 covers it). R08 (SCMP) and C3 (interviewers' faces) unused.
- Clean-frame rule: every footage shot cropped to one subject (sheets/crops_v1.jpg, asset_gate clutter). TILE (TileShot later): S037 kids at a CRT, S047 Bengaluru aerial (0.72), S051 HCL queue, S053 Silent Push ad. gfxPending slots with stand-ins: HeistTimeline S008/S014/S018, SignedPrint S023/S024, SwarmNodes S039–S043, PriceTag S046, SplitBar S049/S050, MultiplyLaptops S058, CrackClose S062.
- Opening: 06-cut/pages.tsx BinanceDrain now takes thief (false = "?" / UNKNOWN WALLET until the FBI line; the close loops back with North Korea named) and a STOLEN kicker; count in white (metro white palette). build_kino.mjs: shot gfx.file → reel page files copied to <mount>/reel/, per-shot "quiet": true hides captions, palette "white" allowed.
- Kino screenshots (5 calls total: import, context, 2× screenshot sheet, SFX import): drain, Lift-outs, Teng crop, NightMap red "North … Korea.", pivot, close drain all render. Fixes from them: captions moved low on Kim Jong Un (S032) and the FBI poster (S060).
- Sound offline: plan_sound (Dark Dimensions bed, drop at the pivot, 15 hits) + mix (fore 0.251, master +13.1 dB). Cue sheet 08-post/SOUND.md needs the user's OK. Not exported.
- 15:40 Cut v1 built in Kino r_A8blU2Y5 (assembly agent): 97.4 s, 62 shots (16 Kino-library, 17 Claude clips, 13 Lift-outs, 1 report still, BinanceDrain open + close, NightMap, pivot), 37.6 cuts/min; 5 Kino calls. TILE: S037, S047, S051, S053. gfxPending: HeistTimeline S008/S014/S018, SignedPrint S023/S024, SwarmNodes S039–S043, PriceTag S046, SplitBar S049/S050, MultiplyLaptops S058, CrackClose S062. Screens: 06-cut/shots/v1_sheet1/2.jpg. Open issues: FBI poster caption over the face (moved low, unchecked), XBOW code slam unreadable (stand-in), THE THIEF tiny over NightMap. Music bed Dark Dimensions + 15 hits awaiting user OK.
- 15:44 User on cut v1: stock out of context ('whoever chose those stock videos'), text looks bad in the video → switch captions back to the edo text (ai-bubble style). Root cause: footage sourced by section/topic, not line by line. Wrote 04-visuals/STORYBOARD.md (33 lines → receipt / real / UI recreation / built graphic / 1 film beat) for approval before re-sourcing; style agent told to make --style edo build and restyle motion pieces to the edo look.
- 15:46 Storyboard v2 approved by the user ('I agree… you have most of the stock footage'); film beat (Ocean's Eleven) not yet approved → left out. In-between explainer motion via the motionmaxxing skill: shared spec 04-visuals/motion/SPEC.md; 3 agents building 12 inserts (G1 lines 5,6,7,9 · G2 10,11,13 · G3 20–25,30–32). Style agent stopped on Remotion motion; only confirming --style edo builds. Next: assign_v2 (storyboard-driven, ~50–60 cuts/min, edo captions), rebuild, screenshots.
- 15:50 assign_v2 (storyboard-driven, 04-visuals/assign_v2.py from make_assign_v2.py + assign_v2_plan.py) staged as shotlist.v2.json: 54 shots incl. 13 motion-insert shots; the old 31 Oct NK build's library added (Pyongyang heli/street, NK kids at desks/lab rows, soldiers, video call, flip clock, cash, starlings, glass) per the user. Footage cuts 0.5–1.6 s around the inserts; the inserts carry internal motion every 0.3–2.3 s. Applied for real once the 12 inserts render (v1 shotlist + kino.json restored meanwhile).
- 15:52 User: start the Kino work simultaneously → assembly agent building cut v2 now in r_A8blU2Y5 (edo captions, storyboard plan, old NK library, placeholders for inserts not yet rendered; swaps inserts in as they land, ≤ 7 Kino calls).
- 16:05 Style agent: `--style edo` checked for this reel. Build: edo path now draws reel pages (gfx.file → /reel/pages.tsx: BinanceDrain, NightMap), imports them, keeps Lift-outs; the template edo kit gained the page names pages.tsx imports (FONT/PAPER/INK/RED/NIGHT/Page/Pawn, Stat size/color/suffix/text). Verified on a scratch copy of the mount: real build with --kit, Remotion bundle with missing-export = error passes, BinanceDrain / NightMap / Lift-out / Stat render. Per-shot subtitles: shot "cap" hide | low (70%) | y | style; kino.json "caps": {"motion": "low"} added (motion inserts sit low in the 0.60–0.80 band); motion inserts get no grade/push. 07-captions regenerated in edo phrasing (metro set kept in the style agent's scratchpad). kino.json "style" is still "metro" (restored by the assembly side): set "edo" or pass --style=edo, and run with --kit once (the mount's old edo/kit.tsx is replaced; copy in 06-cut/backup_r_A8blU2Y5). Remotion motion moments parked (metro/motion.tsx + motion_preview.jpg v1); inserts come from motionmaxxing.
- 15:54 User: Claude credits running low → stopped the 3 motionmaxxing agents + the assembly agent + 10-min cron; built cut v2 myself in r_A8blU2Y5 (edo captions, storyboard plan, 54 shots, 13 motion placeholders; 1 Kino call to import C3 + R08). Motion inserts handed to Kino's own agent (kino-backend 'Untitled chat'; brief files in the mount /brief, slots in /brief/INSERTS.md; it replaces only the 13 placeholder Sequences).
- NOTE: while/after Kino's agent places the inserts, do NOT re-run build_kino.mjs into r_A8blU2Y5 (it regenerates App.tsx and would wipe Kino's /motion components). Back up App.tsx first if a rebuild is needed, then re-add the inserts.
- 16:03 Motion inserts moved to the cloud (user: free usage there): private repo QWRMarketing/binance-motion (brief + data; motionmaxxing cloned from github.com/Tejashmakwana/motionmaxxing, Apache-2.0). 3 cloud sessions requested: motion-g1 (05,06,07,09), motion-g2 (10,11,13), motion-g3 (20-24,25,30,31,32); they push MP4s to binance-motion/out/ on main. Push to edotheDev/claude-video-kit was refused (403, login is QWRMarketing); its stray local branch/worktree removed. Kino agent's insert job (Untitled chat) still queued: cancel once a cloud session has started.
