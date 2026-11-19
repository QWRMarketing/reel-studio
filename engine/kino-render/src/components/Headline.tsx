import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, FONT, INK } from "../lib/style";

// A headline receipt set as a printed page: the publication and date over the real headline, quoted word for word,
// with a highlighter dragged across the words the voice is saying. The camera pushes in slowly; nothing else moves.
export const Headline: React.FC<{
  source: string;
  date: string;
  before: string;
  marked: string;
  after?: string;
  markAt: number;
  style?: React.CSSProperties;
}> = ({ source, date, before, marked, after = "", markAt, style }) => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, 80], [1.0, 1.08], { ...CLAMP, easing: EASE.move });
  const k = interpolate(frame, [markAt, markAt + 9], [0, 100], { ...CLAMP, easing: EASE.draw });
  return (
    <div style={{ position: "absolute", inset: 0, background: "#d9d6cd", overflow: "hidden", ...style }}>
      <div
        style={{
          position: "absolute",
          left: "9%",
          right: "9%",
          top: "16%",
          bottom: "-10%",
          background: INK.paper,
          boxShadow: "0 30px 80px rgba(0,0,0,0.25)",
          rotate: "-1.2deg",
          scale: String(push),
          padding: "70px 90px",
          fontFamily: FONT,
          color: INK.black,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: "-0.01em", color: "#0a9e3c" }}>{source}</div>
        <div style={{ fontWeight: 400, fontSize: 32, marginTop: 6, color: "rgba(17,17,17,0.6)" }}>{date}</div>
        <div style={{ fontWeight: 700, fontSize: 116, lineHeight: 1.06, letterSpacing: "-0.04em", marginTop: 44 }}>
          {before}{" "}
          <span
            style={{
              backgroundImage: `linear-gradient(${INK.yellow}, ${INK.yellow})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${k}% 78%`,
              backgroundPosition: "0 70%",
            }}
          >
            {marked}
          </span>
          {after}
        </div>
      </div>
    </div>
  );
};
