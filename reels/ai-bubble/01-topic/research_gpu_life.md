# Research: "The six-year GPU" (depreciation / useful-life angle)

Researched 6 Nov 2026. STATUS: parked as a possible later reel (the user chose "the memory makers"). This is a short pass with about 6 searches. The dollar effects of each useful-life change come mostly from secondary write-ups that quote the 10-Ks; pull the exact footnotes from EDGAR before anything goes on screen. Related loop/financing facts are in research_loop.md.

Core tension in one line: the companies say their servers and GPUs pay off over 5-6 years, while Nvidia ships a new generation roughly every year. Lengthening the life lowers yearly depreciation, so reported profit goes up.

## Facts

| # | claim | number/date | source URL | type | confidence |
|---|---|---|---|---|---|
| 1 | Microsoft lengthened server and network-equipment useful life from 4 to 6 years | effective FY2023 (from Jul 2022) | https://hudson-labs.com/blog/accounting-policy-changes-boost-tech-earnings | secondary (quotes 10-K) | high on the change, med on the $ |
| 2 | Microsoft's disclosed effect: FY2023 operating income +$3.7B, net income +$3.0B | FY2023 | same as #1; check against the Microsoft FY2023 10-K | secondary | med |
| 3 | Microsoft's FY2026 10-K lists servers and network equipment at "2 to 6 years" (no new change found) | FY2026 10-K | https://www.aiuntilidie.blog/are-gpu-depreciation-schedules-inflating-earnings/ | secondary | med |
| 4 | Alphabet: "adjusted the estimated useful life of our servers from four years to six years" (certain network equipment 5 to 6) | Jan 2023 | https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/goog-20231231.htm | primary | high |
| 5 | Alphabet's effect for 2023: depreciation -$3.9B, net income +$3.0B | FY2023 | same 10-K (figure via Hudson Labs) | primary/secondary | med-high |
| 6 | Meta: servers and network assets from 5 to 5.5 years, effective 1 Jan 2025; 2025 effect: depreciation -$2.92B, net income +$2.59B ($1.00/diluted share) | FY2025 10-K, filed 29 Jan 2026 | https://www.aiuntilidie.blog/are-gpu-depreciation-schedules-inflating-earnings/ | secondary (quotes 10-K) | med-high |
| 7 | Amazon: servers from 5 to 6 years | effective 1 Jan 2024 | https://deepquarry.substack.com/p/amazon-revises-server-lifespan-amid | secondary | high on the change; the ~$3.2B 2024 operating-income boost is low-med |
| 8 | THE REVERSAL: Amazon cut a subset of servers and networking gear from 6 back to 5 years, citing the faster pace of AI/ML technology. It guided a ~$0.7B hit to 2025 operating income; the FY2025 10-K shows +$1.4B of D&A and -$1.0B of net income ($0.10/share), mostly in AWS | effective 1 Jan 2025 | https://www.aiuntilidie.blog/are-gpu-depreciation-schedules-inflating-earnings/ ; https://deepquarry.substack.com/p/amazon-revises-server-lifespan-amid | secondary (quotes 10-K) | med-high |
| 9 | KEY CONTRAST: on the same reporting cycle (Jan-Feb 2025), Amazon shortened lives (6 to 5) and Meta lengthened them (5 to 5.5) | Jan 2025 | same as #8 | secondary | med-high |
| 10 | Oracle's FY2026 10-K: servers and networking equipment at 1-6 years, the bulk at 6 years (when Oracle moved to 6 was not verified) | FY ended 31 May 2026 | https://www.sec.gov/Archives/edgar/data/0001341439/000119312526277521/orcl-20260531.htm | primary (via search summary) | med |
| 11 | CoreWeave: technology equipment (GPUs) from 5 to 6 years | Jan 2023 | https://www.aiuntilidie.blog/are-gpu-depreciation-schedules-inflating-earnings/ | secondary | med |
| 12 | No hyperscaler was found changing useful lives again in 2026 (FY2026 10-Ks for Microsoft and Oracle show no change). Absence of evidence, not proof | as of Nov 2026 | same as #3 | secondary | low-med |
| 13 | Microsoft: about two-thirds of quarterly capex goes to "short-lived assets," mainly GPUs and CPUs ($37.5B quarter) | Jan 2026 | https://techcrunch.com/2026/01/28/microsoft-earnings-7-6-billion-openai/ | press | high |
| 14 | Burry on X: "Understating depreciation by extending useful life of assets artificially boosts earnings - one of the more common frauds of the modern era" | 10 Nov 2025 | https://x.com/michaeljburry/status/1987918650104283372 | primary (post) | high |
| 15 | Burry's numbers: hyperscalers understate depreciation by ~$176B over 2026-2028; Oracle's 2028 earnings overstated by 26.9%, Meta's by 20.8%; he says the real life is ~2-3 years (other reports: 2.5-3.5). His method is unpublished | Nov 2025 | https://www.thestreet.com/investing/stocks/michael-burry-sends-stark-warning-on-ai-hyperscalers | press | high that he said it; the math is unverified |
| 16 | Rebuild: one analyst found that the $176B requires assuming about a 4-year life | 2026 | https://capexcat.substack.com/p/michael-burry-depreciation-math | secondary | low-med |
| 17 | Burry restated the ~$176B 2026-2028 shortfall in Aug 2026 | Aug 2026 | https://finance.yahoo.com/technology/ai/articles/michael-burry-says-could-heard-055211614.html | secondary (Benzinga/Yahoo) | med |
| 18 | REBUTTAL: Nvidia's 7-page memo to analysts (published via Bernstein) said customers depreciate GPUs over 4-6 years based on real-world longevity and use. Burry replied it attacked "straw man arguments" and confirmed he holds puts | late Nov 2025 | https://theglobeandmail.com/business/article-nvidia-michael-burry-memo-ai-bubble-fears | press | high |
| 19 | Nvidia's cadence: Hopper H100 (announced Mar 2022), Blackwell (announced Mar 2024, volume 2025), Blackwell Ultra (2H 2025), Vera Rubin (2H 2026), Rubin Ultra (2H 2027), Feynman (2028) | GTC 2025 roadmap, 18 Mar 2025 | https://venturebeat.com/ai/nvidias-gtc-2025-keynote-40x-ai-performance-leap-open-source-dynamo-and-a-walking-star-wars-inspired-blue-robot | press | med (from memory plus GTC coverage; check that Rubin has shipped in 2026) |
| 20 | Huang called himself the "chief revenue destroyer" while pitching Blackwell over Hopper; on Hopper: there are circumstances where it's fine, "not many" | GTC keynote, 18 Mar 2025 | https://techcrunch.com/?p=2982699 | press | high ("chief revenue destroyer"); MED for the exact "couldn't give Hoppers away" line, which no search result quoted. Check the keynote video |
| 21 | Counter-evidence: a 2022 chip still earns. Silicon Data H100 rental index $2.96/GPU-hr (+5% in 7 days) | 4 Nov 2026 | https://www.silicondata.com/products/silicon-index/h100 | data vendor | med (the page shows conflicting figures) |
| 22 | Ornn OCPI H100 index settled at $2.92/GPU-hr, +3.2% over 30 days | 1 Oct 2026 | https://www.emma.ms/blog/nvidia-h100-cloud-gpu | secondary | low-med |
| 23 | SemiAnalysis 1-year H100 contract price rose from $1.70 to $2.35/GPU-hr (~+38%) | Oct 2025 to Mar 2026 | https://www.cloudzero.com/blog/h100-gpu-cost/ | secondary | med |
| 24 | Nebius raised its on-demand H100 price from $3.85 to $4.50/GPU-hr | 1 Oct 2026 | https://shattered.io/h100-h200-b200-cloud-gpu-pricing-2026/ | secondary | low-med |
| 25 | Price path: ~$8/hr peak in 2023 (not re-verified), down to ~$1-2/hr by Aug 2024, back up to ~$2.35-3 in 2026 | 2023-2026 | https://intuitionlabs.ai/articles/data-center-gpu-pricing-2026 | secondary | low-med (the 2023 peak is from memory) |
| 26 | GPU-backed debt: CoreWeave DDTL 4.0, $8.5B, the "first investment-grade rated GPU-backed financing" (Moody's A3); ~SOFR+2.25% floating / ~5.9% fixed; tied to the Meta contract | Mar 2026 | https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-Landmark-8-5-Billion-Financing-Facility-Achieving-First-Investment-Grade-Rated-GPU-backed-Financing/default.aspx | primary (deal); rates secondary | high deal / med rates |
| 27 | CoreWeave DDTL 5.0 $3.1B at SOFR+4.50% (Ba2/BB+), first publicly syndicated GPU loan (May 2026); DDTL 5.5 $2.6B at ~SOFR+5.50%, due Sep 2031 | May / Jul-Aug 2026 | https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-3-1-Billion-Loan-Facility-Expanding-Access-to-Public-Markets-for-GPU-Backed-Financing/default.aspx | primary/secondary | high / med |
| 28 | CoreWeave delayed-draw (GPU) loans $13.6B at 30 Jun 2026, effective rates ~7-15%; total debt ~$50B | mid/Oct 2026 | https://www.investing.com/news/stock-market-news/coreweave-shares-bonds-slide-further-as-ai-debt-fears-mount-4951350 | press (Reuters for $50B), secondary for $13.6B | high / med |
| 29 | Stress: CoreWeave bonds ~79 cents, ~15% yield; CDS ~1,000 bp (~63% implied 5-yr default); Gartner: ~80% of neoclouds could shut by 2030 and >$3.5T of AI spending could face impairment | 15 Oct 2026 | same Reuters URL | press | high |
| 30 | Nvidia's 10-Q: under $36B of AI cloud agreements, "AI clouds can unilaterally stop providing to us and sell to third-party customers at more advantageous rates" | 10-Q, qtr ended 26 Jul 2026 | https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000075/nvda-20260726.htm | primary | high |
| 31 | Loan stress: ING is auctioning ~$500M of data-center loans (bids due 19 Nov); IREN says >$4B of ARR slipped to 2027 at Microsoft's request | 5-6 Nov 2026 | https://live.euronext.com/en/financial-news/ing-puts-500-million-data-center-loans-sale-bloomberg-news-reports ; https://www.cnbc.com/2026/11/05/iren-earnings-report-q1-2027-.html | press | high |

## Receipts
- Burry X post, 10 Nov 2025: "Understating depreciation by extending useful life of assets artificially boosts earnings..." — https://x.com/michaeljburry/status/1987918650104283372
- "Michael Burry sends stark warning on AI hyperscalers" — TheStreet, Nov 2025 — https://www.thestreet.com/investing/stocks/michael-burry-sends-stark-warning-on-ai-hyperscalers
- Nvidia memo vs Burry — Globe and Mail, Nov 2025 — https://theglobeandmail.com/business/article-nvidia-michael-burry-memo-ai-bubble-fears
- Alphabet FY2023 10-K footnote ("from four years to six years") — https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/goog-20231231.htm
- "CoreWeave Closes Landmark $8.5 Billion Financing Facility, Achieving First Investment-Grade Rated GPU-backed Financing" — CoreWeave PR, Mar 2026 — URL in row 26
- "CoreWeave's slump spotlights growing burden of debt behind AI boom" — Reuters, 15 Oct 2026 — URL in row 28
- Video: Huang, GTC 2025 keynote (18 Mar 2025), "chief revenue destroyer" and the Hopper-vs-Blackwell segment. Coverage: https://techcrunch.com/?p=2982699. NO TIMESTAMP FOUND; scrub NVIDIA's official keynote upload to find it.

## Weak spots
- The $ effects for Microsoft (+$3.7B) and Amazon 2024 (~$3.2B) come from secondary write-ups; only Alphabet's 10-K was confirmed as primary. Meta's and Amazon's 2025 figures are quoted from the 10-Ks by a blog and not checked in EDGAR.
- Meta's earlier steps (to 4.5 and then 5 years, around 2022-2023) were not verified.
- When Oracle and CoreWeave moved to 6 years was not confirmed from primary filings. Nebius, Lambda, Fluidstack, Crusoe and xAI (the ~$12.5B GPU-backed debt) were not researched.
- Burry's $176B method is unpublished, and a rebuild suggests it assumes ~4-year lives. Present it as his claim.
- H100 rental indices disagree by vendor and contract type ($1.25 spot to $4.50 on-demand). Use a single named index with its date.
- The exact Huang wording "you couldn't give Hoppers away" is not verified, and there is no timestamp.
- The Rubin 2026 shipping status was not checked live.
