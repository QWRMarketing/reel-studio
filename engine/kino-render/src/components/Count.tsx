import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, FONT, INK } from "../lib/style";

// A money figure that rolls up to its value and lands on the spoken word: counts from 80 % over [0, landAt], then
// slams (1.3x to 1 in 4 frames, one decaying shake, then dead still). The unit sets in under it once it lands.
export const Count: React.FC<{
  value: number;
  decimals: number;
  prefix?: string;
  unit: string;
  landAt: number;
  y?: number;
  style?: React.CSSProperties;
}> = ({ value, decimals, prefix = "$", unit, landAt, y = 0.46, style }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, landAt], [0, 1], { ...CLAMP, easing: EASE.arrive });
  const v = value * (0.8 + 0.2 * k);
  const t = f - landAt;
  const land = t >= 0 ? 1 + 0.3 * (1 - Math.min(1, t / 4)) ** 2 : 1;
  const shake = t >= 4 ? 9 * Math.exp((-14 * (t - 4)) / 25) * (t % 2 ? -1 : 1) : 0;
  const unitK = interpolate(t, [2, 8], [0, 1], { ...CLAMP, easing: EASE.arrive });
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: `${y * 100}%`,
        translate: `calc(-50% + ${shake}px) calc(-50% - ${shake * 0.5}px)`,
        scale: String(land),
        textAlign: "center",
        fontFamily: FONT,
        color: INK.white,
        ...style,
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 300, letterSpacing: "-0.05em", lineHeight: 1 }}>
        {prefix}
        {(t >= 0 ? value : v).toFixed(decimals)}
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 18,
          background: INK.red,
          color: INK.white,
          fontWeight: 700,
          fontSize: 72,
          letterSpacing: "-0.03em",
          padding: "6px 20px 10px",
          clipPath: `inset(0 ${(1 - unitK) * 100}% 0 0)`,
        }}
      >
        {unit}
      </div>
    </div>
  );
};
