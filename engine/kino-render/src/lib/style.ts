// One type system and one motion grammar for every graphic in this film (Metromedia pack, docu-reel engine).
// Type: TeX Gyre Heros isn't reachable from Kino, so Arimo (Helvetica/Arial metrics) stands in. Bold, sentence case.
// Eases by role, measured in the motionmaxxing study: things land decelerating, leave accelerating; no bounce.
import { Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Arimo";

const font = loadFont("normal", { weights: ["400", "700"], subsets: ["latin"] });
// local render: loadFont holds the frame via delayRender
export const FONT = font.fontFamily;

export const EASE = {
  arrive: Easing.bezier(0.16, 1, 0.3, 1),
  exit: Easing.bezier(0.5, 0, 0.75, 0),
  move: Easing.bezier(0.65, 0, 0.35, 1),
  draw: Easing.bezier(0.645, 0.045, 0.355, 1),
};

export const INK = {
  white: "#ffffff",
  black: "#111111",
  red: "#d8141c",
  yellow: "rgba(247,229,90,0.92)",
  paper: "#f2f2f0",
  canvasDark: "#0d0d10",
};

// Caption size classes in px at 1080p. M is the smallest a caption may be.
export const SIZE = { M: 72, L: 124, XL: 184, XXL: 330 } as const;

// Matte Metromedia grade for footage (saturation ~0.65, lifted blacks).
export const GRADE = "saturate(0.7) contrast(1.06) brightness(0.97)";

export const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
