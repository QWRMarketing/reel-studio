import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Caveat";

/* @founded "scrapbook" motion graphics (their Los Alamos collage: cream paper, cut-out photos with soft shadows, a big
   green circle, torn strips, handwritten notes with arrows). Built for the Dario Amodei reel's paper beats. */
const { fontFamily: HAND } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin"] });
const INK = "#2a2420";
const RED = "#C8161D";
const GREEN = "#2C7A5E";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);

// deterministic torn edge
const torn = (seed: number, n = 26, amp = 1.6) => {
  let s = seed;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const top = Array.from({ length: n + 1 }, (_, i) => `${(i / n) * 100}% ${r() * amp}%`);
  const bot = Array.from({ length: n + 1 }, (_, i) => `${100 - (i / n) * 100}% ${100 - r() * amp}%`);
  return `polygon(${[...top, ...bot].join(",")})`;
};

const Paper: React.FC<{ grid?: boolean }> = ({ grid }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#ECE4D2" }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("paper001.jpg")})`, backgroundSize: "1100px auto", mixBlendMode: "multiply", opacity: 0.45 }} />
      {grid ? <AbsoluteFill style={{ backgroundImage: `url(${staticFile("paper-grid.png")})`, backgroundSize: "54px 54px", opacity: 0.35, mixBlendMode: "multiply" }} /> : null}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.18, mixBlendMode: "multiply" }}>
        <filter id="pn"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={3} seed={f % 3} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter="url(#pn)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 55%, rgba(60,40,20,0.35) 100%)" }} />
    </AbsoluteFill>
  );
};

const Strip: React.FC<{ src: string; x: number; y: number; w: number; rot: number; at: number; from?: "left" | "top"; seed: number; tape?: boolean }> = ({ src, x, y, w, rot, at, from = "top", seed, tape }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 16, stiffness: 170, mass: 0.7 } });
  if (f < at) return null;
  const dx = from === "left" ? (1 - p) * -260 : 0;
  const dy = from === "top" ? (1 - p) * -70 : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, translate: `${dx}px ${dy}px`, rotate: `${rot}deg`, opacity: Math.min(1, p * 1.6),
      filter: "drop-shadow(0 10px 14px rgba(40,25,10,0.28))" }}>
      <div style={{ backgroundColor: "#FBF8F1", padding: "18px 22px", clipPath: torn(seed) }}>
        <Img src={staticFile(src)} style={{ width: "100%", display: "block", mixBlendMode: "multiply" }} />
      </div>
      {tape ? <div style={{ position: "absolute", left: -26, top: -18, width: 130, height: 46, backgroundColor: "rgba(232,220,180,0.75)", rotate: "-18deg",
        boxShadow: "0 2px 4px rgba(0,0,0,0.12)" }} /> : null}
    </div>
  );
};

const Hand: React.FC<{ text: string; x: number; y: number; size: number; rot: number; at: number; color?: string }> = ({ text, x, y, size, rot, at, color = INK }) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [at, at + Math.max(4, text.length * 0.9)], [0, text.length], clamp));
  return (
    <div style={{ position: "absolute", left: x, top: y, rotate: `${rot}deg`, fontFamily: HAND, fontWeight: 700, fontSize: size, color, whiteSpace: "nowrap", lineHeight: 1 }}>
      {text.slice(0, n)}
    </div>
  );
};

const Stroke: React.FC<{ d: string; at: number; dur: number; color?: string; width?: number; len?: number; head?: boolean }> = ({ d, at, dur, color = RED, width = 9, len = 2000 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: out });
  if (f < at) return null;
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />;
};

/* SCENE A, 101 frames: "In January 2020 | he wrote | the paper | that proved AI | would keep getting better." */
export const PaperCollage: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const circle = spring({ frame: f - 2, fps, config: { damping: 18, stiffness: 120 } });
  const dario = spring({ frame: f - 30, fps, config: { damping: 15, stiffness: 160, mass: 0.8 } });
  const drift = interpolate(f, [0, 101], [1, 1.035]);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(drift) }}>
        <Paper />
        {/* the big green circle (their signature) */}
        <div style={{ position: "absolute", left: 540 - 360, top: 1180 - 360, width: 720, height: 720, borderRadius: "50%", backgroundColor: GREEN, opacity: 0.9, scale: String(circle) }} />
        {/* arXiv date stamp, torn strip from the real PDF */}
        <Strip src="stamp.png" x={60} y={250} w={560} rot={-4} at={1} from="left" seed={7} tape />
        <Hand text="Jan 23, 2020" x={640} y={262} size={70} rot={5} at={10} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Stroke d="M 700 345 C 680 380, 640 380, 610 360" at={16} dur={6} width={6} color={INK} />
          {/* "proved": marker underline under the title strip */}
          <Stroke d="M 120 640 C 330 655, 640 628, 960 646" at={51} dur={7} width={12} />
          {/* "would keep getting better": a hand-drawn rising curve with an arrowhead */}
          <Stroke d="M 60 1880 C 90 1700, 120 1520, 170 1380 C 210 1270, 240 1190, 280 1110" at={67} dur={13} width={11} len={1000} />
          <Stroke d="M 222 1138 L 284 1104 L 300 1172" at={79} dur={4} width={11} len={300} />
        </svg>
        {/* the title, torn from the paper */}
        <Strip src="title.png" x={70} y={505} w={940} rot={1.6} at={40} seed={11} tape />
        {/* the byline with his name, circled */}
        <Strip src="byline.png" x={650} y={665} w={340} rot={-3.5} at={30} seed={23} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Stroke d="M 820 652 C 1000 642, 1030 697, 1000 742 C 960 792, 760 797, 720 742 C 700 697, 750 657, 870 652" at={36} dur={8} width={6} len={900} />
        </svg>
        {/* Dario, cut out */}
        {f >= 30 ? (
          <Img src={staticFile("dario_cut.png")} style={{ position: "absolute", left: 540 - 470, top: 1010, width: 940, opacity: Math.min(1, dario * 1.5),
            scale: String(0.94 + 0.06 * dario), rotate: `${-1.5 * dario}deg`, filter: "drop-shadow(0 22px 30px rgba(30,20,10,0.35)) saturate(0.9) contrast(1.05)" }} />
        ) : null}
        <Hand text="better" x={60} y={1020} size={82} rot={-10} at={78} color={RED} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* SCENE B, 32 frames: "On a curve." The real Figure 1 pinned to graph paper; a red marker traces the three power laws. */
export const CurveCollage: React.FC = () => {
  const f = useCurrentFrame();
  const s = 980 / 1595;
  const P = (x: number, y: number) => `${((x - 320) * s).toFixed(1)} ${((y - 235) * s).toFixed(1)}`;
  const drift = interpolate(f, [0, 32], [1.02, 1.07]);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(drift) }}>
        <Paper grid />
        <div style={{ position: "absolute", left: 50, top: 560, width: 980, rotate: "-2deg", filter: "drop-shadow(0 12px 18px rgba(40,25,10,0.3))" }}>
          <div style={{ backgroundColor: "#FBF8F1", clipPath: torn(5, 30, 1.2) }}>
            <Img src={staticFile("figure.png")} style={{ width: 980, display: "block", mixBlendMode: "multiply" }} />
          </div>
          <div style={{ position: "absolute", right: -20, top: -20, width: 130, height: 46, backgroundColor: "rgba(232,220,180,0.78)", rotate: "24deg" }} />
          <svg width={980} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Stroke d={`M ${P(417, 368)} L ${P(853, 532)}`} at={1} dur={7} width={9} len={400} />
            <Stroke d={`M ${P(950, 289)} L ${P(1365, 596)}`} at={6} dur={7} width={9} len={400} />
            <Stroke d={`M ${P(1455, 282)} L ${P(1862, 566)}`} at={11} dur={7} width={9} len={400} />
          </svg>
        </div>
        <Hand text="compute" x={90} y={900} size={58} rot={-3} at={3} />
        <Hand text="data" x={450} y={905} size={58} rot={2} at={8} />
        <Hand text="model" x={760} y={900} size={58} rot={-2} at={13} />
        <Hand text="smooth power laws" x={200} y={1170} size={74} rot={-4} at={12} color={RED} />
        <Strip src="scale_line.png" x={60} y={1500} w={960} rot={2} at={4} seed={31} tape />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
