import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, EASE, INK } from "../lib/style";

// "You know a glass will shatter before it hits the floor": your prediction is drawn ahead of the glass. A dashed path
// runs from the glass to the floor, then the shatter you expect appears on the floor as a dotted ghost, before the real
// glass gets there. Everything clears on impact, so the real break replaces the predicted one.
export const Predict: React.FC<{
  x: number;
  yTop: number;
  yFloor: number;
  at: number;
  ghostAt: number;
  hideAt: number;
  style?: React.CSSProperties;
}> = ({ x, yTop, yFloor, at, ghostAt, hideAt, style }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  if (frame >= hideAt) return null;
  const line = interpolate(frame, [at, at + 12], [0, 1], { ...CLAMP, easing: EASE.draw });
  const ghost = interpolate(frame, [ghostAt, ghostAt + 6], [0, 1], { ...CLAMP, easing: EASE.arrive });
  const cx = x * W;
  const y0 = yTop * H;
  const y1 = yFloor * H;
  const rays = [-160, -125, -95, -60, -30, -5];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", ...style }}>
      <line x1={cx} y1={y0} x2={cx} y2={y0 + (y1 - y0) * line} stroke={INK.red} strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" />
      {frame >= ghostAt ? (
        <g opacity={ghost}>
          <ellipse cx={cx} cy={y1} rx={150 * ghost} ry={26 * ghost} fill="none" stroke={INK.red} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
          {rays.map((deg, i) => {
            const r = (deg * Math.PI) / 180;
            const r0 = 70;
            const r1 = 70 + 120 * ghost;
            return (
              <line
                key={i}
                x1={cx + Math.cos(r) * r0 * (i % 2 ? -1 : 1)}
                y1={y1 + Math.sin(r) * r0 * 0.6}
                x2={cx + Math.cos(r) * r1 * (i % 2 ? -1 : 1)}
                y2={y1 + Math.sin(r) * r1 * 0.6}
                stroke={INK.red}
                strokeWidth={5}
                strokeDasharray="10 10"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ) : null}
    </svg>
  );
};
