import React from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, EASE, INK } from "../lib/style";

// "A world model predicts the next moment": a strip of real frames runs left; the slot after the last one is an empty
// dashed frame (the next moment) until `fillAt`, when the predicted frame lands in it from oversize.
export const FilmStrip: React.FC<{ frames: string[]; next: string; fillAt: number; style?: React.CSSProperties }> = ({
  frames,
  next,
  fillAt,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width: W, durationInFrames } = useVideoConfig();
  const fw = W * 0.215;
  const gap = W * 0.02;
  const enter = interpolate(frame, [0, 10], [W * 0.35, 0], { ...CLAMP, easing: EASE.arrive });
  const drift = interpolate(frame, [0, durationInFrames], [0, -W * 0.04]);
  const land = interpolate(frame, [fillAt, fillAt + 5], [1.5, 1], { ...CLAMP, easing: EASE.arrive });
  const slots = [...frames, next];
  return (
    <div style={{ position: "absolute", inset: 0, background: INK.canvasDark, overflow: "hidden", ...style }}>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: W * 0.07,
          display: "flex",
          gap,
          translate: `${enter + drift}px -50%`,
        }}
      >
        {slots.map((src, i) => {
          const isNext = i === slots.length - 1;
          return (
            <div
              key={i}
              style={{
                width: fw,
                height: fw * 0.5625,
                flex: "none",
                position: "relative",
                outline: isNext && frame < fillAt ? `5px dashed ${INK.red}` : "none",
                outlineOffset: -5,
              }}
            >
              {!isNext || frame >= fillAt ? (
                <Img
                  src={src}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    scale: isNext ? String(land) : "1",
                    filter: isNext ? "brightness(1.15)" : "saturate(0.7) brightness(1.05)",
                  }}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
