# reel-studio

The team's shared machine for faceless documentary and founder-story reels:
- **Skills:** the house styles as Claude Code skills (@founded, Edo, Metromedia, motionmaxxing, stock-picker).
- **Rules:** the house rules in `CLAUDE.md`.
- **Engine:** the Remotion render engine and pipeline tools.
- **Kits:** the Kino kits.
- **Studies:** the measured reference studies.
- **Reels:** every reel's scripts, facts, storyboards and notes.

**New here?** Follow [ONBOARDING.md](ONBOARDING.md).

| Folder | What's in it |
|---|---|
| `.claude/skills/` | The skills Claude loads when you open this folder |
| `CLAUDE.md` | House rules, where things are, how we work together |
| `reels/<slug>/` | One folder per reel: facts, script, voice timings, shot plans, generators, logs |
| `kit/` | Kino kits (`founded/founded.tsx`, caption packs, receipt look, fonts) |
| `engine/` | Remotion engine and pipeline tools (`tools/`) |
| `mm/` | motionmaxxing motion-graphics sources |
| `study/` | Measured references (numbers and transcripts only) |
| `setup/` | `setup.ps1`, Python requirements |

Media (footage, music, voice-overs, renders, reference reels) is never in Git. It lives in the Kino team workspace and the shared drive.

## Licences
- **motionmaxxing:** © its authors, Apache-2.0 (see `.claude/skills/motionmaxxing/LICENSE` and `NOTICE`).
- **Fonts:**
  - TeX Gyre Heros: GUST Font License.
  - Instrument Serif: SIL Open Font License.
  - Akira Expanded (`engine/public/fonts`): check its licence before using it in client work.
- **Kit sound effects** are Artlist-licensed to the owner's account. They are not in this repo; download your own.
- **The reference reels** (@founded, @edo.growth, @metromedia.house) belong to their creators. Only our measurements and notes are here.

Private repo: don't make it public.
