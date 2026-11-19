---
name: edo-voiceover
description: Stage 3 of the edo reel machine. Gets the voice-over for an approved edo script (the user's own recording, ElevenLabs, or local Chatterbox), then aligns it to the script with WhisperX. It produces word timings in the script's exact spelling, a timed beat list and a pace check (2.7–3.1 words/s, gap-free hook). Use after the script is approved, when the user drops in a recording, asks for a TTS take, says the VO is too slow or fast, or captions show wrong words or timings.
---

# edo voice-over

Reads `02-script/SCRIPT.md` (APPROVED) and `beats.json`. Writes `03-voice/vo.wav`, `words.json`,
`beats-timed.json`, `vo-check.txt`. Every later block runs on this clock, so get it right before cutting.
Who does what: the **user** records (preferred) or approves a TTS take; **local WhisperX** times every word;
**Claude** reads the check and decides; **Kino** is not needed here (0 calls) unless TTS goes through `fal`.

## Route A (preferred): the user's own voice
edo is a personal voice ("I'll say it.", "Wow."), so a real voice carries the opinion lines best.
Recording notes to give the user:
- Quiet small room, phone 15–20 cm from the mouth, slightly off-axis; record WAV/M4A at 48 kHz.
- Read at about 3 words a second: brisk, conversational, falling at the ends of lines. No pause inside the hook.
  Take a real breath only at the pivot line and before the close.
- Say numbers exactly as written in the script. One take per paragraph is fine; we join them.
Then: put the file at `03-voice/vo.wav` (convert: `ffmpeg -i in.m4a -ar 48000 -ac 1 03-voice/vo.wav`). If it is
noisy or roomy, run the `voice-and-audio` skill's cleanup (or Kino's speech-restoration skill guidance) first.

## Route B: Artlist voice (Eleven v3), matched to edo (used for the first reel, "the memory makers")
1. **Match the voice by numbers, then by ear.** Artlist `list_voices {gender: "MALE", perPage: 100}` (the result is
   saved to a file), then
   `python -I scripts/voice_match.py rank <that file> --ref-f0 134 --ref-range 12.5 --ref-centroid 1545`. It ranks
   English adult voices by distance to edo's voice print (pitch 119–148 Hz, 11–14 semitones of range, ~1545 Hz
   brightness). On 2026-11-06 the closest were Explore, Mentor, Chipper, and Mark (Natural Conversations). Put the
   previews next to an edo clip in `03-voice/voice-candidates/` and let the user pick. (The Artlist voice "Gloom" used
   in the Fei-Fei edo build is **female**, so it isn't an edo match.)
2. **Test the hook only** (~24 credits for 2 lines): `get_generation_cost` first, then `generate_voiceover` with
   `settings: {voice_stability: 0.35}`. Lower stability gives the expressive, edo-like read. Then
   `python -I scripts/voice_match.py check <take>`.
   - Explore at 0.35 measured 3.10 words/s (edo's pace) but 160 Hz, higher than edo.
   - Fix pitch in post rather than re-generating: `ffmpeg -i in -af "rubberband=pitch=0.917:formant=preserved" out.wav`
     (−1.5 semitones, landing at 143 Hz). Stay within ~±2 semitones, beyond which it sounds processed; aim for the
     upper half of the reference range.
3. **Full take:** quote first (a ~290-word script ≈ 326 credits), then generate with the same settings, download it
   (`download_generation`), apply the same pitch shift, save it as `03-voice/vo.wav`, and record everything in
   `03-voice/voice.json`. A cost above the confirmation threshold returns `confirmation_required`: show the user the
   cost and only re-call with `confirmCost: true` after they say yes.

## Route B2: ElevenLabs direct
- Direct API (no Kino calls): the docu-reel engine's `tools/tts.mjs` uses `ELEVENLABS_API_KEY` /
  `ELEVENLABS_VOICE_ID` from the environment (the user sets them; never ask for keys in chat). Model v3/v4 with
  stability ~0.35–0.45, style ~0.3; generate per paragraph so a bad line can be redone alone.
- Through Kino: `fal` endpoint `elevenlabs/tts/eleven-v4`. Costs money and ≥ 2 Kino calls; check `pricing` first
  and get the user's OK.
- Voice choice: a dry, low-mid male or female read, not "announcer". Past edo builds used ElevenLabs voices
  "Brian" then "Gloom" (Fei-Fei Li cut); keep the same voice across reels once chosen.

## Route C: local Chatterbox (free)
Use the `voice-and-captions` skill (Chatterbox Turbo, voice from a 10 s reference of the user's own voice, with
consent). Good for drafts and timing tests before the real recording.

## Align and check
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-voiceover/scripts/align.py" "reels/<slug>"
```
First run transcribes with WhisperX large-v3 on the GPU (~1 min for 90 s) and caches `whisperx.json`.
Read `vo-check.txt`:
| Line | Good | If not |
|---|---|---|
| words/s | 2.7–3.1 (the hits: 3.02, 3.12) | < 2.6: re-record faster or shorten gaps (below); > 3.25: it will feel rushed under fast cuts, re-take the dense lines |
| hook gaps > 0.35 s | none (a deliberate beat after a 1–3 word opener like "I'll say it." is fine; log it) | re-take the hook |
| gaps > 0.5 s | a few, at the pivot or before the close | tighten (below) |
| said differently / not heard | none | the reader changed words: re-take, or update SCRIPT.md if the new wording is better (then re-lint) |
| re-timed by interpolation | few, usually numbers | open `words.json` and spot-check those words against the waveform (Audacity or `ffplay -ss`) |

Tighten long gaps without re-recording (keeps pitch; only gaps > 0.45 s outside the pivot/CTA):
`ffmpeg -i vo.wav -af "silenceremove=stop_periods=-1:stop_duration=0.45:stop_threshold=-40dB:stop_silence=0.25" vo_tight.wav`
then re-run align on the new file. Never time-stretch the whole VO more than ×1.05 (it starts to sound processed).

Done when the check says PASS (or the user waives a CHECK in LOG). Set the stage `done`.

## Roadblocks
| Problem | Fix |
|---|---|
| WhisperX prints torchcodec / pyannote warnings | harmless on this machine; only a missing output JSON is a failure (re-run once; check the audio plays) |
| A long silent lead-in shifts everything | trim it: `ffmpeg -ss <first word − 0.15> -i vo.wav …` and re-align |
| Names mis-heard ("Teal" for Thiel) | fine: words.json uses the script spelling; only the timing comes from audio |
| Two takes joined with a click | crossfade 10 ms at the join (`acrossfade=d=0.01`) |
| VO longer than 112 s | the script is too long; go back to edo-script, don't speed the voice |
