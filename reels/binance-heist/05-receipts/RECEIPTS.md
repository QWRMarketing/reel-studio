# RECEIPTS: binance-heist (captured 2026-11-06, local tools only, 0 Kino calls)

Page receipts use the **Lift-out** look (receipt-looks.md). Each `pages/R##.png` is 1440×1080 with the phrase box in
`R##.png.json` (`boxes`, `lines`, `quotes[0].sentence` for the Lift-out, `source`, plus `receipt`: script lines, fact,
`mode` light/dark for the page). "Line" = the line number in `02-script/SCRIPT.md`. Every PNG was opened and checked:
no cookie banners or overlays, phrase box on the right words.

| R# | line | script line it proves | source | date | phrase (boxed, exact page wording) | status |
|---|---|---|---|---|---|---|
| R01 | 5, 7 | "hackers stole 6.3 billion dollars from Binance" / "the way in was a fake job interview" | CNBC headline, Tanaya Macheel, https://www.cnbc.com/2026/11/03/binance-co-ceo-teng-says-hackers-used-fake-job-interviews-to-steal-6point3-billion-in-crypto.html | 3 Nov 2026 | "hackers used fake job interviews" (Lift-out sentence = the full headline) | CAPTURED, checked |
| R02 | 6 | "Most of it was gone in twenty minutes." | TRM Labs blog, https://www.trmlabs.com/resources/blog/north-korea-steals-usd-6-36-billion-from-binance-in-the-largest-hack-in-history | 29 Oct 2026 | "about 20 minutes" | CAPTURED, checked |
| R03 | 9 | "June. An engineer searches for an AI coding tool and installs a fake download." [label: Binance report, 3 Nov] | Binance report, https://www.binance.com/en/blog/community/3229153443759566763 | 3 Nov 2026 | "downloaded a tampered Homebrew installation" (2 boxes: plain text + link) | CAPTURED, checked (extra: the label card sits on this line) |
| R04 | 7, 11 | "September. Another engineer gets two rounds of interviews…" | Binance report (same URL) | 3 Nov 2026 | "legitimate job-hunting platform" | CAPTURED, checked |
| R05 | 13 | "October. They use Binance's own AI tool to take over two more laptops." | Binance report (same URL) | 3 Nov 2026 | "used an internal AI tool to gain control" | CAPTURED, checked |
| R06 | 16 | "Billions start leaving, across ten blockchains." | TRM Labs blog (same URL as R02) | 29 Oct 2026 | "ten blockchains" | CAPTURED, checked (same frame as R02, own box) |
| R07 | 18 | "The FBI names the thief: North Korea." | FBI Cyber alert, https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack | 31 Oct 2026 | "North Korea Responsible for $6 Billion+ Binance Attack" (headline) + "was responsible for the theft of more than $6 billion" | CAPTURED, checked (live fbi.gov loaded; BleepingComputer fallback not needed) |
| R08 | 19 | "North Korea calls that absurd." | SCMP (AFP), https://www.scmp.com/news/world/united-states-canada/article/3373050/sister-north-koreas-kim-slams-fbis-binance-hack-allegations-grave-provocation | 3 Nov 2026 | "absurd rhetoric and nothing new" | CAPTURED, checked |
| R09 | 21 | "The state picks its best maths kids at eleven." [label: defectors say] | Reuters via BusinessWorld, https://bworldonline.com/technology/2026/11/06/792021/north-koreas-army-of-world-class-hackers-is-secret-weapon-that-took-down-binance/ | 6 Nov 2026 | "as early as 11 or 12 years of age" | CAPTURED, checked |
| R10 | 29 | "…one hacker's swarm broke into over 100 company websites…" [label: per Reuters] | Reuters exclusive via BNN Bloomberg, https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/10/19/how-one-hacker-used-ai-agents-and-a-few-thousand-dollars-to-break-into-scores-of-sites-reuters-exclusive/ | 19 Oct 2026 | "more than 100 companies" | CAPTURED, checked (headline + "By Reuters" in frame) |
| R11 | 29 | "…for about fifty dollars each." | same BNN/Reuters page | 19 Oct 2026 | "about US$50 per successful hack" | CAPTURED, checked |
| R12 | 31 | "In India, three out of four security teams say they're missing critical skills." [label: ISC2, 2025] | ISC2 Insights, https://www.isc2.org/Insights/2026/09/research-india-cybersecurity-workforce-reaches-a-turning-point-skills-ai | 24 Sep 2026 (2025 study) | "74% described those needs as critical or significant" | CAPTURED, checked (ISC2's own 74% chart is in frame) |
| R13 | 32 | "Almost half froze hiring anyway." | same ISC2 page | 24 Sep 2026 | "hiring freezes declined from 54% to 44%" | CAPTURED, checked (see note) |
| R14 | 34, 35 | "…the recruiter who calls back first is North Korea" / "…30,000 of them so far." [label: FBI + allies, Sept 2026] | Joint advisory CSA-260918, page 1, https://www.ic3.gov/CSA/2026/260918.pdf | 18 Sep 2026 | "infected at least 30,000 devices in more than 100 countries" (+ "pose as prospective employers") | CAPTURED, checked (PDF rendered with PyMuPDF) |
| R15 | 18 or 20 | still for "The FBI names the thief" / "For North Korea, this is a job." | FBI wanted poster, Park Jin Hyok, https://www.fbi.gov/wanted/cyber/park-jin-hyok (poster PDF) | n/a | name boxed (still, not a Lift-out); `R15_full.png` = whole poster, 2400 px tall | CAPTURED, needs your OK (real person, see note) |
| R16 | 18 or 20 | same | FBI wanted poster, Rim Jong Hyok, https://www.fbi.gov/wanted/cyber/rim-jong-hyok (poster PDF) | n/a | name boxed; `R16_full.png` = whole poster | CAPTURED, needs your OK (real person, see note) |

## Notes for the cut
- **R15/R16 are illustrative only.** Park Jin Hyok is charged for Lazarus cases (Sony 2014, WannaCry, Bangladesh Bank);
  Rim Jong Hyok for Andariel / Maui ransomware (2024). Neither is charged over Binance. Show them as "North Korea's
  wanted hackers", never as the Binance thieves (no caption or VO that ties the face to this heist).
- **R13 wording:** ISC2 frames it as a decline ("hiring freezes declined from 54% to 44%"). The script line is fair
  (44 % still froze hiring), and the marker shows the page's own words, so the drop stays visible.
- **Long Lift-out sentences:** R07 body (45 words), R09 (42), R10 (40) and R11 (35) need ~3 s or more. If the beat is
  shorter, pass a shorter `asset.sentence` (phrase plus a few words) in shotlist.json. R07's `quotes[0].sentence` is
  set to the headline for that reason.
- **Edited capture fields (listed in each JSON's `note`):** R01/R07 sentences set to the headline (the tool picked up
  nav text); R02/R06/R10 sentences cleaned (trimmed start, link spacing). R02/R06 were shot with TRM's nav header
  hidden (it overlapped the date); R10 with BNN's empty lead video player hidden (headless shows it black).
- **Dark pages:** R03–R05 (Binance blog renders in dark mode): use the receipt `mode: "dark"`.
- **Logos:** `04-visuals/logos/Circle.png` (for light backgrounds) and `Circle (on dark).png` come from Circle's
  official brand kit (circle.com/pressroom#brandkit, circle-logo-2024.zip). Wikidata has no logo for Circle, and the
  logos.py Commons fallback for "Circle (company)" returns ABC's logo, so the script wasn't used for this one.
  sheet.jpg was rebuilt with all 6 logos.
- **FBI logo fixed:** `Federal Bureau of Investigation.png` was the "Today's FBI" TV logo (Commons search fallback);
  now the FBI seal (Commons "Seal of the Federal Bureau of Investigation.svg", public domain).
