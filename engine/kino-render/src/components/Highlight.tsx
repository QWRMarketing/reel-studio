import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE, INK } from "../lib/style";

// A highlighter stroke wiping left to right over a line of a document (fractions of the frame), multiplied into it.
export const Highlight: React.FC<{ x: number; y: number; w: number; h: number; at: number; color?: string; style?: React.CSSProperties }> = ({
  x,
  y,
  w,
  h,
  at,
  color = INK.yellow,
  style,
}) => {
  const k = interpolate(useCurrentFrame(), [at, at + 8], [0, 1], { ...CLAMP, easing: EASE.draw });
  return (
    <div
      style={{
        position: "absolute",
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        width: `${w * k * 100}%`,
        height: `${h * 100}%`,
        background: color,
        mixBlendMode: "multiply",
        borderRadius: 4,
        ...style,
      }}
    />
  );
};
