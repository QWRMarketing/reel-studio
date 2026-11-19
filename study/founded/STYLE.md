# @founded style spec (measured 18 Nov 2026 from 4 reels)

Reels: Df2Q9O_ujIL (Alex Karp / Palantir), De9ykdsOC_X (Wang / Wu / Yan "next PayPal Mafia"), DZSaSp8teyn (Anwar Pervez / Bestway), DcT81r7Otdh (Alexandr Wang yogurt). Files and machine-critic JSON are in this folder (`critic/`, `asr/`, `frames/`).

## Format and pace
- 1080x1920, 24 fps (one at 29.97), 58-87 s, -14 LUFS integrated, loudness range only 1.8-2.8 LU (heavily compressed).
- Narration: one calm, low male voice, continuous, 2.84-3.12 words/s, no pause longer than 0.35 s.
- Cuts: median shot 0.67-0.85 s (p10 0.33-0.5 s, p90 1.2-1.75 s). The Wang/Wu/Yan reel is faster (median 0.17 s with flicker effects). Cuts land on word onsets.
- Camera: mostly locked or a very slow push; zoom rate is near 0 on the median shot.

## Captions (the signature)
- White, centred, the text block at 48.8-50.1 % of the height on every reel. Never moves.
- Two faces in one line: a bold tight grotesk (Helvetica Now / Neue Haas look; cap height ~40 px, so ~55 px font at 1080 wide, tracking about -0.045 em) for the key nouns and numbers, and a thin high-contrast italic serif (Editorial / Instrument Serif look) for connecting words ("This **company's**", "reportedly helped **locate**", "Karp's **mother**", "a **Jewish** pediatrician."). Older reels use ALL-CAPS bold instead.
- 2-5 words per phrase, built word by word as spoken; the line re-centres as each word lands. Phrase width median 300-380 px.
- No box and no dark halo: the ring of pixels around the text is the same brightness as further out (ratio 1.00). The footage is chosen and framed so a dark or calm area sits behind the words.
- One red box (#DF052A, white serif italic) for a key phrase ("single corner shop").
- Money counts: serif italic number counting up ("$10.8" to "$14.3") with a small bold caps unit ("BILLION").

## Picture and grade
- Low-key and warm: luma p1 ~10-20, p50 ~44-66, p99 ~186-193. Blacks lifted, highlights rolled off around 190-200, so the pure-white captions are always the brightest thing on screen.
- Warm highlights (b* +12 to +16), slightly red-warm shadows (a* +8). Light vignette (corners ~0.9 of the centre).
- Finish over everything, captions included: an RGB split (red/cyan fringe ~1-2 px), plus a static texture. The newest reel uses horizontal scanlines (period 7.36 px); the Wang/Wu/Yan reel uses a halftone dot screen (period 3.85 px at 22.5 deg).
- Footage: cinematic, shallow depth of field, golden-hour or practical light. Many recreations are AI-generated (labelled "AI content"); the rest are real photos and receipts, drone aerials of campuses, archival colourised film.
- Devices: an inverted cyan "photo window" over a real face; a HUD drone overlay on a satellite image; paper-collage maps with handwritten notes; text tracked onto surfaces in 3D; full-frame red slates ("That's", "crossed paths"); white cards with one company logo (PayPal, In-Q-Tel); a black slate with one caption ("HIS YOGURT.").
- A small wordmark sits top-left on the newer reels (theirs; don't copy it).

## Kino build notes (from the Dario Amodei cut)
- Kit: `%USERPROFILE%\.kino\Projects.nosync\S3CpFx2l0P\founded.tsx` (Shot, Cap, Name, Slate, Card, Count, Paper, Finish). The generator is `reels\dario-trillion\build\storyboard.py`.
- Kino isolates each root Sequence, so a separate blend-mode "grade" layer paints opaque over the footage. The grade has to live inside each Shot.
- Fonts: TeX Gyre Heros Bold and Instrument Serif Italic, imported as library fonts and loaded with `@remotion/fonts` and `kino:` URLs.
