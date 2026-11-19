import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

// edo case-file kit: big type, receipts, slates and the finish. Inter stands in for Helvetica / SF.
const { fontFamily } = loadFont("normal", { weights: ["400", "500", "600", "800"], subsets: ["latin"] });
loadFont("italic", { weights: ["400"], subsets: ["latin"] });

export const FONT = fontFamily;
export const PAPER = "#f3f3f1";
export const INK = "#111111";
export const RED = "#C8102E";
export const NIGHT = "#0b0b0c";
export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE = Easing.bezier(0.2, 0.8, 0.2, 1);

export const ramp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: EASE });

/** DfE29-style chess pawn, 40 x 56 units. */
export const Pawn = ({ x, y, size = 1, fill = "#ffffff", stroke = INK, opacity = 1 }: {
  x: number; y: number; size?: number; fill?: string; stroke?: string; opacity?: number;
}) => (
  <g transform={`translate(${x - 20 * size} ${y - 56 * size}) scale(${size})`} opacity={opacity}>
    <circle cx={20} cy={11} r={8} fill={fill} stroke={stroke} strokeWidth={2.5 / size + 1} />
    <path d="M14 21 H26 L29 43 H11 Z" fill={fill} stroke={stroke} strokeWidth={2.5 / size + 1} strokeLinejoin="round" />
    <rect x={7} y={43} width={26} height={9} rx={2} fill={fill} stroke={stroke} strokeWidth={2.5 / size + 1} />
  </g>
);

/** Paper page used by every diagram. */
export const Page = ({ name, children, dark = false }: { name: string; children?: React.ReactNode; dark?: boolean }) => (
  <AbsoluteFill name={name} style={{ background: dark ? NIGHT : PAPER, overflow: "hidden", fontFamily }}>
    {children}
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,${dark ? 0.5 : 0.14}) 100%)` }} />
  </AbsoluteFill>
);

/** Vignette 0.32 + grain 0.06 over everything except captions. */
export const Finish = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill name="Finish" style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.32) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "overlay" }}>
        <svg width="100%" height="100%">
          <filter id={`grain-${frame}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 97} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain-${frame})`} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const fmt = (v: number, decimals: number, group: boolean) =>
  v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: group });

/**
 * edo big number: counts up from ~85% and lands in ~0.4 s, italic unit 0.27x size follows, plate dims.
 * side "left"/"right" starts it on one side; each local frame in jumps flips it to the other side (4:3 edo jumps on cuts).
 * text replaces the count with a fixed figure ("22–25").
 */
export const Stat = ({ name = "Stat", value = 0, decimals = 0, prefix = "", suffix = "", unit = "", at = 0, unitAt = 10,
  start = 0.85, land = 12, size = 168, color = "#ffffff", dim = 0.45, group = true, top = "50%", side = "center", jumps = [], text }: {
  name?: string; value?: number; decimals?: number; prefix?: string; suffix?: string; unit?: string; at?: number; unitAt?: number;
  start?: number; land?: number; size?: number; color?: string; dim?: number; group?: boolean; top?: string;
  side?: "center" | "left" | "right"; jumps?: number[]; text?: string;
}) => {
  const f = useCurrentFrame();
  const v = value * interpolate(f, [at, at + land], [start, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const flips = jumps.filter((j) => f >= j).length;
  const s = side === "center" ? "center" : (flips % 2 === 0) === (side === "left") ? "left" : "right";
  return (
    <AbsoluteFill name={name}>
      {dim > 0 ? <AbsoluteFill style={{ background: "#000", opacity: ramp(f, at - 3, at + 2, 0, dim) }} /> : null}
      <div style={{ position: "absolute", left: 0, right: 0, top, transform: "translateY(-50%)", display: "flex", alignItems: "baseline",
        justifyContent: s === "center" ? "center" : s === "left" ? "flex-start" : "flex-end", padding: "0 104px",
        fontFamily, color, fontWeight: 400, fontSize: size, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums",
        textShadow: color === "#ffffff" ? "0 2px 18px rgba(0,0,0,0.35)" : "none" }}>
        <span style={{ opacity: ramp(f, at, at + 3) }}>{text ?? `${prefix}${fmt(v, decimals, group)}${suffix}`}</span>
        {unit ? <span style={{ fontStyle: "italic", fontSize: size * 0.27, letterSpacing: "0", marginLeft: size * 0.09,
          opacity: ramp(f, unitAt, unitAt + 4), translate: `0 ${ramp(f, unitAt, unitAt + 6, 8, 0)}px` }}>{unit}</span> : null}
      </div>
    </AbsoluteFill>
  );
};

/** Three numbers in a row (8 agents / 21 systems / 4 days), each landing on its word. */
export const TriStat = ({ items }: { items: { value: number; unit: string; at: number }[] }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill name="Tri Stat">
      <AbsoluteFill style={{ background: "#000", opacity: ramp(f, 0, 4, 0, 0.55) }} />
      <div style={{ position: "absolute", inset: "0 80px", display: "flex", justifyContent: "space-around", alignItems: "center", fontFamily, color: "#fff" }}>
        {items.map((it, i) => {
          const v = Math.round(it.value * interpolate(f, [it.at, it.at + 10], [0.6, 1], { ...CL, easing: Easing.out(Easing.cubic) }));
          return (
            <div key={i} style={{ width: 380, textAlign: "center", opacity: ramp(f, it.at, it.at + 3) }}>
              <div style={{ fontSize: 190, fontWeight: 400, letterSpacing: "-0.04em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{v}</div>
              <div style={{ fontSize: 46, fontStyle: "italic", marginTop: 6, opacity: ramp(f, it.at + 5, it.at + 9), translate: `0 ${ramp(f, it.at + 5, it.at + 11, 8, 0)}px` }}>{it.unit}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Coined caps title on two lines, word by word, over a dimmed plate. */
export const CoinedTitle = ({ words, ats }: { words: string[]; ats: number[] }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill name="Coined Title" style={{ alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: "#000", opacity: ramp(f, 0, 4, 0, 0.35) }} />
      <div style={{ position: "relative", fontFamily, fontWeight: 600, fontSize: 170, lineHeight: 0.92, letterSpacing: "0.01em", color: "#fff", textAlign: "center",
        textShadow: "0 3px 24px rgba(0,0,0,0.4)" }}>
        {words.map((w, i) => (
          <div key={i} style={{ opacity: ramp(f, ats[i], ats[i] + 3), scale: String(ramp(f, ats[i], ats[i] + 6, 1.06, 1)) }}>{w}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** A word struck through in red, then dimmed. Full black slate. */
export const StruckWord = ({ word, at }: { word: string; at: number }) => {
  const f = useCurrentFrame();
  const k = ramp(f, at, at + 5);
  return (
    <AbsoluteFill name="Struck Word" style={{ background: NIGHT, alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "relative", fontFamily, fontWeight: 400, fontSize: 176, letterSpacing: "-0.02em", color: "#fff",
        opacity: interpolate(f, [at + 3, at + 9], [1, 0.5], CL), scale: String(ramp(f, 0, 8, 1.04, 1)) }}>
        {word}
        <div style={{ position: "absolute", left: "-4%", top: "54%", height: 12, width: `${k * 108}%`, background: RED, translate: "0 -50%" }} />
      </div>
    </AbsoluteFill>
  );
};

/** White wordmark slate (company names as type, no logos). */
export const Wordmark = ({ text }: { text: string }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill name="Wordmark" style={{ background: "#f6f6f4", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 150, letterSpacing: "-0.03em", color: INK, scale: String(ramp(f, 0, 5, 1.05, 1)) }}>{text}</div>
    </AbsoluteFill>
  );
};

/** Heavy receipt vignette over an ungraded news clip (place after the clip). */
export const ReceiptVignette = () => (
  <AbsoluteFill name="Receipt Vignette" style={{ background: "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)" }} />
);

/** Full black slate for the pivot line. */
export const BlackSlate = () => <AbsoluteFill name="Pivot Slate" style={{ background: "#000" }} />;

type Box = { x: number; y: number; w: number; h: number };

/**
 * edo receipt: the screenshot fills the frame, slow push, out-of-focus edges and a heavy vignette.
 * focus (image px) lands on to (frame px) at base zoom; key boxes invert to white-on-black in 3 frames.
 */
export const Receipt = ({ src, focus = { x: 720, y: 540 }, to = { x: 720, y: 540 }, zoom = 1, push = 0.07,
  boxes = [], boxAt = 6, blur = 0, dim = 0 }: {
  src: string; focus?: { x: number; y: number }; to?: { x: number; y: number }; zoom?: number; push?: number;
  boxes?: Box[]; boxAt?: number; blur?: number; dim?: number;
}) => {
  const f = useCurrentFrame();
  const z = zoom * interpolate(f, [0, 60], [1, 1 + push], { extrapolateLeft: "clamp", extrapolateRight: "extend" });
  // keep the page covering the frame: no grey gaps at the edges
  const tx = Math.min(0, Math.max(1440 - 1440 * z, to.x - focus.x * z));
  const ty = Math.min(0, Math.max(1080 - 1080 * z, to.y - focus.y * z));
  const transform = `translate(${tx}px, ${ty}px) scale(${z})`;
  const img = { position: "absolute", left: 0, top: 0, width: 1440, height: 1080 } as const;
  return (
    <AbsoluteFill name="Receipt" style={{ background: "#e9e9e7", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 1080, transformOrigin: "0 0", transform, isolation: "isolate" }}>
        <Img src={src} style={{ ...img, filter: blur ? `blur(${blur}px)` : "none" }} />
        {blur ? null : <Img src={src} style={{ ...img, filter: "blur(5px)",
          maskImage: "radial-gradient(ellipse 60% 56% at 50% 45%, transparent 58%, #000 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 56% at 50% 45%, transparent 58%, #000 100%)" }} />}
        {boxes.map((b, i) => (
          <div key={i} style={{ position: "absolute", left: b.x, top: b.y, height: b.h, background: "#fff", mixBlendMode: "difference",
            width: b.w * interpolate(f, [boxAt + i * 3, boxAt + i * 3 + 3], [0, 1], CL) }} />
        ))}
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.55) 100%)" }} />
      {dim ? <AbsoluteFill style={{ background: "#000", opacity: dim }} /> : null}
    </AbsoluteFill>
  );
};
