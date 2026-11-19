# FACTS — "GTA VI vs World Models" (82 s IG reel)

Fact-check date: **2026-10-21**. Research was web reads only: no media downloaded, no video watched frame by frame.
Timestamps come from official transcripts where they exist (Lex Fridman transcripts link straight to YouTube `t=`). The rest come from press and fan scene breakdowns. Every clip window below is marked **VERIFY**, so scrub each one before cutting.

---

## 1. Summary of corrections (read this first)

| # | Script claim | Verdict | Fix |
|---|---|---|---|
| 6 | "Fei-Fei Li's World Labs **just got bought** by AMD for $8.2B" | **PARTLY** | The deal was **announced Sept 28, 2026** (all-stock, ~$8.2B). It is **not closed**: close is expected "by the end of 2026, pending regulatory approvals". Say **"just agreed to sell to AMD"** or **"AMD is buying"**, not "got bought". |
| 2 | "Rockstar spent years **hand-writing every one** of those rules" | **PARTLY** | Humans authored the behaviours: data-driven rule tables, state/transition logic and huge mo-cap libraries. On top of that, **physics plus NaturalMotion's Euphoria** generate reactions procedurally, so not every reaction is individually hand-written. Say **"authored, not learned"**. |
| 1 | GTA VI hook (implies it's out / shows a crash → cops → crowd) | **PARTLY** | **Not out.** It releases **Nov 19, 2026** on PS5 and Xbox Series X\|S, 29 days from today. No official trailer shows one clean "crash → police → crowd gathers" beat. The closest official footage is the Extended Look police pursuit plus burning car, Trailer 1's news pursuit and the people filming. |
| 4 | "Altman, Amodei, Zuckerberg: more data centers, more GPUs" | **TRUE** | Use dated specifics: Altman wants "a gigawatt of new AI infrastructure every week" (Sept 2025). Meta's 2026 capex is **$130–145B** (Jul 29, 2026). Anthropic has a **multi-GW Google/Broadcom TPU deal** (Apr 6, 2026) and a **$50B** US data-center plan (Nov 12, 2025). |
| 5 | LeCun left Meta after ~12 yrs; AMI Labs raised $1.03B at $3.5B, Mar 2026 | **TRUE** | Departure announced **Nov 19, 2025**, effective **end of 2025**. **$1.03B** raised, announced **Mar 9, 2026**, at a **$3.5B pre-money** valuation (some outlets cite ~$4.5B post-money). |
| 3 | "OpenAI's co-founder says we hit peak data" | **TRUE** | Ilya Sutskever, NeurIPS 2024 Test of Time talk, **Dec 13, 2024**: *"We've achieved peak data and there'll be no more."* He co-founded OpenAI but is now at SSI, so "OpenAI co-founder" is accurate. |
| 9 | "AR glasses shipments up 136%" | **TRUE but stale** | Counterpoint: **AR glasses +136% YoY in Q1 2026** (published Jun 24, 2026). Newer: **H1 2026 AI glasses +263% YoY; AR & AI glasses +449% (small base)** (Sept 21, 2026). Always attribute the figure and the period. |
| 7 | "ChatGPT predicts the next word; a world model predicts the next moment" | **TRUE (fair simplification)** | Technically an LLM predicts the next *token* and a world model predicts the next *state/frame* (often conditioned on actions). Fine for an 82 s reel. |
| 8 | "A robot can't learn by crashing a million real cars; it rehearses first" | **TRUE** | Waymo: "billions of miles in virtual worlds" vs ~200M real autonomous miles. It now uses a Genie 3-based world model to simulate rare events (Feb 6, 2026). |
| — | "AI is split: bigger map (scale) vs better physics (world models)" | **PARTLY (framing)** | This works as a narrative, but the camps overlap. The "scale" labs also build world models (DeepMind Genie 3, OpenAI Sora as "world simulators", NVIDIA Cosmos). The cleanest "world models over LLMs" voice is LeCun. |

---

## 2. Claim-by-claim table

| # | Claim | Verdict | Correct figure / date | Sources | Corrected line (if needed) |
|---|---|---|---|---|---|
| 1a | GTA VI status | **NOT OUT** | **Release: Nov 19, 2026** (PS5, Xbox Series X\|S). It was delayed twice: fall 2025 → May 26, 2026 (announced May 2, 2025) → Nov 19, 2026 (announced Nov 6, 2025). Take-Two re-affirmed the date in 2026. No PC date has been announced. | https://www.rockstargames.com/VI · https://www.gematsu.com/2025/11/grand-theft-auto-vi-delayed-to-november-19-2026 | "GTA VI lands November 19th…" |
| 1b | Official trailers | — | **Trailer 1**: Dec 4, 2023 (released early after a leak), 1:31, https://www.youtube.com/watch?v=QdBZY2fkU-0 · **Trailer 2**: May 6, 2025, 2:47, https://www.youtube.com/watch?v=VQRLujxTm3c · **An Extended Look** (gameplay): Aug 27, 2026, 26:48, Netflix-first then YouTube at 9 pm ET, https://www.youtube.com/watch?v=tJbzMqJGH4k · **Launch Trailer**: Oct 15, 2026, ~1:29, https://www.youtube.com/watch?v=rz1B4B2yBZY. All four are on the **Rockstar Games** channel (channel checked via YouTube oEmbed). | https://www.rockstargames.com/VI/launch-trailer · https://www.gtaboss.gg/gta-6/guides/gta-6-trailers | — |
| 1c | Crash with police/crowd reacting in trailers? | **PARTLY** | No source describes a single "crash → cops → crowd" shot. What exists (all approximate, VERIFY): **Trailer 1**: ~0:41–0:47 social-media clips with a livestream comment feed (people filming chaos); ~0:49 police bodycam breach; ~0:50 police chase a near-naked man past a petrol station; ~1:00 Weazel News coverage of the *aftermath of a police pursuit*; final ~10 s, a masked store robbery. **Trailer 2**: ~0:47 Jason drives past a roadside arrest (fan-reported); late action montage, a grenade launcher blows up a vehicle and police at the door / window escape (untimed). **Extended Look**: police apartment raid ~2:01; firefight with wanted stars ~4:43–5:33; getaway with Raul and police pursuit ~12:30–16:30 (Jason fires at a **police pickup** ~14:07–14:32, and the pickup flips at an intersection per one write-up); **getaway car set on fire (Molotov) ~15:16**; Lucia walks from the burning car ~15:33–16:26; party siege ~24:00–25:34. **Launch Trailer**: hypercar police chase; Lucia in a helicopter firing a grenade launcher at police vehicles (untimed). | PC Gamer Trailer 1 breakdown: https://tech.yahoo.com/general/articles/gta-6-reveal-trailer-scene-022450001.html · Extended Look: https://www.gtaboss.gg/gta-6/guides/gta-6-extended-look-breakdown · https://kotaku.com/grand-theft-auto-6-looks-incredible-in-netflixs-big-gameplay-reveal-2000728933 · https://allthings.how/gta-6-police-car-chase-gameplay-what-the-extended-look-shows/ · https://gamingbolt.com/gta-6s-launch-trailer-analyzed-heres-what-you-need-to-know | Describe what's actually on screen: "Shoot at a cop truck, it flips. Torch the car, it burns. The whole city reacts." |
| 2 | "Rockstar hand-wrote every rule" | **PARTLY** | GTA's world runs on Rockstar's **RAGE** engine. NPC reactions combine (a) **authored behaviour logic**, i.e. designer/programmer rules, schedules and navigation; (b) **data-driven animation building blocks**, as in Take-Two patent US11620781B1 (granted Apr 4, 2023): motions grouped into types and archetypes, selected by "blackboard" conditions with **transition tables** that allow or block moves; (c) **Euphoria** (NaturalMotion, partnered Feb 2007, first shipped in GTA IV), which *simulates* body, muscles and motor control in real time, so falls and flinches are generated rather than replayed. So: hand-**authored** systems, not learned, but not every reaction is hand-written. | https://patents.google.com/patent/US11620781B1/en · https://en.wikipedia.org/wiki/Euphoria_(software) · https://www.techradar.com/news/gaming/the-technology-of-max-payne-3-1082751 | **"Every one of those reactions was authored by people. Rules, animations, physics, tuned for years. None of it was learned."** (Alt, shorter: "It's all hand-built. Nothing in it learned.") |
| 3 | Sutskever "peak data" | **TRUE** | NeurIPS 2024 (Vancouver) Test of Time talk, *"Sequence to sequence learning with neural networks: what a decade"*, **Dec 13, 2024**. Exact lines (consistent across Verge/Cointelegraph/transcripts): *"Pre-training as we know it will unquestionably end."* … *"the data is not growing because we have but one internet."* … *"You could even say that data is the fossil fuel of AI."* … **"We've achieved peak data and there'll be no more."** | The Verge (Kylie Robison, Dec 13, 2024): https://www.theverge.com/2024/12/13/24320811/what-ilya-sutskever-sees-openai-model-data-training · https://cointelegraph.com/news/age-ai-pre-training-soon-come-end-open-ai-co-founder · NeurIPS: https://blog.neurips.cc/2024/11/27/announcing-the-neurips-2024-test-of-time-paper-awards/ | "OpenAI co-founder Ilya Sutskever: 'We've achieved peak data.'" |
| 3v | Talk video + timestamp | **UNVERIFIED timestamp** | The widely shared YouTube copy is https://www.youtube.com/watch?v=1yvBqasHLZs, but its uploader is **"seremot" (third party, not NeurIPS)**. The official recording is on https://neurips.cc/virtual/2024/test-of-time/105032. I could not open a timestamped transcript. The line sits in the "pre-training will end" slide in the first half of the ~24 min talk, after the history section and before agents/synthetic data and the brain-body-mass chart. **Open the YouTube transcript panel and search "peak data".** | (as above) | — |
| 4a | Altman: scale | **TRUE** | Blog *"Abundant Intelligence"* (**Sept 23, 2025**): *"we want to create a factory that can produce a gigawatt of new AI infrastructure every week."* Stargate was announced Jan 21, 2025 ($500B). OpenAI said it reached **10 GW contracted** US capacity in **Apr 2026** (contracted, not all built; ~1.9 GW running at end-2025 per CFO). Video line: Lex Fridman #419 (Mar 2024), *"I think compute is going to be the currency of the future."* | https://blog.samaltman.com/abundant-intelligence · https://news.bloomberglaw.com/artificial-intelligence/openai-meets-key-ai-computing-capacity-goal-ahead-of-schedule · https://lexfridman.com/sam-altman-2-transcript | "Altman wants a factory that builds a gigawatt of AI infrastructure every week." |
| 4b | Zuckerberg: scale | **TRUE** | Threads post **Jul 14, 2025**: Prometheus (1 GW, Ohio, online 2026) and Hyperion (Louisiana, scaling to 5 GW). *"We're … going to invest hundreds of billions of dollars into compute to build superintelligence."* *"Just one of these covers a significant part of the footprint of Manhattan."* Meta's 2026 capex outlook is **$130–145B** (Q2 2026 8-K, **Jul 29, 2026**), up from $72.2B in 2025. | https://techcrunch.com/2025/07/14/mark-zuckerberg-says-meta-is-building-a-5gw-ai-data-center · https://www.sec.gov/Archives/edgar/data/0001326801/000162828026050596/meta-06302026xexhibit991.htm | "Zuckerberg: up to $145 billion on AI infrastructure. This year." |
| 4c | Amodei: scale | **TRUE** | Lex Fridman #452 (Nov 11, 2024), at 18:23: frontier clusters go "a few billion" → "above 10 billion" in 2026 → *"by 2027, their ambitions to build hundred billion dollar clusters."* Anthropic: **$50B** US data centers with Fluidstack (**Nov 12, 2025**); up to 1M Google TPUs, >1 GW in 2026 (**Oct 23, 2025**); **"multiple gigawatts"** of next-gen TPUs with Google + Broadcom from 2027, ~3.5 GW per DCD (**Apr 6, 2026**). | https://lexfridman.com/dario-amodei-transcript · https://www.anthropic.com/news/anthropic-invests-50-billion-in-american-ai-infrastructure · https://www.anthropic.com/news/google-broadcom-partnership-compute | "Amodei: hundred-billion-dollar clusters by 2027." |
| 5a | LeCun left Meta after ~12 yrs | **TRUE** | FT reported it **Nov 11, 2025**. LeCun confirmed **Nov 19, 2025** that he would leave **at the end of 2025**. He joined Facebook/FAIR in Dec 2013, so ~12 years (5 as FAIR founding director, 7 as Chief AI Scientist). | https://ny1.com/nyc/all-boroughs/ap-top-news/2025/11/19/metas-chief-ai-scientist-yann-lecun-to-leave-meta-and-start-new-ai-research-company · https://the-decoder.com/yann-lecun-reportedly-leaving-meta-to-launch-new-ai-startup/ | — |
| 5b | AMI Labs funding | **TRUE** | **AMI Labs (Advanced Machine Intelligence Labs)**, Paris HQ (also NY, Montreal, Singapore). **$1.03B (~€890M)**, announced **Mar 9, 2026**, at a **$3.5B pre-money** valuation (Dealroom: ~$4.5B post), described as Europe's largest seed round. Co-leads: **Cathay Innovation, Greycroft, Hiro Capital, HV Capital, Bezos Expeditions**. Also NVIDIA, Samsung, Sea, Temasek, Toyota Ventures, Bpifrance, plus individuals: Eric Schmidt, Mark Cuban, Xavier Niel, Jim Breyer, Tim Berners-Lee. **CEO Alexandre LeBrun; LeCun is executive chair.** No newer round was found as of Oct 2026. | https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/ · https://tech.eu/2026/03/10/yann-lecun-s-paris-based-ai-world-model-startup-raises-more-than-1bn/ | "LeCun walked out of Meta after 12 years and raised $1.03 billion to build world models." |
| 5c | LeCun clip | — | Lex Fridman #416 (Mar 7, 2024), https://www.youtube.com/watch?v=5t1vTLU7s40. **2:47**: LLMs lack "understanding the physical world… persistent memory… reason… plan"; *"as a path towards human-level intelligence, they're missing essential components."* **4:08**: *"a four-year-old has been awake for 16,000 hours."* **~5:12**: the visual cortex has taken in ~10^15 bytes vs ~2×10^13 for LLM text. | https://lexfridman.com/yann-lecun-3-transcript | — |
| 6a | World Labs "bought by AMD for $8.2B" | **PARTLY** | **Announced Sept 28, 2026**: AMD will acquire World Labs for **~$8.2B, all-stock**, its second-largest deal after Xilinx. It is **expected to close by end of 2026, pending regulatory approvals**. **Not closed as of Oct 21, 2026.** Li becomes **AMD EVP & Chief Scientist**, reporting to Lisa Su after close. | https://newsroom.amd.com/news/amd-acquire-world-labs/ · https://techcrunch.com/2026/09/28/amd-will-acquire-fei-fei-lis-world-labs-for-8-2-billion/ · https://www.bloomberg.com/news/articles/2026-09-28/amd-to-buy-fei-fei-li-s-world-labs-ai-startup-for-8-2-billion | **"Fei-Fei Li's World Labs just agreed to an $8.2 billion sale to AMD."** |
| 6b | World Labs background | — | Emerged from stealth **Sept 2024** with $230M. **Marble** (multimodal world model, text/image/video → persistent 3D worlds) launched publicly **Nov 12, 2025**. World API **Jan 21, 2026**. **$1B round Feb 18, 2026** (Autodesk $200M; a16z, NVIDIA, AMD, Emerson, Fidelity, Sea), valuation undisclosed (~$5B per Bloomberg's report of the talks). **Atlas** world model **Sept 1, 2026**, which will power future Marble versions. | https://www.worldlabs.ai/blog · https://www.worldlabs.ai/blog/marble-world-model · https://www.bloomberg.com/news/articles/2026-02-18/ai-pioneer-fei-fei-li-s-startup-world-labs-raises-1-billion | — |
| 6c | "The woman who taught AI to see" | **TRUE (fair epithet)** | Li led **ImageNet**, which her talk describes as "15 million images that my lab spent years curating" (paper: CVPR 2009). The ImageNet challenge's 2012 AlexNet result kicked off the deep-learning boom. She is often called the "godmother of AI". | TED 2024 transcript: https://singjupost.com/with-spatial-intelligence-ai-will-understand-the-real-world-fei-fei-li-transcript/ | — |
| 6d | Fei-Fei Li clip | — | TED2024, *"With spatial intelligence, AI will understand the real world"* (TED channel), https://www.youtube.com/watch?v=y8NtMZ7VGmU. ~**3:00** ImageNet; ~**5:30–6:30** the cat/glass "predict what's going to happen next" example and *"Seeing is for doing and learning"*; ~**9:20** "simulation environments powered by 3D spatial models" for robots. Times come from a third-party chapter index, so VERIFY. | https://www.ted.com/talks/fei_fei_li_with_spatial_intelligence_ai_will_understand_the_real_world | — |
| 7 | "next word vs next moment" | **TRUE (simplified)** | Real systems: **OpenAI Sora** tech report *"Video generation models as world simulators"* (**Feb 15, 2024**), then Sora 2 (Sept 30, 2025). **NVIDIA Cosmos** world foundation models (**CES, Jan 6, 2025**), then Cosmos 3 (~Jun 1, 2026, Computex). **Meta V-JEPA 2** (**Jun 11, 2025**), which predicts in representation space and does zero-shot robot planning. **Google DeepMind Genie 3** (**Aug 5, 2025**): real-time interactive worlds at 24 fps / 720p with minutes of consistency, made public as Project Genie Jan 29, 2026. **World Labs Marble** (**Nov 12, 2025**). DeepMind's own definition: world models are *"AI systems that can use their understanding of the world to simulate aspects of it."* | https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/ · https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Launches-Cosmos-World-Foundation-Model-Platform-to-Accelerate-Physical-AI-Development/default.aspx · https://ai.meta.com/vjepa/ · https://openai.com/index/video-generation-models-as-world-simulators/ | Optional: "ChatGPT predicts the next word. A world model predicts what happens next." |
| 8 | Robots rehearse in sim | **TRUE** | **Waymo World Model** (**Feb 6, 2026**) is built on Genie 3 and outputs **camera + lidar**. It simulates rare events (tornado, elephant on road). Waymo has "nearly 200 million fully autonomous miles" in the real world vs "billions of miles in virtual worlds". **NVIDIA GR00T N1** (Mar 18, 2025): **780,000 synthetic trajectories in 11 hours, equal to ~6,500 hours (9 months) of human demos**, giving +40% performance when mixed with real data. | https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation · https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Isaac-GR00T-N1--the-Worlds-First-Open-Humanoid-Robot-Foundation-Model--and-Simulation-Frameworks-to-Speed-Robot-Development/default.aspx | "Waymo's cars have driven billions of miles inside a simulation before they ever see a tornado." |
| 8b | "Real-world world models need cameras/sensors" | **TRUE (argument)** | The Waymo World Model generates multi-sensor (camera + lidar) data. LeCun: human-level AI needs real-world sensory data, and a 4-year-old's visual input is ~10^15 bytes. Li: "Seeing is for doing." | (as above) | — |
| 9 | "AR glasses shipments up 136%" | **TRUE, needs period** | **Counterpoint, Q1 2026 YoY** (Jun 24, 2026): AR glasses **+136%**, display-less smart glasses +210%, VR −17%, total intelligent eyewear +83%. **Latest, Counterpoint H1 2026** (Sept 21, 2026): AI glasses **+263%**, display-less +258% (96% of shipments), **AR & AI glasses +449%** (small base), Meta ~94%. **IDC Q2 2026** (Sept 16, 2026): XR headsets + glasses **+35.3% YoY**; 2026 forecast **+26.3%**. | https://counterpointresearch.com/en/insights/intelligent-eyewear-up-yoy-driven-by-demand-q1-2026 · https://counterpointresearch.com/en/insights/global-ai-glasses-shipments-surge-263-percent-yoy-with-display-less-ai-glasses · https://www.idc.com/resource-center/blog/smart-glasses-growth-cools-to-35-as-meta-doubles-down-on-distribution/ | "AR glasses shipments up 136% in Q1 2026 (Counterpoint)", or fresher: "AI glasses shipments up 263% in the first half of 2026." |

---

## 3. Corrected script lines (drop-in)

1. **Hook:** "In GTA VI, out November 19th, shoot at a cop truck and it flips. Torch the getaway car and it burns. The whole city reacts."
2. **Rules:** "But every one of those reactions was authored by people. Rules, animations, physics, tuned for years. None of it was learned."
3. **World models:** "AI world models flip that. They learn how the world behaves by watching it."
4. **Peak data:** "OpenAI co-founder Ilya Sutskever: 'We've achieved peak data. There'll be no more.'"
5. **Bigger map:** "One camp's answer: a bigger map. Altman wants a gigawatt of AI infrastructure every week. Zuckerberg is spending up to $145 billion this year. Amodei talks hundred-billion-dollar clusters."
6. **Better physics / LeCun:** "The other camp says: better physics. Yann LeCun left Meta after 12 years and raised $1.03 billion for AMI Labs to build world models."
7. **Fei-Fei Li:** "Fei-Fei Li, the scientist whose ImageNet taught AI to see, just agreed to sell her world-model lab to AMD for $8.2 billion."
8. **Explainer:** "ChatGPT predicts the next word. A world model predicts the next moment." (keep as is)
9. **Robots:** "A robot can't learn by crashing a million real cars. So it rehearses in its head. Waymo's cars have driven billions of miles in simulation."
10. **Hardware turn:** "And a world model for the real world needs eyes: cameras, sensors, hardware."
11. **CTA stat:** "AR glasses shipments: up 136% in Q1 2026 (Counterpoint)." Or the fresher "AI glasses shipments up 263% in H1 2026."

---

## 4. Receipt candidates (≤ 6 s each; ALL windows = VERIFY by scrubbing)

Copyright key: **OT** = official trailer (Rockstar/Take-Two) · **NEWS** = news org footage · **DEMO** = company demo/promo · **TALK** = talk/podcast · **DOC** = web page or filing (screenshot).
**Brand-account warning:** this is a hardware company's commercial Instagram, and fair-use and commentary defences are weaker for advertising. TED talks are CC BY-NC-ND, which forbids commercial use without TED's permission. Keep clips short, transformative and captioned, or get permission. Never let third-party footage sit under a product CTA.

| Beat | Source / channel | URL | Clip window | Shows | Sensitivity |
|---|---|---|---|---|---|
| Hook crash / pursuit | Rockstar Games: *An Extended Look* | https://www.youtube.com/watch?v=tJbzMqJGH4k | **~14:07–14:13** (in the 14:07–14:32 range) | Jason fires at a police pickup; wanted HUD (6 slots, 4 lit). The pickup flips at an intersection somewhere in this chase, so scrub 13:10–14:40. | OT, HIGH |
| Hook alt | Rockstar Games: *Trailer 1* | https://www.youtube.com/watch?v=QdBZY2fkU-0 | **~1:00–1:05** | Weazel News: aftermath of a police pursuit | OT, HIGH |
| Hook alt | Rockstar Games: *Launch Trailer* | https://www.youtube.com/watch?v=rz1B4B2yBZY | untimed (~90 s video, scrub) | Hypercar police chase; Lucia's grenade launcher vs police vehicles | OT, HIGH |
| Police | Rockstar Games: *Trailer 1* | https://www.youtube.com/watch?v=QdBZY2fkU-0 | **~0:49–0:52** | Police bodycam door breach; cops chase a man past a petrol station | OT, HIGH |
| Police | Rockstar Games: *An Extended Look* | https://www.youtube.com/watch?v=tJbzMqJGH4k | **~2:00–2:06** | Police raid during the drug deal | OT, HIGH |
| Crowd filming | Rockstar Games: *Trailer 1* | https://www.youtube.com/watch?v=QdBZY2fkU-0 | **~0:41–0:47** | Social clips with livestream comment feed, street party | OT, HIGH |
| Fire | Rockstar Games: *An Extended Look* | https://www.youtube.com/watch?v=tJbzMqJGH4k | **~15:16–15:22**, then **~15:33–15:39** | Getaway car torched with a Molotov; masked Lucia walks from the burning car | OT, HIGH |
| Peak data | Third-party upload ("seremot") of the NeurIPS 2024 talk | https://www.youtube.com/watch?v=1yvBqasHLZs (official: https://neurips.cc/virtual/2024/test-of-time/105032) | **Timestamp unverified.** Search the transcript for "peak data" and cut "We've achieved peak data and there'll be no more" (~3 s) | Sutskever on stage, "Pre-training as we know it will end" slide | TALK, MED-HIGH (prefer the NeurIPS source) |
| Peak data alt | The Verge headline | https://www.theverge.com/2024/12/13/24320811/what-ilya-sutskever-sees-openai-model-data-training | screenshot | Article headline + quote | DOC, LOW |
| Scale: Altman | Lex Fridman Podcast #419 | https://www.youtube.com/watch?v=jvqFAi7vkBc | **0:00–0:06** (cold open) | "I think compute is going to be the currency of the future." | TALK, MED |
| Scale: Altman alt | Lex #419 | https://youtube.com/watch?v=jvqFAi7vkBc&t=4280 | **1:11:20–1:11:26** | "Energy is the hardest part, building data centers is also hard." | TALK, MED |
| Scale: Altman doc | Sam Altman blog | https://blog.samaltman.com/abundant-intelligence | screenshot | "a gigawatt of new AI infrastructure every week" | DOC, LOW |
| Scale: Amodei | Lex Fridman Podcast #452 | https://youtube.com/watch?v=ugvHCXCOmm4&t=1103 | **18:23–18:29** | "…by 2027… hundred billion dollar clusters" | TALK, MED |
| Scale: Amodei doc | Anthropic newsroom | https://www.anthropic.com/news/google-broadcom-partnership-compute | screenshot | "multiple gigawatts" TPU deal (Apr 6, 2026) | DOC, LOW |
| Scale: Zuckerberg | Threads post via TechCrunch | https://techcrunch.com/2025/07/14/mark-zuckerberg-says-meta-is-building-a-5gw-ai-data-center | screenshot | Prometheus / Hyperion, "footprint of Manhattan" | DOC, LOW-MED |
| Scale: Zuckerberg doc | SEC 8-K Q2 2026 | https://www.sec.gov/Archives/edgar/data/0001326801/000162828026050596/meta-06302026xexhibit991.htm | screenshot | "$130-145 billion" capex line | DOC, LOW (public filing) |
| Data centers | Bloomberg Originals: *Inside OpenAI's Stargate Megafactory with Sam Altman / The Circuit* | https://www.youtube.com/watch?v=GhIJs4zbH0o | scrub the opening aerials (~0:00–0:30) and take 4–6 s | Abilene, TX construction aerials | NEWS, HIGH |
| LeCun | Lex Fridman Podcast #416 | https://youtube.com/watch?v=5t1vTLU7s40&t=167 | **2:47–2:53** | "…they're missing essential components" | TALK, MED |
| LeCun alt | Lex #416 | https://youtube.com/watch?v=5t1vTLU7s40&t=248 | **4:08–4:13** | "a four-year-old has been awake for 16,000 hours" | TALK, MED |
| LeCun doc | TechCrunch | https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/ | screenshot | "$1.03B" headline | DOC, LOW |
| Fei-Fei Li | TED (official) | https://www.youtube.com/watch?v=y8NtMZ7VGmU | **~3:00–3:06** (ImageNet); **~5:30–6:30**, pick 5 s of "Seeing is for doing and learning" | Li on the TED stage, ImageNet grid | TALK, HIGH for brand use (CC BY-NC-ND) |
| Fei-Fei Li doc | AMD newsroom | https://newsroom.amd.com/news/amd-acquire-world-labs/ | screenshot | "AMD to Acquire World Labs" (Sept 28, 2026) | DOC, LOW |
| World-model demo | Google DeepMind: *Genie 3: Creating dynamic worlds that you can navigate in real-time* | https://www.youtube.com/watch?v=PDKhUknuQDg | first 0:00–0:06, or any 6 s of the worlds montage | Prompt → explorable world | DEMO, MED |
| World-model demo | World Labs: *Introducing Marble by World Labs* | https://www.youtube.com/watch?v=UslQB4LUueI | scrub, 4–6 s of world generation | Image/text → 3D world | DEMO, MED |
| World-model demo | NVIDIA: *NVIDIA Cosmos: A World Foundation Model Platform for Physical AI* | https://www.youtube.com/watch?v=9Uch931cDx8 | scrub, 4–6 s | Synthetic driving and robot video | DEMO, MED |
| World-model demo | Meta: V-JEPA 2 page (self-hosted video) | https://ai.meta.com/vjepa/ | page hero video | Robot arm planning | DEMO, MED |
| World-model demo | OpenAI: *Video generation models as world simulators* (self-hosted clips) | https://openai.com/index/video-generation-models-as-world-simulators/ | any clip, ≤ 6 s | Sora "world simulator" samples | DEMO, MED |
| Robot learning in sim | Waymo blog (self-hosted clips) | https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation | tornado / elephant sim clips | Genie 3-based camera + lidar sim | DEMO, MED |
| Robot learning in sim | NVIDIA CES 2025 keynote | https://www.youtube.com/watch?v=k82RwXqZHY8 | Cosmos / Omniverse segment, scrub | Jensen + synthetic-data demo | DEMO/TALK, MED |
| Robot learning in sim | TED, Fei-Fei Li | https://www.youtube.com/watch?v=y8NtMZ7VGmU | **~9:20–9:26** | "simulation environments powered by 3D spatial models" | TALK, HIGH (NC licence) |
| Robot sim stat doc | NVIDIA GR00T N1 press release | https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Isaac-GR00T-N1--the-Worlds-First-Open-Humanoid-Robot-Foundation-Model--and-Simulation-Frameworks-to-Speed-Robot-Development/default.aspx | screenshot | "780,000 synthetic trajectories … 11 hours" | DOC, LOW |
| CTA stat doc | Counterpoint | https://counterpointresearch.com/en/insights/intelligent-eyewear-up-yoy-driven-by-demand-q1-2026 | screenshot | "AR glasses +136%" (Q1 2026) | DOC, LOW |

---

## 5. Sources

**GTA VI**
- Rockstar, GTA VI hub and trailer pages: https://www.rockstargames.com/VI · https://www.rockstargames.com/VI/launch-trailer · https://www.rockstargames.com/VI/an-extended-look
- Gematsu, delay to Nov 19, 2026: https://www.gematsu.com/2025/11/grand-theft-auto-vi-delayed-to-november-19-2026
- TechRadar, date locked in 2026: https://www.techradar.com/gaming/gta-6-is-locked-in-for-november-19-2026-according-to-take-two-interactive-despite-delay-rumors-and-marketing-starts-soon
- Kotaku, Extended Look: https://kotaku.com/grand-theft-auto-6-looks-incredible-in-netflixs-big-gameplay-reveal-2000728933
- Kotaku, Launch Trailer: https://kotaku.com/surprise-heres-a-new-grand-theft-auto-6-trailer-2000746327
- PC Gamer, Trailer 1 scene-by-scene (Yahoo mirror): https://tech.yahoo.com/general/articles/gta-6-reveal-trailer-scene-022450001.html
- GTA Boss, Extended Look breakdown (approximate keyframe times): https://www.gtaboss.gg/gta-6/guides/gta-6-extended-look-breakdown
- allthings.how, Extended Look police chase: https://allthings.how/gta-6-police-car-chase-gameplay-what-the-extended-look-shows/
- ixbt.games, Launch Trailer views (gave the video ID): https://ixbt.games/en/news/2026/10/20/reliznyi-treiler-gta-vi-za-tri-dnia-pobil-13-letnii-rekord-gta-v.html
- Take-Two patent US11620781B1: https://patents.google.com/patent/US11620781B1/en
- Euphoria: https://en.wikipedia.org/wiki/Euphoria_(software) · TechRadar on Euphoria running atop RAGE: https://www.techradar.com/news/gaming/the-technology-of-max-payne-3-1082751

**Sutskever**
- The Verge: https://www.theverge.com/2024/12/13/24320811/what-ilya-sutskever-sees-openai-model-data-training
- Cointelegraph: https://cointelegraph.com/news/age-ai-pre-training-soon-come-end-open-ai-co-founder
- NeurIPS ToT awards: https://blog.neurips.cc/2024/11/27/announcing-the-neurips-2024-test-of-time-paper-awards/
- NeurIPS virtual page: https://neurips.cc/virtual/2024/test-of-time/105032

**Scale**
- Altman, Abundant Intelligence: https://blog.samaltman.com/abundant-intelligence
- OpenAI 10 GW contracted (Bloomberg Law): https://news.bloomberglaw.com/artificial-intelligence/openai-meets-key-ai-computing-capacity-goal-ahead-of-schedule
- Lex #419 transcript: https://lexfridman.com/sam-altman-2-transcript
- Zuckerberg 5 GW (TechCrunch): https://techcrunch.com/2025/07/14/mark-zuckerberg-says-meta-is-building-a-5gw-ai-data-center
- Meta Q2 2026 8-K: https://www.sec.gov/Archives/edgar/data/0001326801/000162828026050596/meta-06302026xexhibit991.htm
- Anthropic $50B: https://www.anthropic.com/news/anthropic-invests-50-billion-in-american-ai-infrastructure
- Anthropic + Google/Broadcom: https://www.anthropic.com/news/google-broadcom-partnership-compute
- DCD, 3.5 GW: https://www.datacenterdynamics.com/en/news/broadcom-to-develop-google-tpus-until-2031-anthropic-signs-deal-with-both-companies-for-35gw-of-tpus/
- Lex #452 transcript: https://lexfridman.com/dario-amodei-transcript

**LeCun / AMI**
- TechCrunch: https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/
- tech.eu: https://tech.eu/2026/03/10/yann-lecun-s-paris-based-ai-world-model-startup-raises-more-than-1bn/
- AP via NY1 (departure): https://ny1.com/nyc/all-boroughs/ap-top-news/2025/11/19/metas-chief-ai-scientist-yann-lecun-to-leave-meta-and-start-new-ai-research-company
- Lex #416 transcript: https://lexfridman.com/yann-lecun-3-transcript

**Fei-Fei Li / World Labs**
- AMD newsroom: https://newsroom.amd.com/news/amd-acquire-world-labs/
- TechCrunch: https://techcrunch.com/2026/09/28/amd-will-acquire-fei-fei-lis-world-labs-for-8-2-billion/
- Bloomberg (deal): https://www.bloomberg.com/news/articles/2026-09-28/amd-to-buy-fei-fei-li-s-world-labs-ai-startup-for-8-2-billion
- Bloomberg ($1B round): https://www.bloomberg.com/news/articles/2026-02-18/ai-pioneer-fei-fei-li-s-startup-world-labs-raises-1-billion
- World Labs blog index: https://www.worldlabs.ai/blog · Marble: https://www.worldlabs.ai/blog/marble-world-model
- TED talk: https://www.ted.com/talks/fei_fei_li_with_spatial_intelligence_ai_will_understand_the_real_world · transcript: https://singjupost.com/with-spatial-intelligence-ai-will-understand-the-real-world-fei-fei-li-transcript/

**World models / sim**
- Genie 3: https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/ · Project Genie: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/project-genie/
- NVIDIA Cosmos: https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Launches-Cosmos-World-Foundation-Model-Platform-to-Accelerate-Physical-AI-Development/default.aspx
- V-JEPA 2: https://ai.meta.com/vjepa/
- Sora report: https://openai.com/index/video-generation-models-as-world-simulators/
- Waymo World Model: https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation
- NVIDIA GR00T N1: https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Isaac-GR00T-N1--the-Worlds-First-Open-Humanoid-Robot-Foundation-Model--and-Simulation-Frameworks-to-Speed-Robot-Development/default.aspx

**AR/XR market**
- Counterpoint Q1 2026: https://counterpointresearch.com/en/insights/intelligent-eyewear-up-yoy-driven-by-demand-q1-2026
- Counterpoint H1 2026: https://counterpointresearch.com/en/insights/global-ai-glasses-shipments-surge-263-percent-yoy-with-display-less-ai-glasses
- IDC Q2 2026: https://www.idc.com/resource-center/blog/smart-glasses-growth-cools-to-35-as-meta-doubles-down-on-distribution/

### Verification notes
- YouTube channel attribution was checked with YouTube oEmbed: Rockstar Games (4 GTA videos), Lex Fridman (#416, #419, #452), TED, Google DeepMind, NVIDIA (Cosmos video, CES 2025 keynote), World Labs, Bloomberg Originals. The Sutskever copy `1yvBqasHLZs` is a **third-party** upload.
- Not verified: frame-exact clip windows; whether the Extended Look pickup flip happens within 14:07–14:32; the Sutskever timestamp; Trailer 2 timings. All are flagged VERIFY above.
