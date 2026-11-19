import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, EASE, INK } from "../lib/style";

type Box = { x: number; y: number; w: number; h: number; at: number };

// Hand-drawn red boxes that draw on around people, one per spoken word ("every / one / of those / reactions").
// Each stroke draws in 6 frames from its own frame; the corners overshoot a little like a marker.
const roughRect = (x: number, y: number, w: number, h: number, k: number) => {
  const j = (n: number) => Math.sin(n * 12.9898 + k * 78.233) * 6;
  return `M ${x + j(1)} ${y + j(2)} L ${x + w + j(3)} ${y - 4 + j(4)} L ${x + w + 4 + j(5)} ${y + h + j(6)} L ${x - 3 + j(7)} ${y + h + 3 + j(8)} Z M ${x - 8} ${y + 10} L ${x + 26} ${y - 2}`;
};

export const Boxes: React.FC<{ boxes: Box[]; color?: string; style?: React.CSSProperties }> = ({ boxes, color = INK.red, style }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", ...style }}>
      {boxes.map((b, i) => {
        const len = 2 * (b.w + b.h) * width * 1.1 + 60;
        const k = interpolate(frame, [b.at, b.at + 6], [0, 1], { ...CLAMP, easing: EASE.draw });
        return (
          <path
            key={i}
            d={roughRect(b.x * width, b.y * height, b.w * width, b.h * height, i)}
            fill="none"
            stroke={color}
            strokeWidth={7}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={(1 - k) * len}
            opacity={frame >= b.at ? 1 : 0}
          />
        );
      })}
    </svg>
  );
};
