import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

// The Metromedia finish over the new footage: a soft vignette and film grain that changes every frame.
// (The locked hook and the map segment carry their own finish, so this layer stays off them.)
export const Finish: React.FC<{ grain?: number; vignette?: number; style?: React.CSSProperties }> = ({ grain = 0.09, vignette = 0.38, style }) => {
  const seed = useCurrentFrame() % 8;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", ...style }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,${vignette}) 100%)` }} />
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: grain, mixBlendMode: "overlay" }}>
        <filter id={`grain${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
