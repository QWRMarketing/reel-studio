import React from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, EASE, FONT, INK } from "../lib/style";

type Person = { src: string; name: string; focus?: string };

// "This split the biggest names in AI": four portraits share one frame, then tear apart on "split". A red line draws
// down the middle, and each pair is shoved to its own side, opening a black gutter between the two camps.
const Cell: React.FC<{ p: Person }> = ({ p }) => (
  <div style={{ position: "relative", flex: 1, height: "100%", overflow: "hidden", borderLeft: `3px solid ${INK.black}` }}>
    <Img src={p.src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.focus ?? "50% 25%", filter: "saturate(0.6) contrast(1.08)" }} />
    <div
      style={{
        position: "absolute",
        left: 22,
        top: 48,
        background: INK.black,
        color: INK.white,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 42,
        letterSpacing: "-0.02em",
        padding: "6px 14px 10px",
      }}
    >
      {p.name}
    </div>
  </div>
);

export const SplitGrid: React.FC<{ people: Person[]; splitAt: number; style?: React.CSSProperties }> = ({ people, splitAt, style }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const line = interpolate(frame, [splitAt - 4, splitAt], [0, 1], { ...CLAMP, easing: EASE.draw });
  const k = interpolate(frame, [splitAt, splitAt + 7], [0, 1], { ...CLAMP, easing: EASE.arrive });
  const push = interpolate(frame, [0, splitAt], [1.05, 1], { ...CLAMP, easing: EASE.move });
  const gutter = W * 0.1 * k;
  const half = (W - gutter) / 2;
  const group = (side: -1 | 1, pair: Person[]): React.CSSProperties => ({
    position: "absolute",
    top: 0,
    height: H,
    width: half,
    [side < 0 ? "left" : "right"]: 0,
    display: "flex",
    overflow: "hidden",
    rotate: `${side * 1.2 * k}deg`,
    scale: String(push),
  });
  return (
    <div style={{ position: "absolute", inset: 0, background: INK.black, overflow: "hidden", ...style }}>
      <div style={group(-1, people.slice(0, 2))}>
        {people.slice(0, 2).map((p) => (
          <Cell key={p.name} p={p} />
        ))}
      </div>
      <div style={group(1, people.slice(2))}>
        {people.slice(2).map((p) => (
          <Cell key={p.name} p={p} />
        ))}
      </div>
      <div style={{ position: "absolute", left: W / 2 - 4, top: 0, width: 8, height: H * line, background: INK.red }} />
    </div>
  );
};
