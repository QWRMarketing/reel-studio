import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, EASE, FONT, INK, SIZE } from "../lib/style";

// Metromedia captions, ported from the docu-reel engine (src/Captions.tsx, `metromedia` pack) to Kino's caption-segment
// contract. One segment = one phrase of 1–7 words, held until the next phrase. Rules (the owner's verdicts):
// - every word has its final place from the start and lands in place when spoken (no re-centring);
// - size carries meaning (M is the smallest), small words tuck onto their own line next to big ones;
// - colour by plate: white on dark, black ink on bright, yellow highlighter on busy, black/red/white bars for punch;
// - no drop shadows. A slam word lands from 1.9x in 4 frames with one decaying shake.
type Size = keyof typeof SIZE;
type Mark = "yellow" | "black" | "red" | "white";
export type CaptionWordData = {
  text: string;
  from: number;
  durationInFrames: number;
  size?: Size;
  color?: "white" | "black" | "red";
  mark?: Mark;
  slam?: boolean;
};
export type CaptionSegment = {
  id: string;
  from: number;
  durationInFrames: number;
  zIndex: number;
  words: CaptionWordData[];
  layout?: { mode: "center" | "free" | "stack"; x?: number; y?: number; align?: "left" | "center" | "right" };
  style?: React.CSSProperties;
};

const MARK: Record<Mark, string> = { yellow: INK.yellow, black: "#0c0c0d", red: INK.red, white: "#f4f3ef" };
const BAR = new Set<Mark>(["black", "red", "white"]);
const big = (w: CaptionWordData) => (w.size ?? "M") !== "M";

const toLines = (words: CaptionWordData[], stack: boolean) => {
  if (stack) return words.map((w) => [w]);
  const lines: CaptionWordData[][] = [];
  for (const w of words) {
    const last = lines[lines.length - 1];
    if (!last || big(last[last.length - 1]) !== big(w) || (big(w) && last.length >= 2) || (!big(w) && last.length >= 3)) lines.push([w]);
    else last.push(w);
  }
  return lines;
};

const Word: React.FC<{ w: CaptionWordData; frame: number }> = ({ w, frame }) => {
  const t = frame - w.from;
  const px = SIZE[w.size ?? "M"];
  const ink = w.mark && BAR.has(w.mark) ? (w.mark === "white" ? INK.black : INK.white) : w.mark === "yellow" ? INK.black : INK[w.color ?? "white"];
  const k = interpolate(t, [0, 3], [0, 1], { ...CLAMP, easing: EASE.arrive });
  const ks = interpolate(t, [0, 4], [0, 1], { ...CLAMP, easing: EASE.arrive });
  const shake = w.slam && t >= 4 ? 10 * Math.exp((-14 * (t - 4)) / 25) * (t % 2 ? -1 : 1) : 0;
  const m = w.mark ? interpolate(t, [0, 6], [0, 100], CLAMP) : 0;
  const motion: React.CSSProperties = w.slam
    ? { opacity: t >= 0 ? 1 : 0, filter: `blur(${(1 - ks) * 4}px)`, scale: String(1 + 0.9 * (1 - ks)), translate: `${shake}px ${-shake * 0.5}px` }
    : { opacity: k, filter: `blur(${(1 - k) * 8}px)`, translate: `0 ${(1 - k) * 7}px` };
  const bar = w.mark && BAR.has(w.mark);
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: px,
        letterSpacing: "-0.03em",
        lineHeight: 0.92,
        whiteSpace: "pre",
        color: ink,
        margin: bar ? 0 : `0 ${px * 0.12}px`,
        padding: w.mark ? (bar ? "0.1em 0.2em 0.08em" : "0 0.08em") : undefined,
        backgroundImage: w.mark ? `linear-gradient(${MARK[w.mark]}, ${MARK[w.mark]})` : undefined,
        backgroundRepeat: "no-repeat",
        backgroundSize: w.mark ? (bar ? `${m}% 100%` : `${m}% 72%`) : undefined,
        backgroundPosition: bar ? "0 50%" : "0 70%",
        ...motion,
      }}
    >
      {w.text}
    </span>
  );
};

// Keep the whole finished phrase 4 % inside the frame: its centre moves, never its words.
const SAFE = 0.04;

export const MetroCaption: React.FC<{ segment: CaptionSegment }> = ({ segment }) => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const L = segment.layout ?? { mode: "center", y: 0.5 };
  const align = L.mode === "center" ? "center" : (L.align ?? "left");
  const x = L.mode === "center" ? 0.5 : (L.x ?? 0.5);
  const lines = toLines(segment.words, L.mode === "stack");
  const blockH = lines.reduce((h, line) => h + Math.max(...line.map((w) => SIZE[w.size ?? "M"])) * 1.02 + 6, 0);
  const y = Math.min(Math.max((L.y ?? 0.5) * height, SAFE * height + blockH / 2), height * (1 - SAFE) - blockH / 2) / height;
  return (
    <div
      style={{
        position: "absolute",
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        translate: `${align === "left" ? "0" : align === "right" ? "-100%" : "-50%"} -50%`,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
        gap: 6,
        zIndex: segment.zIndex,
        ...segment.style,
      }}
    >
      {lines.map((line, i) => (
        <div key={i} style={{ display: "flex", alignItems: "baseline", gap: line.some((w) => w.mark && BAR.has(w.mark)) ? 0 : undefined }}>
          {line.map((w, j) => (
            <Word key={j} w={w} frame={frame} />
          ))}
        </div>
      ))}
    </div>
  );
};
