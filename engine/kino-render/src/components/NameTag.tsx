import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, FONT, INK } from "../lib/style";

// Metromedia name / source tag: a black bar wipes on left to right, the name lands a frame behind it, the line under
// it a few frames later. Nothing fades; it cuts away with its shot.
export const NameTag: React.FC<{
  title: string;
  sub?: string;
  x?: number;
  y?: number;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ title, sub, x = 0.05, y = 0.8, delay = 3, style }) => {
  const f = useCurrentFrame() - delay;
  const bar = interpolate(f, [0, 7], [0, 1], { ...CLAMP, easing: EASE.arrive });
  const t1 = interpolate(f, [1, 8], [0, 1], { ...CLAMP, easing: EASE.arrive });
  const t2 = interpolate(f, [4, 11], [0, 1], { ...CLAMP, easing: EASE.arrive });
  return (
    <div
      style={{
        position: "absolute",
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        transform: "translateY(-50%)",
        fontFamily: FONT,
        ...style,
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: INK.black,
          padding: "10px 22px 12px",
          clipPath: `inset(0 ${(1 - bar) * 100}% 0 0)`,
        }}
      >
        <div
          style={{
            color: INK.white,
            fontWeight: 700,
            fontSize: 60,
            letterSpacing: "-0.025em",
            lineHeight: 1,
            opacity: t1 > 0 ? 1 : 0,
            translate: `${(1 - t1) * -24}px 0`,
          }}
        >
          {title}
        </div>
      </div>
      {sub ? (
        <div style={{ marginTop: 6 }}>
          <div
            style={{
              display: "inline-block",
              background: INK.white,
              color: INK.black,
              padding: "6px 16px 8px",
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: "-0.015em",
              lineHeight: 1,
              clipPath: `inset(0 ${(1 - t2) * 100}% 0 0)`,
            }}
          >
            {sub}
          </div>
        </div>
      ) : null}
    </div>
  );
};
