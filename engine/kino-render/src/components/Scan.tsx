import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, EASE } from "../lib/style";

// "Real-world data": a bright sampling line sweeps down the street once, leaving a fine dot grid behind it — the world
// being read, not a HUD. No labels, no numbers.
export const Scan: React.FC<{ style?: React.CSSProperties }> = ({ style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, height: H } = useVideoConfig();
  const y = interpolate(frame, [2, durationInFrames - 2], [0, 1], { ...CLAMP, easing: EASE.move });
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", ...style }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: `${y * 100}%`,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.55) 1.6px, transparent 1.8px)",
          backgroundSize: "26px 26px",
          mixBlendMode: "screen",
        }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: y * H - 2, height: 4, background: "#ffffff", boxShadow: "0 0 24px 6px rgba(255,255,255,0.7)" }} />
    </div>
  );
};
