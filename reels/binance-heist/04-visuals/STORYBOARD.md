# Storyboard v2: binance-heist (line by line, edo way) · for approval

Why v2: in cut v1 the footage was sourced by section ("heist news", "North Korea", "India") and matched by topic.
That produced generic, out-of-context frames (hands typing, glasses with code, a server room). Here every line gets
the picture that proves or shows exactly what it says. Captions go back to the edo text (the ai-bubble style); the
Lift-out stays for documents.

Kinds of picture:
- **RECEIPT:** a Lift-out of the source, already captured.
- **REAL:** an approved clip of that exact thing.
- **UI:** a recreation built in code of the screen the line describes (search bar, recruiter message, AI chat,
  approval queue). It is real-looking interface, not a stock actor.
- **GFX:** a built graphic.
- **FILM:** a film beat (needs your OK per clip).

| # | Line | Picture | Kind | Source |
|---|---|---|---|---|
| 1 | Last week, hackers stole 6.3 billion dollars from Binance. | Ten Binance wallets drain into "?"; $6.3B counts up | GFX | built (BinanceDrain) |
| 2 | Most of it was gone in twenty minutes. | TRM page, "about 20 minutes" marked | RECEIPT | R02 |
| 3 | And the way in was a fake job interview. | A laptop video-call interview, two interviewers on one side | REAL | CBS (C3) |
| 4 | I read their report, and honestly, it plays like a heist movie. | Binance's report header → the crew plan scene from Ocean's Eleven (2001), 1.5 s | RECEIPT + FILM | R03 header · film beat needs your OK |
| 5 | June. An engineer searches for an AI coding tool and installs a fake download. | A search bar types "AI coding tool", then a terminal runs `brew install` and goes red | UI | built |
| 6 | Binance catches it, but the hackers now know who runs the wallets. | Binance report, "tampered Homebrew installation" marked → a team chart with the wallet team circled | RECEIPT + GFX | R03 + built |
| 7 | September. Another engineer gets two rounds of interviews, then a take-home coding test. | A recruiter message ("Project Director"), interview 1 ✓, interview 2 ✓, then a repo README | UI + REAL | built + Hutchins repo (C5) |
| 8 | The test is the hack. | The hidden "API key" in the test decodes to the attacker's server | REAL | Hutchins (C6), slam |
| 9 | October. They use Binance's own AI tool to take over two more laptops. | Report, "used an internal AI tool to gain control" → an AI chat window typing a command, two laptop icons going red | RECEIPT + UI | R05 + built |
| 10 | Then they slip a script into the system that approves withdrawals. | An approval queue; one line of script slides in | UI | built |
| 11 | Nobody steals a key. Binance's own system signs every transfer. | Transfers printing, each stamped SIGNED · BINANCE | GFX | built (SignedPrint) |
| 12 | Billions start leaving, across ten blockchains. | The real on-chain list of Binance outflows, rows scrolling | REAL | KBS / Arkham list (A07), cropped to rows |
| 13 | Binance switches withdrawals off. The wallet keeps draining for hours. | "Deposits and withdrawals suspended" → timestamps keep ticking (20:41 · 20:59 · 21:44 · 23:56) | REAL + GFX | Sky graphic (A08) + built |
| 14 | The FBI names the thief: North Korea. | FBI alert, "responsible for the theft" marked → North Korea at night | RECEIPT + GFX | R07 + NightMap |
| 15 | North Korea calls that absurd. | SCMP, "absurd rhetoric" marked (Kim Yo Jong's statement) | RECEIPT | R08 |
| 16 | For North Korea, this is a job. | Pyongyang morning commute, people cycling to work | REAL | 7News (A14) |
| 17 | The state picks its best maths kids at eleven. | Reuters, "as early as 11 or 12" → a North Korean schoolboy at a computer | RECEIPT + REAL | R09 + A17 |
| 18 | And this is where it gets crazy. | Black slate | GFX | built |
| 19 | They barely need prodigies anymore. | A real AI agent working through its own to-do list in a terminal | REAL | 60 Minutes (B2) |
| 20–23 | One AI agent maps… finds… writes… takes the data. | Four agent nodes lighting one per line (MAP / FIND / WRITE / TAKE) | GFX | built (SwarmNodes) |
| 24 | A boss agent hands out the jobs. | The boss node firing jobs out to the four | GFX | built |
| 25 | Last month, one hacker's swarm broke into over 100 company websites, for about fifty dollars each. | Reuters, "more than 100 companies" → "$50" price tag | RECEIPT + GFX | R10/R11 + built |
| 26 | And here's what I can't get over. | Hard cut to a quiet frame | — | — |
| 27 | In India, three out of four security teams say they're missing critical skills. | ISC2, "74%" marked → a government security operations centre | RECEIPT + REAL | R12 + C-DAC (D2), cropped |
| 28 | Almost half froze hiring anyway. | ISC2, "hiring freezes… 44%" marked | RECEIPT | R13 |
| 29 | So young engineers are job hunting. | Students on a bench holding CVs, waiting for interviews | REAL | IIT Patna (D5) |
| 30 | And the recruiter who calls back first is North Korea. | A phone lights up: "Recruiter · calling…" | UI | built |
| 31 | A fake interview, a fake coding test, a hacked laptop: 30,000 of them so far. | The suspect on the video call → the fake test repo → one laptop multiplying to 30,000; advisory "30,000 devices" | REAL + GFX + RECEIPT | CBS (C4), Hutchins (C5), built, R14 |
| 32 | So if a stranger sends you a coding test, open it like it came from North Korea. | A message: "Take-home assignment.zip", the cursor hovering | UI | built |
| 33 | That's how 6.3 billion dollars walked out of Binance. | The drain again, North Korea named, $6.3B lands | GFX | built (BinanceDrain close) |

Dropped from v1 as out of context: hands typing (A03/A04/A05), glasses with code (A06), the Bitcoin chart (A09),
the Teng face crop (A10), Kim Jong Un (A13: he isn't the one who said "absurd"), the FBI wanted poster at the close
(A12/R15/R16: not Binance suspects), the XBOW dashboards (B3–B5), the AIxCC visualiser (B7), the TaiwanPlus server
room (B8), the Bengaluru aerial / Wipro gate / youth on phones / HCL queue (D1/D3/D4/D6), and the Silent Push ad (C1).

Counts: about 12 receipts, 9 real clips, 8 UI recreations, 6 built graphics, 1 film beat. Built pieces are made in
code and previewed for you before the rebuild.
