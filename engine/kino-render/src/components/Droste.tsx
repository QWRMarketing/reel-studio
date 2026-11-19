import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { CLAMP, EASE, GRADE, INK } from "../lib/style";

// "A simulator inside the AI": the simulated clip holds a smaller copy of itself, which holds another. The camera
// dives through the frames, so the picture is literally inside itself.
export const Droste: React.FC<{ src: string; trimBefore: number; style?: React.CSSProperties }> = ({ src, trimBefore, style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const dive = interpolate(frame, [0, durationInFrames], [1, 2.45], { ...CLAMP, easing: EASE.move });
  const layers = [1, 0.42, 0.18];
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: INK.black, ...style }}>
      <div style={{ position: "absolute", inset: 0, scale: String(dive), transformOrigin: "50% 50%" }}>
        {layers.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${(1 - s) * 50}%`,
              top: `${(1 - s) * 50}%`,
              width: `${s * 100}%`,
              height: `${s * 100}%`,
              outline: i ? `${6 / s}px solid ${INK.white}` : "none",
              overflow: "hidden",
            }}
          >
            <Video src={src} trimBefore={trimBefore} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: GRADE }} />
          </div>
        ))}
      </div>
    </div>
  );
};
