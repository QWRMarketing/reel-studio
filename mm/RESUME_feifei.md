# Resume: Fei-Fei Li / AMD reel (paused 2026-11-02 ~08:30 IST)

## Where it stands
- **Edo version (main Kino project "Fei-Fei Li — AMD (edo)", id `VX6YzHUiiH`):**
  - The edit is FINAL: Gloom voice, all caption placement and QA fixes, the mix rebalanced to 7.3–8.5 LU over the bed.
  - The three motionmaxxing inserts are placed.
  - The export `FeiFei_edo_v1` was rendering at pause time; check whether `Downloads\FeiFei_edo_v1.mp4` exists and plays.
- **Metromedia version (fork project "Fei-Fei Li — AMD (Metromedia)", made by the Metromedia chat):**
  - Phase 2 is in progress: porting the Metromedia type kit (tokens, captions, edo kit parts, four FX scenes, hook captions) onto the final cut.
  - Not exported.
- **Lab projects:** "Metromedia type lab" `49494f60-9857-4863-8bd7-23a5700847d2` and "FX lab" `kqp5pKH71x` (reference only).

## Kino chats that matter (the others are retired)
| Role | Chat id | Notes |
|---|---|---|
| Edit + edo export | `cmvymm8g5000008l69nbd410q` | Fork of "final assembly" |
| Metromedia restyle | `cmvymn7rr000108l69sd7k9an` | Fork of "Metromedia type lab" |

Both have a queued PAUSE note. When they reach it they write:
- the edit chat: a PAUSED section in `%USERPROFILE%\.kino\Projects.nosync\VX6YzHUiiH\HANDOVER.md`
- the Metromedia chat: `%USERPROFILE%\Videos\Kino\feifei-amd\METROMEDIA_PAUSED.md`

Retired, never write to them: `VFpN6rBC-gUQiwf0jAaMO`, `7RrzaVSFLe5qJwRFuguVM`, `lvCX_g2TG7980IEGU5ZWD`, `fxytlnHqYXVYNsyEc_ZFo`.

## To resume
1. Open Kino and this Claude chat. Say "resume".
2. Read the two PAUSED notes (if written) and `Downloads\` for exports.
3. If a chat is stuck after a pause or limit, fork it (`chat::ForkThread`) and send "CONTINUE" with its next steps.
4. **Edit chat:** if `FeiFei_edo_v1.mp4` is missing or broken, re-export `VX6YzHUiiH` and master it with `%USERPROFILE%\Videos\Kino\feifei-amd\master.sh` (−14 LUFS).
5. **Metromedia chat:** finish Phase 2 and screenshot every phrase:
   - words flank the subject, never over her;
   - the inserts' spans (19.50–25.37, 40.25–43.98, 62.25–68.32) stay untouched.
   Then export `Downloads\FeiFei_metromedia_v1.mp4`.
6. Check both exports frame by frame before telling the user.

## Standing rules
- No Kino `fal`/`reapi` runs, ever.
- Real footage only.
- The hook stays real footage (the motion hook insert was rejected).
- Music is Artlist "Dark Dimensions" (no CC bed was good enough). Flag this to the user.

## 2026-11-02 10:27 IST status
- edo: DONE. Downloads\FeiFei_edo_v1.mp4 (-14.0 LUFS, 72.7 s) + _phone copy.
- Metromedia: the chat's render e5e525a4 is gone (not_found). New export started from Claude Code:
  task 020959f1-7a0b-48e0-984d-233482edb56c -> Downloads\FeiFei_metromedia_v1_render.mp4 (stuck "pending", 0 bytes).
- Cause: Kino's servers answer with a Vercel "Security Checkpoint" page (403); every Kino API call returns HTML.
- When it renders: set IN in master_metromedia.sh to FeiFei_metromedia_v1_render.mp4 (or rename the file), run it,
  then frame-check + qa.mjs, make a phone copy. Delete the two 0-byte placeholders.

## 2026-11-02 10:34 IST: BOTH DONE
- Metromedia: the chat's render landed at 10:27 (Downloads\FeiFei_metromedia_v1_raw.mp4); my duplicate errored in the outage.
- Mastered: Downloads\FeiFei_metromedia_v1.mp4, -14.0 LUFS, peak -2.1, 72.7 s. Phone copy _phone.mp4 sent to the user.
- qa.mjs (metromedia targets): all PASS except longest VO gap 0.56 s (WARN) and the 44 s black pivot slate (intended).
- Open judgement call: at 35 s "She built" flanks Fei-Fei on the TED stage, but the letters touch her arms.
