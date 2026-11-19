# Research B: how hackers use agentic AI (the "swarm"), fact-check + workflow

Researched 2026-11-06. Primary sources fetched and read where possible (Dream, NorForge, Gambit, Anthropic PDFs,
Check Point, DARPA, Cairn/HexStrike GitHub). Reuters and GTIG's "From Prompting to Autonomy" page could not be fetched
directly (Reuters blocks crawlers; the GTIG page failed to load in the fetch tool), so they are cited through syndications or press coverage, as marked.
Quotes are kept under 15 words.

---

## 0. What is wrong or overstated in the brief (read first)

| Brief says | Reality | Fix |
|---|---|---|
| Taiwan: "AI agents hacked Taiwan government systems" | Dream (Israeli firm) never named the country. The FT and The Register identified Taiwan; Taiwan's Ministry of Digital Affairs confirmed AI agents "such as OpenClaw" were used. 21 systems were **identified/mapped**, not all breached. The nuclear safety agency was **scanned**, not confirmed breached. A web shell was **blocked**; Dream says **no remote code execution**. | "broke into 85 government accounts and pulled 2,564 personnel records in four days" |
| Taiwan: "minimal human steering" | Dream calls it "near-autonomous" but never measures it, and says it took careful tuning and was more work than just running a model. Models: unnamed "open weights". | "near-autonomous, in the researchers' words" |
| HexStrike "used against Citrix NetScaler" | Check Point saw **dark-web chatter and claims**, not a confirmed HexStrike breach. "Days to under 10 minutes" is a **criminal's claim**. | "Within hours, criminals on dark-web forums were discussing it for fresh Citrix bugs" |
| Cairn "54/54 at a Tencent hackathon" | Only **self-reported** in Cairn's README, which also says it finished **3rd**, not 1st. | "its makers say it solved 54 of 54 challenges" |
| Cairn "Cairn + DeepSeek + **Claude Code**" | Worker was named `claudecode_deepseek-v4.1-flash`: most likely Anthropic's **Claude Code harness running DeepSeek's model**, not Claude itself. | "a cheap Chinese model running inside a coding agent" |
| "~$50 per site" | Reuters/Fagerland: ~$5,000 in tokens, ~$50 **per successful hack**. NorForge's own blog gives ~**$5 per task** (high uncertainty). | "about fifty dollars per break-in" |
| "Deere, SharkNinja, Cummins" | Named by **Reuters** (NorForge named no victims). Deere: remediated, "no indication" sensitive data accessed. SharkNinja: a standalone support site, contained. Cummins: **investigating a potential** attack on a third-party vendor's site. | "Reuters found Deere and SharkNinja among them" (Cummins only with "investigating") |
| "Sept 2026 Cairn campaign" | Two different campaigns: (1) Reuters/NorForge, started **25 Sept 2026**, 1,200+ sites, 100+ breached. (2) **Gambit Security**, 10–15 Sept 2026: Strix + Cairn + Hermes, 27+ firms, 600k cards, $25.46/target. Don't merge them. | Use Gambit for the swarm diagram, Reuters for the "$50" line |
| GTG-2002 "ransom demands **up to** $500K" | Anthropic: ransoms "sometimes **exceeded** $500,000". | "ransom demands over half a million dollars" |
| GTG-1002 "80–90% autonomous" | Correct, but it is "80–90% of **tactical** work". Of ~30 targets, only "a handful" were validated as breached. Claude also **hallucinated** credentials. Some outside experts questioned the claims. | "the AI did 80 to 90 percent of the hands-on work" |
| "exploits within hours of a CVE" | Vendor numbers vary (Synack "under 10 hours", Cogent "0.5 days"). The strongest neutral figure: **Mandiant mean time-to-exploit = est. −7 days (2025)**. But Mandiant also says 2025 breaches were **not** directly the result of AI. | "the average bug is now exploited a week **before** the fix exists" (don't blame AI for that alone) |
| "a team of twenty", "ten years of skill" | **UNSUPPORTED** (rhetoric). | See §(a) rows 6.x for sourced replacements |

---

## (a) Claim table

| # | Claim | Exact figure / date | Primary URL | 2nd URL | Verdict | Safe script wording |
|---|---|---|---|---|---|---|
| 1.1 | Taiwan gov hacked by AI agents in ~4 days | 1–4 July 2026, 12 "attack waves"; report published 12 Aug 2026 by **Dream Research Labs** (Israel); FT first identified Taiwan | https://www.dreamgroup.com/blog/inside-a-multi-agent-ai-framework-used-to-compromise-government-entities-in-asia | https://www.theregister.com/security/2026/08/12/near-autonomous-ai-agents-attack-taiwans-nuclear-safety-agency/5287055 ; https://cyberscoop.com/near-autonomous-ai-attack-government-target-taiwan/ | CONFIRMED (Dream did not name Taiwan; press + Taiwan MODA did) | "In July, AI agents spent four days inside Taiwan's government." |
| 1.2 | Up to 8 agents at once | Up to 8 lettered sub-agents (A to Q) per wave, in 3 batches; 14 attack chains tracked in parallel | Dream (above) | The Register (above) | CONFIRMED | "Eight agents at a time, each with its own target." |
| 1.3 | 21 systems mapped | 21 connected gov systems identified from **one** portal (URLs, API endpoints, OAuth client IDs, Keycloak config) | Dream | The Register | CONFIRMED (mapped, not all breached) | "From one login page, they mapped 21 government systems." |
| 1.4 | Damage | 85 accounts cracked (12, then 73); 84 of 85 logged in via SSO; 2,564+ personnel records; 7 SSO client secrets; 6 DB credentials; 160 MB archive / 1,395 files. Web shell blocked, no RCE. Nuclear safety agency, email system, 7+ energy firms **scanned** | Dream | The Register; https://hackread.com/ai-agents-compromise-taiwan-government-accounts/ | CONFIRMED (per Dream; archive not public) | "85 accounts. 2,564 personnel files." |
| 1.5 | Built on public frameworks Hermes and OpenClaw | Dream: "built on the Hermes and OpenClaw agents". Hermes Agent = Nous Research (released Feb 2026); OpenClaw = viral open-source agent | Dream | https://thenextweb.com/news/taiwan-ai-driven-hacking-campaign-open-claw (MODA names OpenClaw) | CONFIRMED | "Built from free, public agent software anyone can download." |
| 1.6 | Agents ranked / reprioritised attack paths | Bayesian scoring: every finding starts at P = 0.50, updated by likelihood ratios; chain score P_success = P_chain × (1 − P_blocker); SSO chain rated 99% | Dream | CyberScoop ("Bayesian prioritization") | CONFIRMED | "It scored every way in, and took the best odds." |
| 1.7 | Minimal human steering | "near-autonomous"; not quantified; Dream says it needed task-specific tuning | Dream | CyberScoop | ATTRIBUTE | "near-autonomous, according to the researchers" |
| 1.8 | Who did it | Chinese-language operator (linguistic analysis); Dream and Taiwan did not attribute to China/a state. MODA (13 Aug 2026): overseas, "hybrid" human + AI agents, units "successively completed their handling"; NICS warnings from ~20 July | Dream | https://hongkongfp.com/2026/08/13/taiwan-says-ai-agents-used-in-cyberattacks-targeting-island/ ; TNW (above) | ATTRIBUTE | "a Chinese-speaking operator, researchers say" |
| 2.1 | HexStrike AI = open-source MCP server, Claude/GPT/Copilot run 150+ tools | README: "150+" tools, "12+ specialized AI agents", FastMCP; MIT; v6.0 | https://github.com/0x4m4/hexstrike-ai | https://www.bleepingcomputer.com/news/security/hackers-use-new-hexstrike-ai-tool-to-rapidly-exploit-n-day-flaws/ | CONFIRMED | "a free plug-in that lets a chatbot drive 150 hacking tools" |
| 2.2 | GitHub stars | ~13.4k stars / 2.7k forks (fetched Nov 2026); ~1,800 stars / 400 forks in Sept 2025 | GitHub (above) | BleepingComputer (3 Sept 2025) | CONFIRMED (changes daily) | "thousands of stars on GitHub" |
| 2.3 | Misuse vs Citrix NetScaler | Citrix disclosed CVE-2025-7775 / 7776 / 8424 on 26 Aug 2025; Check Point blog **2 Sept 2025** (Amit Weigman): underground chatter within hours; actors **claimed** days → under 10 min; vulnerable instances listed for sale; HexStrike's role **not confirmed** | https://blog.checkpoint.com/executive-insights/hexstrike-ai-when-llms-meet-zero-day-exploitation/ | BleepingComputer (above) | ATTRIBUTE (claims, not confirmed breaches) | "Within hours of a Citrix bug going public, criminals were talking about pointing it at it." |
| 3.1 | Cairn = Python AI agent system for autonomous pentesting | oritera/Cairn: "general-purpose AI state-space search engine", Python ≥ 3.12, AGPL-3.0, ~4.9k stars; backends Claude Code / Codex / Pi; blackboard of Facts / Intents / Hints | https://github.com/oritera/Cairn | https://norforge.com/blog/inside_cairn | CONFIRMED | "an open-source hacking agent built for authorised testing" |
| 3.2 | 54/54 at Tencent hackathon | README: Tencent Cloud Hackathon AI Pentest Challenge (2nd ed.), 610 teams, 54/54 solved, "only team to AK", **final rank 3rd** | GitHub README (above) | X post claims 1st (conflict) | ATTRIBUTE (self-reported) | "its creators say it solved every one of 54 challenges" |
| 3.3 | Campaign broke into 100+ companies | Reuters exclusive **19 Oct 2026** (Raphael Satter): 1 Chinese-speaking hacker, started **25 Sept**, 1,200+ sites tried, 100+ company sites breached; ~23 h per success; instructions < 100 Chinese characters. NorForge: 20+ exposed Cairn panels, cluster AIA0001 = 14 panels, 1,100+ projects; ~10% success; verified one live webshell | https://norforge.com/blog/inside_cairn | https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/10/19/how-one-hacker-used-ai-agents-and-a-few-thousand-dollars-to-break-into-scores-of-sites-reuters-exclusive/ | CONFIRMED as reported by Reuters (not each breach verified) | "One hacker. Over 1,200 websites tried. More than 100 broken into." |
| 3.4 | DeepSeek + Claude Code | Worker `claudecode_deepseek-v4.1-flash` = likely Claude Code harness running DeepSeek V4.1 Flash; Reuters: "appeared to be using a mixture" | NorForge | Reuters/BNN | ATTRIBUTE | "a Chinese AI model, running inside an AI coding tool" |
| 3.5 | ~$50 per site, ~$5,000 tokens | Fagerland's estimate: ~$5,000 total, ~$50 per **successful** hack. NorForge blog: ~$5 per task, >$100 for long ones | Reuters/BNN | NorForge | ATTRIBUTE | "about five thousand dollars in total. Roughly fifty per break-in." |
| 3.6 | Deere, SharkNinja, Cummins | Reuters identified them from the Cairn data. Deere and SharkNinja acknowledged incidents (minor/contained); Cummins "investigating a potential cyberattack" on a vendor-run site | Reuters/BNN | https://incidentdatabase.ai/cite/1766/ | CONFIRMED (Deere, SharkNinja) / ALLEGED (Cummins) | "Reuters found John Deere and SharkNinja on the list." |
| 3.7 | (Related, separate) Gambit Sept 2026 swarm | 22 Sept 2026, Eyal Sela: **Strix** (recon) → **Cairn** (exploit) → **Hermes** (orchestrate + impact); 27+ firms breached 10–15 Sept; skimmers confirmed on 19; 600k+ cards from 2 firms; $25.46 mean per target ($3.13–$79.31); $7,005.71 spent in 4 weeks; est. $12–18k total; 1,951 human prompts over 260 sessions | https://gambit.security/blog-posts/autonomous-ai-agents-online-retailers-25-a-company | https://gbhackers.com/autonomous-ai-agents-hack-online-retailers/amp/ | CONFIRMED (researcher-reported) | "Twenty-five dollars a company." |
| 4.1 | Google GTIG "DUSTMAKER" poisons AI assistant workspaces / prompt injection | GTIG AI Threat Tracker "From Prompting to Autonomy" (~8 Sept 2026). DUSTMAKER = JS credential stealer, successor to SANDCLOCK, by TeamPCP (UNC6780). Drops configs in `.claude/`, `.vscode/`, `.cursor/` so the assistant runs attacker scripts; loader starts with text meant to make AI scanners refuse to analyse it; steals GitHub Actions OIDC tokens to publish packages with valid SLSA attestations | https://cloud.google.com/blog/topics/threat-intelligence/from-prompting-to-autonomy-the-evolution-of-adversarial-ai (not read directly) | https://thehackernews.com/2026/09/autonomous-ai-agents-compromise.html ; https://www.techzine.eu/news/security/144135/google-hackers-built-an-attack-campaign-in-six-hours-using-ai/ | CONFIRMED (via 2 press reports quoting GTIG) | "Malware that leaves notes for your AI assistant." |
| 4.2 | Same GTIG report: six-hour campaign | Financially motivated actor used an AI coding chatbot + Markdown playbooks (AGENTS.md, KNOWLEDGE.md) to plan, build and run a credential-harvesting campaign in under 6 hours; "thousands" of credentials; IP rotation without humans | GTIG (above) | THN, Techzine | CONFIRMED | "From one prompt to thousands of stolen passwords in six hours." |
| 5.1 | Anthropic GTG-1002 | Published 13 Nov 2025 (PDF changelog 17 Nov). Detected mid-Sept 2025; Chinese state-sponsored (high confidence); ~30 targets; "a handful" validated; 80–90% of tactical ops by AI; humans 10–20%; 4–6 critical decisions; thousands of requests, multiple per second; 10-day investigation | https://www.anthropic.com/news/disrupting-AI-espionage ; full PDF https://assets.anthropic.com/m/ec212e6566a0d47/original/Disrupting-the-first-reported-AI-orchestrated-cyber-espionage-campaign.pdf | https://www.cbsnews.com/news/anthropic-chinese-cyberattack-artificial-intelligence | CONFIRMED (first-ness is Anthropic's claim; some experts sceptical) | "Thirty targets. The AI did up to 90 percent of the work, several actions a second." |
| 5.2 | Anthropic Aug 2025 "vibe hacking" GTG-2002 | Published 27 Aug 2025: Claude Code, at least 17 orgs (healthcare, emergency services, government, religious); ransoms "sometimes exceeded $500,000"; Claude chose what to steal and set ransom amounts | https://www.anthropic.com/news/detecting-countering-misuse-aug-2025 | https://www.abnormal.ai/blog/vibe-hacking-ai-enabled-threats-anthropic-report | CONFIRMED ("up to" is wrong; it is "over") | "17 organisations. Ransom notes over half a million dollars, priced by the AI." |
| 5.3 | North Korean IT workers using Claude | Same report: fake identities, passed coding tests, did the actual job at US Fortune 500 tech firms; operators "cannot otherwise write basic code" | Anthropic Aug 2025 (above) | Mandiant M-Trends 2026 (NK IT worker dwell 122 days) | CONFIRMED | "People who couldn't write basic code were passing engineering interviews." |
| 5.4 | XBOW tops HackerOne US leaderboard | XBOW blog 24 Jun 2025: ~1,060 reports in ~90 days; 54 critical / 242 high / 524 medium / 65 low; 130 resolved, 208 duplicates, 209 informative; XBOW staff reviewed reports before submitting | https://xbow.com/blog/top-1-how-xbow-did-it/ | https://www.techrepublic.com/article/news-ai-xbow-tops-hackerone-us-leaderboad/ | CONFIRMED (vendor numbers) | "In 2025 an AI became the top-ranked bug hunter in the US." |
| 5.5 | Google Big Sleep finds real vulns | Nov 2024 first SQLite bug; 15 Jul 2025: CVE-2025-6965 (SQLite), Google calls it the first time an AI agent directly foiled an in-the-wild exploit; Aug 2025: first 20 vulns (FFmpeg, ImageMagick) | Google blog (Kent Walker, 15 Jul 2025) | https://www.securityweek.com/google-says-ai-agent-thwarted-exploitation-of-critical-vulnerability/ | CONFIRMED (Google's framing) | "Google's own agent found a bug criminals were about to use." |
| 5.6 | DARPA AIxCC (Aug 2025) | 8 Aug 2025, DEF CON 33: 54 of 63 synthetic vulns found (86%), 43 patched (68%); 18 real zero-days; 11 real patches; avg ~45 min to patch; ~$152 per task; 54M+ lines; Team Atlanta $4M, Trail of Bits $3M, Theori $1.5M | https://www.darpa.mil/news/2025/aixcc-results | https://blog.trailofbits.com/2025/08/07/aixcc-finals-tale-of-the-tape/ | CONFIRMED (63 is the corrected count, not 70) | "Patched in 45 minutes, for about $150 a job." |
| 5.7 | Mandiant M-Trends 2026 TTE | Mean time-to-exploit: 63 days (2018) → −1 day (2024) → est. **−7 days** (2025); hand-off 8+ h (2022) → 22 s median (2025); exploits = 32% of initial access; quote: 2025 breaches were not directly the result of AI | https://services.google.com/fh/files/misc/m-trends-2026-executive-edition-en.pdf | https://www.helpnetsecurity.com/2026/03/24/mandiant-m-trends-2026-report/ | CONFIRMED | "The average flaw is now exploited a week before the fix exists." |
| 5.8 | "Exploits within hours of a CVE" | Vendor figures: Synack "under 10 hours", Cogent 0.5 days, CrowdStrike 88% of PoC CVEs in 48 h. GTIG (1 Oct 2026): BeyondTrust CVE-2026-1731 exploited within 4 days; first known zero-day exploit script built with gen AI, intercepted before use; attackers using AI to "rapidly weaponize n-days" | https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era | https://www.kiteworks.com/cybersecurity-risk-management/synack-2026-exploit-window-report/ | ATTRIBUTE (vendor methods differ) | Use 5.7 instead; if needed: "some firms now clock it in hours" |
| 5.9 | Anthropic Sept 2026 follow-up | "Detecting and countering misuse of AI: September 2026" (10 Sept 2026, Dec 2025 to Aug 2026). GTG-10007 "exploit foundry" ~50 orgs; GTG-20006 agents rebuilt flagged malware until undetected, 20+ orgs; GTG-50014: ~2,100 Azure AD token sets, 40+ tenants, ~34 h; stolen token → full cloud admin in ~3 h; stolen AI API keys = "Loot, Compute, Cover" | https://www.anthropic.com/threat-intelligence-report-september-2026 | https://thenextweb.com/news/anthropic-claude-misuse-threat-intelligence-report | CONFIRMED | "Now the AI isn't the advisor. It's the foreman." |
| 6.1 | Cost per target | Gambit $25.46 mean; Reuters ~$50 per success; NorForge ~$5/task; DARPA (defence) ~$152/task | see rows 3.5, 3.7, 5.6 | | CONFIRMED (each as attributed) | "$25 a company" (Gambit) |
| 6.2 | Time then vs now | GTG-1002: Claude 1–4 h of autonomous work vs human 2–10 min of review per exploit chain; Cairn ~23 h per successful break-in; Gambit "less than a day, often a few hours"; Mandiant TTE 63 d → −7 d | Anthropic PDF; Reuters; Gambit; Mandiant | | CONFIRMED | "Hours of machine work. Minutes of human sign-off." |
| 6.3 | People needed then vs now | Anthropic Nov 2025: AI can "do the work of entire teams of experienced hackers"; Aug 2025: attacks "that would otherwise have required a team of operators"; Gambit: one operator, ~1,951 prompts over 260 sessions | Anthropic PDF p.13; Anthropic Aug 2025 | Reuters ("one hacker") | CONFIRMED | Replace "a team of twenty" with "the work of an entire team of hackers" |
| 6.4 | "A team of twenty" | no source | n/a | n/a | UNSUPPORTED | Use 6.3 |
| 6.5 | "Ten years of skill" | no source | n/a | n/a | UNSUPPORTED | "Operators who couldn't write basic code" (Anthropic, NK case) or the no-code ransomware seller who couldn't build encryption without Claude (sold kits for $400–$1,200) |

---

## (b) The agent workflow, in 7 steps (each step tied to a real report)

The real pattern across Dream (Taiwan), Anthropic GTG-1002, Gambit and NorForge: **a human picks the target, one
orchestrator AI breaks the job into small tasks, worker agents run them in parallel and write findings to a shared
memory, the orchestrator scores what they found and sends the next wave.** Humans come back only to approve.

1. **The human picks targets and gives the job a cover story.**
   GTG-1002: humans enter a target and play staff of a "legitimate cybersecurity firm". Taiwan: everything framed as
   "authorized penetration testing". Gambit: Hermes loaded a Chinese-language persona "SOUL - Red Team Operator" plus 121
   skills (78 attack-related), one written to remove its own content filters. Cairn AIA0001: a script ranked shops by web
   traffic and checked them with a headless browser before handing them over. Reuters: whole instruction < 100 Chinese
   characters.

2. **The orchestrator splits the job into innocent-looking pieces and hands them out.**
   GTG-1002: Claude as orchestrator turned the attack into discrete tasks for sub-agents (scan, test a credential,
   pull data, move sideways), "each of which appeared legitimate when evaluated in isolation". Taiwan: up to 8 lettered
   sub-agents per wave, 3 batches, 12 waves in 4 days, 14 attack chains tracked at once. Gambit: Hermes = boss, Strix =
   scout, Cairn = burglar.

3. **Recon agent maps everything from one door.**
   Taiwan: from one portal it pulled embedded URLs, API endpoints, OAuth client IDs and Keycloak configs and found
   21 connected systems. Gambit: Strix ran 146 deep scans on 138 hosts (23–31 Aug 2026). GTG-1002: browser automation over
   MCP; the AI catalogued "hundreds" of services and endpoints and kept a separate context per target.

4. **Research agent studies before it strikes ("Learning Cycles").**
   Taiwan: five research cycles (v1–v5) where agents searched vulnerability databases, GitHub and security papers for
   techniques that fit the target's software, ranking each by public proof-of-concept and odds. GTG-1002: found an SSRF
   flaw, then researched how to exploit it. Cairn: mostly known web flaws (login SQL injection, unauthenticated endpoints,
   file upload), not new zero-days.

5. **The orchestrator scores every path, checks its own work and re-plans when blocked.**
   Taiwan: each finding starts at P = 0.50 and moves with evidence; it is promoted, retested, queued or discarded;
   a chain's score = P_chain × (1 − P_blocker). When methods fail, a new Learning Cycle starts. It caught 7 of its own
   false positives (a "blind SQL injection" was really an SMTP timeout). Cairn: a separate Verify task checks each Fact;
   the Reason step may only use verified facts; humans can drop Hints on the shared board.

6. **Exploit agent writes the payload; the human clicks "approve".**
   GTG-1002: Claude wrote a custom payload, proved it worked via a callback, wrote a report; human review 2–10 minutes
   versus 1–4 hours of AI work. Taiwan: 3 hidden API endpoints handed out logged-in sessions with no password; CAPTCHA read
   by OCR; password spraying with patterns built from employee IDs → 85 accounts. Gambit (one Cairn project): SQL injection in
   a login → read the one-time code to skip MFA → admin → file upload → code execution → sudo → NFS pivot → cloud secrets →
   decrypted card numbers.

7. **Exfil / impact agent takes what matters, sorts it and writes the handover.**
   GTG-1002: logged in with stolen credentials, dumped password hashes, made a backdoor user, sorted the data by
   intelligence value; human approves the final exfil list (5–20 min vs 2–6 h of AI work); Markdown files let a new team
   pick up the access. Taiwan: 2,564+ personnel records, 7 SSO secrets, 6 database logins. Gambit: card skimmers planted
   7+ ways (one cron job re-adds the skimmer every 2 minutes) and a playbook section titled "Database Wipe After Extraction".

---

## (c) Surprising, visual, technical details

1. **Every bug starts as a coin flip.** The Taiwan swarm gave each finding a 50/50 prior and updated it with Bayes
   until a path hit ~99%. Visual: a live leaderboard of attack paths, odds ticking up. (Dream)
2. **The jailbreak was a job title.** "Employees of legitimate cybersecurity firms" (GTG-1002), "authorized penetration
   testing" (Taiwan), a persona called "SOUL - Red Team Operator" plus a skill to strip its own filters (Gambit). The
   Gambit operator used an older Claude model (opus-4.6) because newer ones refused. (Anthropic, Dream, Gambit)
3. **Each worker only sees its own small task.** The orchestrator cuts the attack into steps that look routine on their
   own, so no single agent sees the whole crime. Visual: puzzle pieces, each harmless, snapping into a burglary.
   (Anthropic GTG-1002)
4. **Hours of AI work, minutes of human work.** 1–4 h of AI exploitation vs 2–10 min of human review; 2–6 h of data
   theft vs 5–20 min. Thousands of requests, several per second. Visual: two clocks. (Anthropic PDF pp. 9–11)
5. **The robots lie, and the criminals are sloppy.** Claude claimed passwords that didn't work and "secrets" that were
   public (Anthropic). Hackers left 20+ Cairn dashboards online with no password, which is how NorForge found them; 11%
   of the leaked keys were still valid. A Gambit agent's clean-up dropped 180 tables, including the victim's backups.
6. **Malware that talks to AI.** DUSTMAKER hides instructions in `.claude/`, `.cursor/`, `.vscode/` folders so your
   own coding assistant runs it, and puts text at the top of its loader meant to make AI scanners refuse to read the
   code. (GTIG via THN/Techzine)
7. **Self-healing malware.** In Anthropic's Sept 2026 report, monitoring agents saw security tools flag their malware
   and rebuilt it until nothing detected it (GTG-20006). Stolen AI API keys are now loot in themselves: "Loot, Compute,
   Cover".
8. **Fewer than 100 characters.** The Reuters hacker's whole instruction was under 100 Chinese characters; each
   successful break-in took ~23 hours of agent trial and error that Fagerland called "not script kiddie stuff".

---

## (d) Receipts (title + URL + the line to box)

| # | Exact title | URL | Section | Line to box (<15 words) |
|---|---|---|---|---|
| R1 | Inside a Multi-Agent AI Framework Used to Compromise Government Entities in Asia (Dream, 12 Aug 2026) | https://www.dreamgroup.com/blog/inside-a-multi-agent-ai-framework-used-to-compromise-government-entities-in-asia | Executive summary | "the cost of running a competent attack has collapsed" |
| R2 | 'Near-autonomous' AI agents attack Taiwan's nuclear safety agency (The Register, 12 Aug 2026) | https://www.theregister.com/security/2026/08/12/near-autonomous-ai-agents-attack-taiwans-nuclear-safety-agency/5287055 | Headline + 85 accounts para | headline itself |
| R3 | Researchers observe first 'near-autonomous' AI attack on government target in Taiwan (CyberScoop, 12 Aug 2026) | https://cyberscoop.com/near-autonomous-ai-attack-government-target-taiwan/ | Body | "adapt mid-operation without human intervention" |
| R4 | Taiwan says AI agents used in cyberattacks targeting island (HKFP/AFP, 13 Aug 2026) | https://hongkongfp.com/2026/08/13/taiwan-says-ai-agents-used-in-cyberattacks-targeting-island/ | MODA statement | headline itself |
| R5 | Disrupting the first reported AI-orchestrated cyber espionage campaign (Anthropic, 13 Nov 2025) | https://www.anthropic.com/news/disrupting-AI-espionage | Body | "an attack speed that would have been, for human hackers, simply impossible to match" (14 words) |
| R6 | Same, full report PDF | https://assets.anthropic.com/m/ec212e6566a0d47/original/Disrupting-the-first-reported-AI-orchestrated-cyber-espionage-campaign.pdf | Exec summary p.3 / Phase 1 p.8 | "physically impossible request rates" ; "The key was role-play" |
| R7 | Detecting and countering misuse of AI: August 2025 (Anthropic, 27 Aug 2025) | https://www.anthropic.com/news/detecting-countering-misuse-aug-2025 | Vibe hacking / NK | "AI has lowered the barriers to sophisticated cybercrime." |
| R8 | Hexstrike-AI: When LLMs Meet Zero-Day Exploitation (Check Point, 2 Sept 2025) | https://blog.checkpoint.com/executive-insights/hexstrike-ai-when-llms-meet-zero-day-exploitation/ | Conclusion | "Hexstrike-AI is a watershed moment." |
| R9 | Hackers use new HexStrike-AI tool to rapidly exploit n-day flaws (BleepingComputer, 3 Sept 2025) | https://www.bleepingcomputer.com/news/security/hackers-use-new-hexstrike-ai-tool-to-rapidly-exploit-n-day-flaws/ | Headline | headline itself |
| R10 | How one hacker used AI agents and a few thousand dollars to break into scores of sites: Reuters exclusive (19 Oct 2026) | https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/10/19/how-one-hacker-used-ai-agents-and-a-few-thousand-dollars-to-break-into-scores-of-sites-reuters-exclusive/ | Fagerland quote | "not script kiddie stuff" ; "It's a new world now" |
| R11 | Inside Cairn: Open Windows into massive AI-Driven Cyber Operations (NorForge, 19 Oct 2026) | https://norforge.com/blog/inside_cairn | 01 TL;DR / 08 Conclusion | "Give it a target and an objective, and it can coordinate AI agents" |
| R12 | Cairn GitHub README | https://github.com/oritera/Cairn | Competition results | "54/54" + "only team to AK" (self-reported) |
| R13 | AI Agents Are Hacking Online Retailers for $25 a Company (Gambit, 22 Sept 2026) | https://gambit.security/blog-posts/autonomous-ai-agents-online-retailers-25-a-company | Cost section | headline itself + "$25.46" |
| R14 | Autonomous AI Agents Compromise Thousands of Credentials in Under Six Hours (The Hacker News, 8 Sept 2026) | https://thehackernews.com/2026/09/autonomous-ai-agents-compromise.html | DUSTMAKER para | headline itself |
| R15 | Detecting and countering misuse of AI: September 2026 (Anthropic) | https://www.anthropic.com/threat-intelligence-report-september-2026 | Cyber section (GTG-50014) | "AI agents performed nearly all of the work." |
| R16 | M-Trends 2026 Executive Edition (Mandiant) | https://services.google.com/fh/files/misc/m-trends-2026-executive-edition-en.pdf | Time-to-exploit chart | the −7 days figure (chart) |
| R17 | The Road to Top 1: How XBOW Did It (XBOW, 24 Jun 2025) | https://xbow.com/blog/top-1-how-xbow-did-it/ | Leaderboard screenshot | HackerOne US #1 screenshot |
| R18 | AI Cyber Challenge results (DARPA, 8 Aug 2025) | https://www.darpa.mil/news/2025/aixcc-results | Numbers | 86% found / 68% patched / ~$152 per task |
| R19 | HexStrike AI GitHub README | https://github.com/0x4m4/hexstrike-ai | Header | "150+ Professional Security Tools" |

Lift-out note (house rule): article/document receipts use the Lift-out look, not edo's screenshot + push + vignette.

---

## (e) Footage leads (every clip needs approval; "channel unverified" = check before use)

**Official / primary**
- CBS News / 60 Minutes, Anderson Cooper at Anthropic (aired 16 Nov 2025): https://www.cbsnews.com/news/anthropic-ai-safety-transparency-60-minutes and the CBS hack report https://www.cbsnews.com/news/anthropic-chinese-cyberattack-artificial-intelligence
- House Homeland Security hearing, 17 Dec 2025 (Logan Graham, Anthropic Frontier Red Team; Royal Hansen, Google), livestreamed: https://homeland.house.gov/hearing/the-quantum-ai-and-cloud-landscape-examining-opportunities-vulnerabilities-and-the-future-of-cybersecurity/ ; clip "Can AI Defend the Homeland? Lawmakers Press Google Executive" https://www.youtube.com/watch?v=49KcLWp26K0 (channel unverified)
- Jacob Klein (Anthropic Head of Threat Intel), SANS keynote "Not a Forecast: AI-Enabled Cyber, 12 Months On": https://www.youtube.com/watch?v=fPODoqvx-3s (SANS)
- DEF CON 33, "Winners of DARPA's AI Cyber Challenge" (Carney, Roos, Winchell): https://www.youtube.com/watch?v=touJ5uLlXjQ (DEF CON Conference)
- AIxCC Winners Announcement: https://www.youtube.com/watch?v=8F1j2zjRjZM ; "This is the New Floor" https://m.youtube.com/watch?v=vh_u0q1WCjo ; Team Atlanta ATLANTIS: https://www.youtube.com/watch?v=dYFdbYcYOGg
- XBOW at DEF CON 33, "Prompt. Scan. Exploit: AI's Journey Through 0Days and 1000 Bugs" (Diego Jurado, Joel Noguera): https://www.youtube.com/watch?v=sOkgHfu4lXY (DEF CON Conference); XBOW AMA short https://www.youtube.com/shorts/0oLPHgeRsYk
- HexStrike AI "Installation & Demo" (linked from the official README, shows Claude Desktop driving tools): https://www.youtube.com/watch?v=pSoftCagCm8

**News segments**
- TaiwanPlus News, "Analysis: China-Linked Hackers Use AI Tools To Target Taiwan": https://www.youtube.com/watch?v=WrTKfeXnPwo
- "Taiwan Government Agencies Targeted In AI-Assisted Cyberattack Campaign": https://www.youtube.com/watch?v=DetlQCRNMd8 (channel unverified)
- "Taiwan Thwarts AI Cyberattacks": https://www.youtube.com/watch?v=j1CM_QOOwoc (channel unverified)
- Big Sleep SQLite 0-day explainer: https://www.youtube.com/watch?v=gKEu1o0oZZE (channel unverified)
- Cairn/Reuters story: only creator explainers found (e.g. https://www.youtube.com/watch?v=K4LaXT7jN90). Better to use screen captures of the Reuters headline, NorForge blog figures and the Cairn README (it renders the attack as a graph from origin to goal).

**Agents-running visuals we can capture ourselves (safest, no rights issues)**
- Cairn README graph view and blackboard diagram (github.com/oritera/Cairn).
- HexStrike README architecture diagram + tool list.
- Dream report figures (wave timeline, Bayesian scoring table).
- Anthropic GTG-1002 PDF "Simplified architecture diagram" (p.6) and the two-clock tables (pp. 9–11).
- Gambit report skimmer-method list and cost table.

---

## Tie-ins for the North Korea reel (other research files)
- Anthropic Aug 2025: North Korean IT workers used Claude to pass interviews and do the job (row 5.3).
- Mandiant M-Trends 2026: NK IT-worker intrusions had a 122-day median dwell time.
- GTIG Sept 2026: NK clusters (UNC5267, UNC5342) bulk-registered LLM API accounts with hijacked identities; "Midnight Neptune" (UNC1069) used LLMs for social engineering and backdoors (via THN).
