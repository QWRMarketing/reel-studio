import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CHIP, LIFTOUT, TYPE, emWidth, typeStyle, useTypeReady } from "../tokens";

// Receipt looks of our own (not edo's screenshot + push + vignette + black box). See
// .claude/skills/edo-receipts/references/receipt-looks.md. Data comes from edo-receipts/scripts/headline.py:
// the page PNG (kino:<id>), the phrase boxes, the sentence around the phrase and the source (site, date, author).
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EASE = Easing.bezier(0.2, 0.8, 0.2, 1);
const ramp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...CL, easing: EASE });

const norm = (s: string) =>
  s.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”"]/g, "").replace(/[^\w'$%.-]/g, "");

/** Index range of the phrase's words inside the sentence's words (tolerates quotes and punctuation). */
const phraseRange = (words: string[], phrase: string): [number, number] | null => {
  const q = phrase.split(/\s+/).map(norm).filter(Boolean);
  const w = words.map(norm);
  for (let i = 0; i + q.length <= w.length; i++) {
    if (q.every((t, j) => w[i + j] === t || w[i + j].startsWith(t))) return [i, i + q.length - 1];
  }
  return null;
};

const fmtDate = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return isNaN(+d) ? iso.slice(0, 10) : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
};

type Box = { x: number; y: number; w: number; h: number };
type Source = { site?: string; published?: string; author?: string; title?: string };

/** Source chip: outlet · date (· author). Every receipt look carries one, so the proof is attributed on screen. */
export const SourceChip = ({ source, at, showAuthor = false }: { source: Source; at: number; showAuthor?: boolean }) => {
  const f = useCurrentFrame();
  const parts = [source.site, fmtDate(source.published), showAuthor ? source.author : ""].filter(Boolean);
  if (!parts.length) return null;
  return (
    <div name="Source chip" style={{ display: "inline-block", padding: `${CHIP.padY}px ${CHIP.padX}px`, background: CHIP.fill,
      borderRadius: CHIP.radius, border: CHIP.border, ...typeStyle(TYPE.chip, TYPE.chip.size), whiteSpace: "nowrap",
      opacity: ramp(f, at, at + LIFTOUT.chipIn), translate: `${ramp(f, at, at + LIFTOUT.chipIn, -16, 0)}px 0` }}>
      {parts.join("  ·  ")}
    </div>
  );
};

/**
 * B · Lift-out. The real page shows sharp for a beat (proof it exists), then falls back into a dark blur while the
 * camera drifts toward the phrase; the sentence is re-set big in the editorial serif, word by word; a marker sweeps
 * across the key phrase (italic, dark ink); the source chip slides in under it.
 *   at          frame the first word appears (default: as the page finishes falling back)
 *   highlightAt frame the marker starts (default: just after the phrase's last word appears); set it to the VO
 *               onset of the phrase when the voice reads it
 */
export const LiftOut = ({ src, sentence, phrase, source = {}, boxes = [], at, highlightAt, showAuthor = false }: {
  src: string; sentence: string; phrase: string; source?: Source; boxes?: Box[]; at?: number; highlightAt?: number;
  showAuthor?: boolean;
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const ready = useTypeReady();
  const L = LIFTOUT;
  const hold = L.pageHold, fallEnd = L.pageHold + L.fall;

  // camera: drift toward the phrase while the page falls back, then keep creeping in
  const b = boxes[0];
  const cx = b ? b.x + b.w / 2 : 720, cy = b ? b.y + b.h / 2 : 540;
  const z = f < fallEnd ? ramp(f, 0, fallEnd, 1, 1.06) : interpolate(f, [fallEnd, Math.max(fallEnd + 1, durationInFrames)], [1.06, 1.1], CL);

  const words = sentence.split(/\s+/).filter(Boolean);
  const pr = phraseRange(words, phrase);
  const start = at ?? fallEnd - 2;
  const appear = (i: number) => start + i * L.wordStep;
  const hl = highlightAt ?? (pr ? appear(pr[1]) + 6 : appear(words.length - 1) + 6);

  // fit: shrink until the sentence fits maxLines of the column (8 % slack for word wrapping), never below minSize
  const role = TYPE.liftout;
  const colPx = 1440 * L.column;
  const size = ready
    ? Math.max(L.minSize, Math.min(role.size, (L.maxLines * colPx) / (emWidth(role, sentence) * 1.08)))
    : role.size;
  const pad = L.markerPad;

  return (
    <AbsoluteFill name="Receipt · Lift-out" style={{ background: "#0b0b0b", overflow: "hidden" }}>
      <AbsoluteFill name="Page" style={{ transformOrigin: `${cx}px ${cy}px`, scale: String(z) }}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover",
          filter: `blur(${ramp(f, hold, fallEnd, 0, L.blurTo)}px) brightness(${ramp(f, hold, fallEnd, 1, L.dimTo)})` }} />
      </AbsoluteFill>
      <AbsoluteFill name="Lift-out text" style={{ alignItems: "center", justifyContent: "center", visibility: ready ? "visible" : "hidden" }}>
        <div style={{ width: colPx, textAlign: "center", ...typeStyle(role, size), textWrap: "balance" }}>
          {words.map((w, i) => {
            const inKey = pr && i >= pr[0] && i <= pr[1];
            const a = appear(i);
            const style = { opacity: ramp(f, a, a + L.wordFade), translate: `0 ${ramp(f, a, a + L.wordFade, 10, 0)}px`, display: "inline-block" } as const;
            const space = i < words.length - 1 ? " " : "";
            if (!inKey) return <span key={i}><span style={style}>{w}</span>{space}</span>;
            const k = i - pr![0];
            const p = interpolate(f, [hl + k * L.sweep, hl + (k + 1) * L.sweep], [0, 1], CL);
            const keyStyle = typeStyle(TYPE.liftoutKey, size);
            // the marker runs through the space to the next key word, so the phrase reads as one stroke, not tiles
            // (the right padding grows by one space; the text inside stays exactly over the base word)
            const tail = i < pr![1] ? pad.x + L.markerSpace : pad.x;
            return (
              <span key={i}>
                <span style={{ ...style, position: "relative" }}>
                  <span style={{ ...keyStyle, color: role.color, textShadow: role.textShadow }}>{w}</span>
                  <span aria-hidden style={{ ...keyStyle, position: "absolute", left: `-${pad.x}em`, right: `-${tail}em`,
                    top: `-${pad.top}em`, bottom: `-${pad.bottom}em`, padding: `${pad.top}em ${tail}em ${pad.bottom}em ${pad.x}em`,
                    background: L.marker, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, whiteSpace: "nowrap" }}>{w}</span>
                </span>
                {space}
              </span>
            );
          })}
        </div>
        <div style={{ marginTop: Math.round(size * 0.75) }}>
          <SourceChip source={source} at={start + 6} showAuthor={showAuthor} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
