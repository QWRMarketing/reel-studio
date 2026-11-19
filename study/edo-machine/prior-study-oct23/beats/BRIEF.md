# Beat-sheet brief — @edo.growth study (2026-10-23)

We are reverse-engineering the top 12 reels (by views) of Instagram @edo.growth into a measured edit-style spec,
the way `.\study\beats\*.md` did for @metromedia.house. Read the first ~70 lines of
`.\study\beats\DclpjyxhKF6.md` for the format and depth expected. One beat sheet per reel.

## Inputs per reel (folder `.\study\edo\`)
- `reels/<id>.mp4` — the reel. `reels/<id>.info.json` — yt-dlp metadata (caption text in `description`).
- `data/meta.json` — views, likes, date, size, fps, duration for all 12.
- `transcripts/<id>.wx.json` — WhisperX word timings; `transcripts/<id>.txt` — plain transcript.
- `critic/<id>.json` — machine measurements (cuts, per-shot luma/sat/zoom/motion/CLIP, audio RMS curve, speech wps).
- `beats/<id>.shots.md` — one row per detected shot: start, length, words said over it, luma, sat, zoom.
- `beats/<id>.shots.jpg` — one numbered frame per shot (label = shot # and start second).
- `sheets/<id>.1fps.jpg` — 1 frame per second.
- To look closer, extract frames yourself, e.g.
  `ffmpeg -v error -y -ss 12.4 -i reels/<id>.mp4 -frames:v 1 ./study/edo/type/<id>_12.4.png`
  or a strip: `-ss 11 -t 1.5 -i … -vf "fps=15,scale=320:-2,tile=6x4"`. (ffmpeg's drawtext is broken on this machine.)
  Audio: `ffmpeg -i reels/<id>.mp4 -af ebur128 -f null -` or `astats`, or the critic JSON's `audio.rms_curve`.
  Python with numpy/opencv: `.venv/Scripts/python.exe -I <script>` (keep scripts outside reels/).

## Write `beats/<id>.md` with
a. **Header** table: views / likes / comments, posted, duration + format (w×h, fps), VO words + words/s, topic,
   hook line (0–5 s), closing line, CTA (spoken / on screen), Instagram caption style, the hook mechanic.
b. **Structure map**: beat | time | what is said | what is on screen (hook, name reveal, story, pivot, receipts,
   twist, payoff, CTA…). Note any source-audio inserts (real people's voices, film lines) with times.
c. **Shot table**: every shot from `<id>.shots.md` — # | time | VO over it | visual (what the picture is: film clip
   — name the film if you recognise it —, archival/interview, stock, news headline crop, screen recording, logo on
   black, black slate, big number, title card, photo board…) | device tag | on-screen text (exact, with size class
   S/M/L/XL and any box/highlight/strike/pill) | transition | camera/motion | logic (LITERAL / METAPHOR / RECEIPT /
   POP-CULTURE / EMOTION / BRIDGE).
d. **Devices inventory**: each recurring device with count, timecodes and exact mechanics measured from frames
   (entrance frames, position as fraction of frame, size in px at the reel's height, colours as hex, dim level,
   count-up start→end and duration, how long it holds, whether it survives a cut).
e. **Type & captions**: face (identify by letterforms), weight, size, position, line width, how words appear,
   key-word treatment, what gets boxed/emphasised and why, punctuation, case.
f. **Sound**: music bed character and level under VO, drops/swells, SFX (whooshes, risers, hits, clicks) with
   times, silences, source inserts.
g. **Grade & finish**: brightness/saturation (from critic), grain, vignette, letterbox, film look.
h. **What makes it work** (3–6 bullets) and **what differs** from the other reels you were given.

Be precise and evidence-led (timecodes, measured values). Don't invent what you can't see — say "unclear".
Don't modify anything outside `study/edo/beats/` and `study/edo/type/`.

## Return (your final message, ≤ 400 words per reel)
Per reel: hook line, structure in one line, the 5–8 signature devices with their key numbers, caption/type spec,
sound spec, CTA, and anything surprising. Plain text, no preamble.
