import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { BIG_MAX_WIDTH, COUNT_GAP, TYPE, cased, emWidth, fitSize, typeStyle, useTypeReady } from "../tokens";

// edo case-file kit: big type, receipts, slates and the finish. Every text property comes from /tokens.ts;
// big type is fitted to BIG_MAX_WIDTH of the frame so a wider face never overflows.
export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE = Easing.bezier(0.2, 0.8, 0.2, 1);

export const ramp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: EASE });

// ---- Case-file pages: reel page files (reels/<slug>/06-cut/*.tsx, mounted as /reel/*.tsx) draw diagrams on these.
// Keep the names: pages written for a reel import FONT, PAPER, INK, RED, NIGHT, Page and Pawn from "/edo/kit.tsx".
const pagesInter = loadInter("normal", { weights: ["400", "500", "600", "800"], subsets: ["latin"] });
loadInter("italic", { weights: ["400"], subsets: ["latin"] });
export const FONT = pagesInter.fontFamily;
export const PAPER = "#f3f3f1";
export const INK = "#111111";
export const RED = "#C8102E";
export const NIGHT = "#0b0b0c";

/** A chess pawn, 40 x 56 units (SVG group). */
export const Pawn = ({ x, y, size = 1, fill = "#ffffff", stroke = INK, opacity = 1 }: {
  x: number; y: number; size?: number; fill?: string; stroke?: string; opacity?: number;
}) => (
  <g transform={`translate(${x - 20 * size} ${y - 56 * size}) scale(${size})`} opacity={opacity}>
    <circle cx={20} cy={11} r={8} fill={fill} stroke={stroke} strokeWidth={2.5 / size + 1} />
    <path d="M14 21 H26 L29 43 H11 Z" fill={fill} stroke={stroke} strokeWidth={2.5 / size + 1} strokeLinejoin="round" />
    <rect x={7} y={43} width={26} height={9} rx={2} fill={fill} stroke={stroke} strokeWidth={2.5 / size + 1} />
  </g>
);

/** Paper page (or night page) every diagram sits on, with a soft vignette. */
export const Page = ({ name, children, dark = false }: { name: string; children?: React.ReactNode; dark?: boolean }) => (
  <AbsoluteFill name={name} style={{ background: dark ? NIGHT : PAPER, overflow: "hidden", fontFamily: FONT }}>
    {children}
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,${dark ? 0.5 : 0.14}) 100%)` }} />
  </AbsoluteFill>
);

/** Soft vignette + fine grain over everything except captions. */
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

const fmt = (v: number, decimals: number) =>
  v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * edo money count: plate dims to ~55%, the figure counts up from 85% and lands in ~0.35 s,
 * the italic unit fades in 0.2 s later. side "left"/"right" starts it on one side; each frame in jumps flips it.
 */
export const Stat = ({ name = "Stat", value = 0, decimals = 0, prefix = "", suffix = "", unit = "", at = 0, unitAt, start = 0.85,
  land = 10, dim = 0.55, top = "46%", side = "center", jumps = [], size: maxSize, color, text }: {
  name?: string; value?: number; decimals?: number; prefix?: string; suffix?: string; unit?: string; at?: number; unitAt?: number; start?: number;
  land?: number; dim?: number; top?: string; side?: "center" | "left" | "right"; jumps?: number[];
  size?: number; color?: string; text?: string; // reel pages: a max size, a dark ink on paper, a fixed figure ("22–25")
}) => {
  const f = useCurrentFrame();
  const ready = useTypeReady();
  const role = TYPE.stat, unitRole = TYPE.statUnit;
  const ratio = unitRole.size / role.size;
  // number + gap + unit fitted together inside the padded frame (1440 - 2 x 110)
  const em = ready ? emWidth(role, text ?? `${prefix}${fmt(value, decimals)}${suffix}`) + (unit ? COUNT_GAP + ratio * emWidth(unitRole, unit) : 0) : 1;
  const size = ready ? Math.min(maxSize ?? role.size, (1440 - 220) / em) : maxSize ?? role.size;
  const ink = color ? { color, textShadow: "none" } : {};
  const u = unitAt ?? at + 6;
  const v = value * interpolate(f, [at, at + land], [start, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const flips = jumps.filter((j) => f >= j).length;
  const s = side === "center" ? "center" : (flips % 2 === 0) === (side === "left") ? "left" : "right";
  return (
    <AbsoluteFill name={name}>
      {dim > 0 ? <AbsoluteFill style={{ background: "#000", opacity: ramp(f, at - 3, at + 2, 0, dim) }} /> : null}
      <div style={{ position: "absolute", left: 0, right: 0, top, transform: "translateY(-50%)", display: "flex", alignItems: "baseline",
        justifyContent: s === "center" ? "center" : s === "left" ? "flex-start" : "flex-end", padding: "0 110px",
        ...typeStyle(role, size), ...ink, visibility: ready ? "visible" : "hidden" }}>
        <span style={{ opacity: ramp(f, at, at + 3) }}>{text ?? `${prefix}${fmt(v, decimals)}${suffix}`}</span>
        {unit ? <span style={{ ...typeStyle(unitRole, size * ratio), ...ink, marginLeft: size * COUNT_GAP,
          opacity: ramp(f, u, u + 5), translate: `0 ${ramp(f, u, u + 7, 8, 0)}px` }}>{unit}</span> : null}
      </div>
    </AbsoluteFill>
  );
};

/** Big year stamp over a dimmed plate; x (centre, 0..1) and w (box width, 0..1) put it in the emptier side of the shot. */
export const YearStamp = ({ year, at = 0, dim = 0.5, x = 0.5, w = BIG_MAX_WIDTH }: {
  year: string; at?: number; dim?: number; x?: number; w?: number;
}) => {
  const f = useCurrentFrame();
  const ready = useTypeReady();
  const role = TYPE.year;
  const size = ready ? fitSize(role, year, 1440 * w) : role.size;
  return (
    <AbsoluteFill name={`Year ${year}`}>
      <AbsoluteFill style={{ background: "#000", opacity: ramp(f, at - 3, at + 2, 0, dim) }} />
      <div style={{ position: "absolute", left: `${x * 100}%`, top: "50%", translate: "-50% -50%", whiteSpace: "nowrap",
        ...typeStyle(role, size), visibility: ready ? "visible" : "hidden",
        opacity: ramp(f, at, at + 3), scale: String(ramp(f, at, at + 8, 1.04, 1)) }}>{cased(role, year)}</div>
    </AbsoluteFill>
  );
};

/** Coined caps title, one line per string, word by word (ats = one frame per word across all lines), over a dimmed anchor. */
export const CoinedTitle = ({ name = "Coined Title", lines, ats, dim = 0.5 }: {
  name?: string; lines: string[]; ats: number[]; dim?: number;
}) => {
  const f = useCurrentFrame();
  const ready = useTypeReady();
  const role = TYPE.coined;
  const size = ready ? Math.min(...lines.map((l) => fitSize(role, l, 1440 * BIG_MAX_WIDTH))) : role.size;
  let n = 0;
  return (
    <AbsoluteFill name={name} style={{ alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: "#000", opacity: ramp(f, ats[0] - 4, ats[0] + 1, 0, dim) }} />
      <div style={{ position: "relative", ...typeStyle(role, size), textAlign: "center", visibility: ready ? "visible" : "hidden" }}>
        {lines.map((line, li) => (
          <div key={li}>
            {line.split(" ").map((w, wi) => {
              const a = ats[n++] ?? ats[ats.length - 1];
              return <span key={wi} style={{ display: "inline-block", marginLeft: wi ? "0.24em" : 0, opacity: ramp(f, a, a + 3),
                scale: String(ramp(f, a, a + 6, 1.05, 1)) }}>{cased(role, w)}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** White wordmark (company name as type) over dimmed footage. */
export const WhiteMark = ({ text, at = 0, dim = 0.5 }: { text: string; at?: number; dim?: number }) => {
  const f = useCurrentFrame();
  const ready = useTypeReady();
  const role = TYPE.wordmark;
  const size = ready ? fitSize(role, text, 1440 * BIG_MAX_WIDTH) : role.size;
  return (
    <AbsoluteFill name={`${text} wordmark`} style={{ alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: "#000", opacity: ramp(f, at - 3, at + 2, 0, dim) }} />
      <div style={{ position: "relative", ...typeStyle(role, size), visibility: ready ? "visible" : "hidden",
        opacity: ramp(f, at, at + 3), scale: String(ramp(f, at, at + 6, 1.04, 1)) }}>{cased(role, text)}</div>
    </AbsoluteFill>
  );
};

/** Full black slate for the pivot line. */
export const BlackSlate = () => <AbsoluteFill name="Pivot Slate" style={{ background: "#000" }} />;

type Box = { x: number; y: number; w: number; h: number; at?: number; mode?: "dark" | "light" };
const BOX_FILTER = {
  dark: "grayscale(1) contrast(3) brightness(0.9)", // light text on a dark page -> white on black
  light: "invert(1) grayscale(1) contrast(2.2)", // dark text on a light page -> white on black
};

/**
 * edo receipt: the 1440x1080 still fills the frame, slow push to ~1.07, soft edges and a heavy vignette.
 * focus (image px) lands on to (frame px) at base zoom. Key phrases turn white-on-black, wiping left to right in 3 frames.
 */
export const Receipt = ({ src, focus = { x: 720, y: 540 }, to = { x: 720, y: 540 }, zoom = 1, push = 0.07, len = 60,
  boxes = [], boxAt = 6, dim = 0 }: {
  src: string; focus?: { x: number; y: number }; to?: { x: number; y: number }; zoom?: number; push?: number; len?: number;
  boxes?: Box[]; boxAt?: number; dim?: number;
}) => {
  const f = useCurrentFrame();
  const z = zoom * interpolate(f, [0, len], [1, 1 + push], { extrapolateLeft: "clamp", extrapolateRight: "extend" });
  const tx = Math.min(0, Math.max(1440 - 1440 * z, to.x - focus.x * z));
  const ty = Math.min(0, Math.max(1080 - 1080 * z, to.y - focus.y * z));
  const img = { position: "absolute", left: 0, top: 0, width: 1440, height: 1080 } as const;
  return (
    <AbsoluteFill name="Receipt" style={{ background: "#111", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 1080, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
        <Img src={src} style={img} />
        <Img src={src} style={{ ...img, filter: "blur(5px)",
          maskImage: "radial-gradient(ellipse 60% 56% at 50% 45%, transparent 58%, #000 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 56% at 50% 45%, transparent 58%, #000 100%)" }} />
        {dim ? <div style={{ ...img, background: "#000", opacity: dim }} /> : null}
        {boxes.map((b, i) => {
          const a = b.at ?? boxAt + i * 3;
          const p = interpolate(f, [a, a + 3], [0, 1], CL);
          if (p <= 0) return null;
          const pad = 6;
          const x = b.x - pad, y = b.y - pad, w = b.w + pad * 2, h = b.h + pad * 2;
          return <Img key={i} src={src} style={{ ...img, filter: BOX_FILTER[b.mode ?? "dark"],
            clipPath: `inset(${y}px ${1440 - x - w * p}px ${1080 - y - h}px ${x}px)` }} />;
        })}
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};
