import { Sequence, interpolate, useCurrentFrame } from "remotion";
import { CAPTION_COLUMN, KEY, PILL, SUBTITLE_MAX_LINES, TYPE, cased, emWidth, typeStyle, useTypeReady } from "../tokens";

// edo subtitles. Type comes from /tokens.ts (TYPE.subtitle, KEY); position is per phrase in the captions JSON:
// segment.style places it (top/left/width, pill) and segment.jumps = [[relFrame, styleOverride], ...] moves it on a cut.
// Each word fades up in 3 frames in its final place; one key word/name wipes into the KEY box.
const FADE = 3;
const WIPE = 5;
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const KeyBox = ({ text, from, frame }) => {
  const p = interpolate(frame, [from, from + WIPE], [0, 1], CL);
  const pad = `${KEY.padTop}em ${KEY.padX}em ${KEY.padBottom}em`;
  return <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap", padding: `0 ${KEY.padX}em`, margin: `0 -${KEY.padX}em` }}>
			<span style={{ opacity: interpolate(frame, [from, from + FADE], [0, 1], CL) }}>{text}</span>
			<span style={{
      position: "absolute",
      inset: `-${KEY.padTop}em 0 -${KEY.padBottom}em`,
      padding: pad,
      background: KEY.fill,
      color: KEY.ink,
      borderRadius: KEY.radius,
      textShadow: "none",
      WebkitTextStroke: "0",
      clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`
    }}>{text}</span>
		</span>;
};

const MinimalCaptionWord = ({
  segment
}) => {
  const frame = useCurrentFrame();
  const ready = useTypeReady();
  const role = TYPE.subtitle;
  const words = segment.words;
  if (words.length === 0) return null;
  // the last jump at or before this frame overrides the phrase's base placement; pill: true sets it on the
  // tokens' dark pill (bright pages and white plates)
  const jump = (segment.jumps ?? []).filter(([at]) => frame >= at).pop();
  const { pill, ...style } = { ...segment.style, ...(jump ? jump[1] : {}) };
  const column = typeof style.width === "string" && style.width.endsWith("%") ? parseFloat(style.width) / 100 : CAPTION_COLUMN;
  // wraps to SUBTITLE_MAX_LINES (balanced wrap needs some slack) before it shrinks
  const line = words.map(w => w.text).join(" ");
  const size = ready ? Math.min(role.size, 1440 * column * SUBTITLE_MAX_LINES * 0.88 / emWidth(role, line)) : role.size;
  const key = segment.key;
  // On a pill the fill grows with the voice: each spoken word lays a patch of it on a layer behind the text. Patches
  // overlap by the pill's side padding so a line reads as one pill, and the layer is solid at the pill's alpha so the
  // overlaps don't darken. Padding and negative margin cancel, so lines break the same whether a word is spoken or not.
  const patch = { padding: `${PILL.padTop}px ${PILL.padX}px ${PILL.padBottom}px`, margin: `0 -${PILL.padX}px`, borderRadius: PILL.radius };
  const fill = [];
  const text = [];
  for (let i = 0; i < words.length; i++) {
    const isKey = key && i === key[0];
    const end = isKey ? key[1] : i;
    const from = words[i].from;
    const label = cased(role, words.slice(i, end + 1).map(w => w.text).join(" "));
    const word = isKey
      ? <KeyBox text={label} from={from} frame={frame} />
      : <span style={{ opacity: interpolate(frame, [from, from + FADE], [0, 1], CL) }}>{label}</span>;
    if (i > 0) {
      fill.push(" ");
      text.push(" ");
    }
    if (pill) {
      fill.push(<span key={i} style={{ ...patch, background: from <= frame ? PILL.solid ?? PILL.fill : undefined }}>
					{isKey ? <span style={{ display: "inline-block", whiteSpace: "nowrap", padding: `0 ${KEY.padX}em`, margin: `0 -${KEY.padX}em` }}>{label}</span> : label}
				</span>);
      text.push(<span key={i} style={patch}>{word}</span>);
    } else {
      text.push(<span key={i}>{word}</span>);
    }
    i = end;
  }
  return <div style={{
    position: "absolute",
    left: "50%",
    top: "50%",
    zIndex: segment.zIndex,
    boxSizing: "border-box",
    width: `${CAPTION_COLUMN * 100}%`,
    ...typeStyle(role, size),
    textAlign: "center",
    textWrap: "balance",
    transform: "translate(-50%, -50%)",
    visibility: ready ? "visible" : "hidden",
    ...style,
    // on a pill the lines open up so each line's fill (Inter's 1.21 em content box plus the pill padding) meets the next
    ...(pill ? { width: "max-content", maxWidth: 1440 * column, lineHeight: `${Math.round(1.21 * size) + PILL.padTop + PILL.padBottom}px` } : {})
  }}>{pill ? <>
				<div aria-hidden style={{ position: "absolute", inset: 0, opacity: PILL.alpha ?? 1, color: "transparent", textShadow: "none", WebkitTextStroke: "0" }}>{fill}</div>
				<div style={{ position: "relative" }}>{text}</div>
			</> : text}</div>;
};

export const MinimalCaptions = ({
  transcript
}) => <>{transcript.segments.map(captionSegment => <Sequence key={captionSegment.id} name={captionSegment.words.map(word => word.text).join(" ")} from={captionSegment.from} durationInFrames={captionSegment.durationInFrames} layout="none"><MinimalCaptionWord segment={captionSegment}></MinimalCaptionWord></Sequence>)}</>;
