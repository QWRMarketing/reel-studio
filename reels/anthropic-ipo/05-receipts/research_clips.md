# Dario Amodei: candidate soundbites for the Anthropic IPO reel

Researched 2026-11-19. Nothing was downloaded except YouTube caption text (for timing).

## How the timings were made

- **Wording.** Each quote is checked against the video's YouTube ASR track (`en-orig`, real per-word timestamps). Where one exists, it is also checked against a published transcript: lexfridman.com, dwarkesh.com, or cbsnews.com for 60 Minutes and the Pentagon interview. Quotes keep his actual stutters (for example "I'm I'm"), so the cut points avoid them.
- **Precision.** Start and end times come from per-word ASR timestamps and are accurate to about ±0.3 s. Add 0.3–0.5 s of padding on each side when you cut.
  - Exception: CNN `zju51INmW7U` has no ASR track. Its times are caption-line level, accurate to about ±0.5 s.
- **Speaker.** Unless a row says otherwise, the speaker is confirmed as Dario through a labelled transcript (Lex, Dwarkesh, CBS Pentagon), a news article quoting him by name, or a one-on-one question-and-answer turn. Interviewer lines appear only in rows marked "exchange".
  - **Inferred only:** row 14 (Bloomberg) and the roadshow and 60 Minutes cigarette rows in Reserves. Confirm these by ear.
- **Framing.** Nothing was looked at visually. Logos, lower-thirds and whether Dario is on camera are all **not visually verified**. The notes say what to expect, and you should check each clip when you cut it.
- **Download pattern.** This pattern uses the padded window:
  `yt-dlp --download-sections "*17:44.8-17:53.0" --force-keyframes-at-cuts -f "bv*+ba/b" -o "%(id)s_%(section_start)s.%(ext)s" https://www.youtube.com/watch?v=nvXj4HTiYqA`

---

## Top 15 (best first)

| # | Verbatim quote (the cut) | Speaker | Show / episode | Date | Video ID | Start → end (dur) | Theme | Wording conf. | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | "So, I think there's a 25% chance that things go really, really badly and a 75% chance that things go really, really well." | Dario | Axios AI+ DC Summit: "Anthropic's Dario Amodei & Jack Clark & Axios' Jim VandeHei" | 17 Sep 2025 | `nvXj4HTiYqA` | **17:45.3 → 17:52.6** (7.3 s). For the 25% part only: 17:45.3 → 17:49.6 (4.3 s) | 1 Risk | High: ASR matches Axios's own headline quote | Official Axios channel. Three people on stage; the next voice, at 17:57, is **Jack Clark**, so don't run past 17:53. He is answering a "pdoom" question. To include the lead-in "I'm relatively an optimist", start at 17:43.2. |
| 2 | "I won't lie to you. There are real dangers." | Dario | CBS Sunday Morning: "Extended interview: Dario Amodei" (Jo Ling Kent) | 13 Sep 2026 | `hQR_VJF6ukk` | **22:21.4 → 22:23.8** (2.4 s) | 5 Honesty / 1 | High: ASR plus CBS's aired cut | Strongest honesty line. One-on-one at Anthropic HQ. The same take is in the aired package `h0x7KpG4Lf0` at 00:16.9 → 00:19.2, which probably carries a CBS lower-third. |
| 3 | "...for too long the industry lied to people about the fact that this technology had risk." | Dario | Same as #2 | 13 Sep 2026 | `hQR_VJF6ukk` | **22:25.1 → 22:32.4** (7.3 s; pauses at "industry" and "people" can be trimmed) | 5 Honesty | High | It follows #2 straight away, with a stutter ("And and I think") at 22:23.8–22:25.1. For one continuous clip use 22:21.4 → 22:32.4 (11 s). Aired package: `h0x7KpG4Lf0` 00:16.9 → 00:28.2. |
| 4 | "I'm deeply uncomfortable with these decisions being made by a few companies, by a few people." | Dario | 60 Minutes: "Anthropic CEO warns that without guardrails, AI could be on dangerous path" (Anderson Cooper) | 16 Nov 2025 | `aAPpQC-3EyE` | **13:18.6 → 13:23.8** (5.2 s; cut in at "deeply" to drop "I'm I'm") | 1 / 4 | High: cbsnews.com article quotes it | **Exchange option:** Cooper asks "Like, who elected you and Sam Altman?" (13:23.8 → 13:26.4), and Dario answers "No one. No one. Honestly, no one." **13:26.4 → 13:28.3** (1.9 s). The 60 Minutes bug is likely. |
| 5 | "...never let your company be worth a single dollar more than it's really worth" | Dario | JPMorgan IPO fireside with Jamie Dimon (livestreamed on X), clip "Anthropic CEO Reveals Why He Wants An IPO Now" (NDTV Profit) | 13 Nov 2026 | `l813jxkpFM0` | **01:27.2 → 01:32.2** (5.0 s). With lead-in "it was all versions of something like": 01:24.7 | 4 IPO | High (ASR) | Answer to Dimon's "why now?" (see #13). NDTV Profit is a third-party upload, so expect an NDTV bug. Same moment in the full re-upload `mNIYbP3LRpM` (10baggers, **unofficial**): 31:03.3 → 31:08.1. The official source is the Anthropic/JPMorgan livestream on X. |
| 6 | "What if the country of geniuses comes, but it comes in mid-2028 instead of mid-2027? You go bankrupt." | Dario | Dwarkesh Podcast: "Dario Amodei — 'We are near the end of the exponential'" | 13 Feb 2026 | `n1E9IZfvGMA` | **55:49.3 → 55:56.0** (6.7 s) = 3349.3–3356.0 s | 3 Money / compute | High: dwarkesh.com labelled transcript plus ASR | Why Anthropic doesn't buy $10T of compute. Shorter alternatives from the same answer: **"if you're off by only a year, you destroy yourselves"** 55:17.7 → 55:20.9 (3.2 s); **"We're buying a lot. We're buying a hell of a lot."** 55:23.4 → 55:25.8 (2.4 s). Studio podcast. |
| 7 | (Exchange) Cooper: "You've said AI could wipe out half of all entry-level white-collar jobs and spike unemployment to 10 to 20% in the next one to five years." Dario: "Yes, that is, that is, that is the future we could see if we don't become aware of this problem." | Cooper, then Dario | 60 Minutes (as #4) | 16 Nov 2025 | `aAPpQC-3EyE` | Question **02:10.2 → 02:18.6**; answer **02:18.6 → 02:24.8** (6.2 s; to avoid the stutter, cut in at "the future" 02:20.6) | 2 Jobs | High (ASR) | Dario never says the figures himself in any clip found (see the jobs note below). **Dario-only alternative:** "And my worry is that it'll be broad and it'll be faster than what we've seen with previous technology." 02:48.2 → 02:55.4 (7.2 s; cbsnews.com quotes it). |
| 8 | "Disagreeing with the government is the most American thing in the world" | Dario | CBS News: "Full interview: Anthropic CEO responds to Trump order, Pentagon clash" | 28 Feb 2026 | `MPTNHrq_4LU` | **24:18.6 → 24:21.9** (3.3 s) | 4 Pentagon | High: the cbsnews.com full transcript has every line in this row | The same interview is on Face the Nation as `C7StaQUWTwc`, at the same time (24:18.6 → 24:21.9). Other lines from the same interview: **"We're not going to move on those red lines."** 22:57.9 → 23:00.4 (the transcript writes "gonna"); **"One is domestic mass surveillance."** 01:30.1 → 01:32.9; **"Case number two is fully autonomous weapons."** 02:06.7 → 02:09.8; **"the AI systems of today are nowhere near reliable enough to make fully autonomous weapons"** 02:35.9 → 02:42.6. A 1:09 CBS short, `QFDz6q-Qthk`, has "...we wanted to stand up for American values" at 00:38.8 → 00:41.4. |
| 9 | "...losing control of agents. Those aren't marketing. Those are, we're really serious about those risks." | Dario | JPMorgan IPO fireside (as #5), full re-upload "Anthropic IPO roadshow - CEO Dario Amodei in Conversation with Jamie Dimon" | 13 Nov 2026 | `mNIYbP3LRpM` | **35:00.1 → 35:06.2** (6.1 s). From "Those aren't marketing": 35:02.3 → 35:06.2 (3.9 s) | 1 Risk, said to IPO investors | High (ASR) | The risk warning delivered at the IPO pitch itself. This upload is **unofficial** (10baggers), so check rights and look for a cleaner copy (the X livestream). Times are relative to this upload. |
| 10 | "I'm aware of my position that I'm building this technology while also expressing concerns about it." | Dario | CNN AC360: "AI company's CEO issues warning about mass unemployment" (Anderson Cooper) | 29 May 2025 | `zju51INmW7U` | **02:51.8 → 02:56.9** (5.1 s, ±0.5 s) | 1 Risk ("the person selling it") | High: CNN human captions | Remote interview, so expect a CNN bug and split-screen. Same interview: **"I think we do need to be raising the alarm."** 05:49.6 → 05:51.9; **"We're not going to prevent it just by saying everything's going to be okay."** 05:59.8 → 06:02.6. |
| 11 | "...hundred billion dollar clusters, and I think all of that actually will happen." | Dario | Lex Fridman Podcast #452 | 11 Nov 2024 | `ugvHCXCOmm4` | **18:52.0 → 18:55.9** (3.9 s) = 1132.0–1135.9 s | 3 Money / scale | High: lexfridman.com paragraph (00:18:23) plus ASR | The sentence before has stutters ("build hundred, hundred billion dollar, uh, hundred billion dollar clusters"), so cut in on the clean second "hundred". The same answer has "...roughly $1 billion scale, plus or minus a factor of three" at about 18:30–18:34. |
| 12 | "...the race to the bottom doesn't matter who wins because we all lose" | Dario | Lex Fridman Podcast #452 | 11 Nov 2024 | `ugvHCXCOmm4` | **1:35:24.2 → 1:35:27.9** (3.7 s) = 5724.2–5727.9 s | 3 Race | High: transcript paragraph (01:34:48) plus ASR | Spoken: "in the race to the bottom doesn't matter who wins because we all lose". Pairs with "Race to the Top" (Lex 00:20:58). |
| 13 | "I think there's a few reasons to go public right now... just the biggest one, it goes back to these compute bets" | Dario | JPMorgan IPO fireside (as #5) | 13 Nov 2026 | `l813jxkpFM0` | **00:13.7 → 00:20.8** (7.1 s; stutters "to to" and "I I think I think") | 4 IPO / 3 | High (ASR) | Same in `mNIYbP3LRpM` at 29:49.9 → 29:57.5. He goes on: "the more cash we have on hand... the more buffer we have between those two things". Also in `mNIYbP3LRpM`: **"compute is the deepest business dilemma that the company faces"** 16:00.9 → 16:06.4 (contains "is is" and "that that that that"). |
| 14 | "I think we could have this very unusual combination of very fast GDP growth and high unemployment" | Dario (**inferred**) | Bloomberg Originals, The Circuit (Emily Chang): "Inside the Mind of Anthropic CEO Dario Amodei, Extended Interview" | 17 Jun 2026 | `x2VHFgyawPE` | **27:57.8 → 28:05.3** (7.5 s). Tight, "very fast GDP growth and high unemployment": 28:01.3 → 28:05.3 | 2 Jobs | High wording; **speaker inferred** | Narrator voice-over sits on both sides of this line, and there is no transcript to confirm it is Dario, so check by ear. **Editorial flag:** 20 s later (28:26–28:34) he complains that the original jobs clips "always get cut out of context in like the 3 seconds". Also usable: **"I'm still pretty concerned. I'm still the same order of concern."** 29:17.4 → 29:20.8. Expect a Bloomberg bug. |
| 15 | "...there was a need to warn the world about it and to speak honestly and in candid terms about it." | Dario | Axios AI+ DC Summit (as #1) | 17 Sep 2025 | `nvXj4HTiYqA` | **03:30.0 → 03:34.7** (4.7 s) | 5 Honesty / 2 Jobs | High (ASR) | The on-camera form of his "duty to be honest" idea (see the honesty note below). Context: why he went public about job losses. Same answer, about jobs: "white collar entry level jobs have contracted already by 13%" 02:43.4 → 02:46.9. |

---

## Reserves

| Verbatim quote | Speaker | Source | Video ID | Start → end | Theme | Notes |
|---|---|---|---|---|---|---|
| "It has always been very strange that this technology is being built by, by a private company." / "And the strangest thing about it is I agree with them. I'm uncomfortable." | Dario | CBS Sunday Morning ext. (13 Sep 2026) | `hQR_VJF6ukk` | 18:22.8 → 18:29.8 / **18:33.5 → 18:37.3** | 4 Business vs mission | Two months before an IPO, this works as irony. Aired package: `h0x7KpG4Lf0` ~03:50 → 04:04.7. |
| "And it starts with telling the truth. And the truth is there are risks. Risks are real." | Dario | CBS Sunday Morning ext. | `hQR_VJF6ukk` | 22:40.5 → 22:47.4 (7 s) | 5 Honesty | Comes 8 s after #3, in the same answer. |
| "It's a warning sign that we need to slow down." | Dario | CBS Sunday Morning ext. | `hQR_VJF6ukk` | 03:12.5 → 03:15.6 (3.1 s) | 1 | September 2026, after his "slow down" essay. Aired package: `h0x7KpG4Lf0` 01:24.3 → 01:27.6. |
| "...you could end up in the world of, like, the cigarette companies or the opioid companies, where they knew there were dangers, and they didn't talk about them" | **Unclear: confirm by ear** | 60 Minutes (16 Nov 2025) | `aAPpQC-3EyE` | 03:59.3 → 04:06.2 (6.9 s). Tight version, "the cigarette companies or the opioid companies, where they knew there were dangers": 04:00.9 → 04:04.9 | 5 Honesty | Would be a top-5 honesty clip if it is Dario's voice. The Guardian and Breitbart attribute the cigarette line to Dario. OfficeChai attributes the two sentences before it ("the worst version of outcomes..." and "it's unusual for a technology company...", from 03:35) to **Daniela Amodei**, and the captions show no speaker change before "you could end up". Listen: if the voice is female, drop it. |
| "...it's a country of geniuses in a data center, just the national security implications of that are absolutely staggering" / "this could control the fate of nations" | Dario | Axios AI+ (17 Sep 2025) | `nvXj4HTiYqA` | 14:26.4 → 14:33.3 / 14:35.1 → 14:37.2 | 3 | Cleanest on-camera "country of geniuses". Dwarkesh 2026 has "what I call kind of country of geniuses in a data center, I'm at like 90% on that" at 13:59.2 → 14:04.6, but with fillers. |
| "...some of the other companies have not written down the spreadsheet, that they don't really understand the risk they're taking. They're just kind of doing stuff because it sounds cool." | Dario | Dwarkesh 2026 | `n1E9IZfvGMA` | 53:07.7 → 53:15.1 (7.4 s) | 3 Race / money | A dig at competitors' capex. |
| "I worry about economics and the concentration of power. That's actually what I worry about more, the abuse of power." | Dario | Lex #452 (cold open) | `ugvHCXCOmm4` | 01:06.0 → 01:14.1 (8.1 s). Short version, to "...concentration of power": 01:06.0 → 01:10.5 | 1 | The same take appears in context at 2:40:21. After Lex's line, Dario says "Yes, it's very frightening. It's very, it's very frightening." at 01:23.2 → 01:27.9. Also from Lex: "it's actually kind of dangerous to cry wolf" at 1:04:08.9 → 1:04:11.2. |
| "...we could have a world where there's enormous growth, but at the same time there's concentration of wealth." | Dario | JPMorgan IPO fireside (unofficial re-upload) | `mNIYbP3LRpM` | 33:23.9 → 33:29.8 (5.9 s) | 2 / 4 | Said while explaining the 5% "public benefit fund". |
| (Exchange) Chang: "...is that not how revolutions start?" Dario: "Yeah. No, this is the outcome we want to prevent." | Chang, then Dario | Bloomberg Circuit (17 Jun 2026) | `x2VHFgyawPE` | Question 33:13.0 → 33:17.6; answer 33:17.6 → 33:19.6 | 2 Jobs | One-on-one turn. |
| "I believe it will reach that level, that it will be smarter than most or all humans in most or all ways." | Dario | 60 Minutes | `aAPpQC-3EyE` | 01:00.0 → 01:06.1 (6.1 s) | 1 / 3 | Spoken as "I I believe". |
| "If humans can use AI to cure cancer, an evil human can use AI to make a bioweapon or do a cyber attack. We cannot succeed if we don't address these risks." | **Not confirmed** (probably Dario) | Anthropic IPO roadshow video (re-upload "Anthropic IPO Roadshow Video - Dario Amodei", channel h8ku, 11 Nov 2026) | `sQCZJixZ2Zs` | 00:58.5 → 01:10.9 (12.4 s). Second sentence only: 01:07.3 → 01:10.9 | 1 Risk, from the IPO video itself | First person and it opens the video, but there is no transcript or article confirming the speaker. Music bed underneath. Unofficial upload. Verify before using. |

---

## Notes by theme

- **Theme 1, "we might be building something dangerous".** No verified on-camera clip uses those exact words. The closest are:
  - #1, the 25% line
  - #9, "those aren't marketing"
  - #10, "building this technology while also expressing concerns"
  - #2, "There are real dangers".
- **Theme 2, "half of entry-level white-collar jobs / 10–20% unemployment".**
  - All caption files on disk were searched. In every on-camera source the **interviewer** reads these figures:
    - Axios 00:39 (VandeHei)
    - CNN 00:36 (Cooper)
    - 60 Minutes 02:10 (Cooper)
    - Bloomberg 28:15 (narrator/Chang)
  - Dario confirms the figures, as in #7, but never says them himself.
  - The figures first appeared in Axios's print interview of 28 May 2025.
  - **No clip of Dario saying the numbers himself was found.** Davos 2026 and Hard Fork were not checked.
- **Theme 3, money and scale.** The 2023 Dwarkesh episode (`Nlkk3glap_U`) was checked:
  - The "$10 billion training runs" phrase is **Dwarkesh's question** (01:01:37), not Dario's line.
  - Dario's investor/LTBT line ("this body of random people could move Anthropic in a direction that's totally contrary to shareholder value", ~1:48:50) is heavily filled in the real audio ("oh my God like this this you know this body of random people or to them random people could like you know could could move..."), so it isn't usable.
  - Use #6, #11 or #13 instead.
- **Theme 4, Pentagon.** The CBS interview of 27–28 Feb 2026 (#8) is the on-camera source, checked against the cbsnews.com full transcript. The red lines there are "domestic mass surveillance" and "fully autonomous weapons".
- **Theme 5, honesty.**
  - The "duty" sentence is **print only**, from Axios "Behind the Curtain: A white-collar bloodbath" (VandeHei and Allen, 28 May 2025). No video of it was found.
  - An exact-phrase web search for **"duty and an obligation to be honest about what is coming"** returns that Axios article, so that fragment is verified. The article itself returned 403 to this fetch.
  - The opening words commonly quoted ("We, as the producers of this technology, have a...") are **not verified here**.
  - On-camera equivalents, in order of strength:
    - #2 / #3 (CBS, "I won't lie to you... the industry lied")
    - #15 (Axios, "speak honestly and in candid terms")
    - the CBS reserve "it starts with telling the truth"
    - the 60 Minutes cigarette/opioid line, if the voice is Dario's.
- **IPO / going public.**
  - These lines all come from the JPMorgan/Dimon fireside of 13 Nov 2026: #5, #9, #13 and the wealth reserve.
  - That event was livestreamed on X. On YouTube only third-party copies were found: NDTV Profit `l813jxkpFM0` (clip) and 10baggers `mNIYbP3LRpM` (full, unofficial).
  - CNBC's two YouTube pieces from that day (`w9Pdanfq0-c`, `yMlsX9l4YSI`) are reporter stand-ups with **no Dario audio**.

## Sources used for wording

- Lex Fridman transcript (paragraph timestamps match the YouTube video): https://lexfridman.com/dario-amodei-transcript
- Dwarkesh 2026 (labelled transcript, section timestamps only): https://www.dwarkesh.com/p/dario-amodei-2
- Dwarkesh 2023: https://www.dwarkesh.com/p/dario-amodei
- 60 Minutes article (quotes #4 and #7's "my worry..." line): https://www.cbsnews.com/news/anthropic-ai-safety-transparency-60-minutes/
- CBS Pentagon full transcript (all of #8's lines checked): https://www.cbsnews.com/news/anthropic-ceo-dario-amodei-full-transcript
- Axios 25% article: https://www.axios.com/2025/09/17/anthropic-dario-amodei-p-doom-25-percent
- OfficeChai article (opened; attributes the 60 Minutes lead-in to Daniela): https://officechai.com/ai/if-ai-companies-dont-talk-about-safety-they-could-end-up-like-cigarette-companies-anthropic-ceo-dario-amodei
- Seen in search results only (not opened):
  - the Axios 28 May 2025 print interview ("duty" quote)
  - Guardian and Breitbart (cigarette-line attribution)
- The timing source for every row is that video's YouTube caption track (ASR `en-orig`; CNN's human captions).
