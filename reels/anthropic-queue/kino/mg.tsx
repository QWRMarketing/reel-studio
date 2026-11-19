import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { RED, PAPER, INK } from "./founded";
import { Video } from "@remotion/media";

/* Film 2 motion graphics (Claude-made, @founded language): white cards, red accents, Heros caps labels, serif italic
   numbers, a dark plate with a soft spotlight. Every component takes style for its timeline zIndex. */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);
const FRINGE = "-1.2px 0 rgba(255,46,46,0.5), 1.2px 0 rgba(30,170,255,0.5)";
const pop = (f: number, at: number, fps: number) => spring({ frame: f - at, fps, config: { damping: 15, stiffness: 180, mass: 0.6 } });
const label: React.CSSProperties = { fontFamily: "FHeros", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" };

const Dark: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties; plate?: string; trim?: number }> = ({ children, style, plate, trim = 0 }) => {
  const f = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0A09", overflow: "hidden", ...style }}>
      {plate ? <Video src={plate} muted trimBefore={trim} style={{ position: "absolute", left: -60, top: -60, width: W + 120, height: H + 120, objectFit: "cover",
        filter: "blur(9px) brightness(0.34) saturate(0.85) contrast(1.1)", scale: String(1.08 + 0.0012 * f) }} /> : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 55% at 50% 52%, rgba(255,200,150,0.12) 0%, rgba(0,0,0,0) 60%), radial-gradient(ellipse 85% 75% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)" }} />
      <AbsoluteFill style={{ perspective: 1600 }}>
        <AbsoluteFill style={{ rotate: `${interpolate(f, [0, 90], [-1.2, 1.2])}deg`, transform: `rotateX(${interpolate(f, [0, 12], [10, 3], { ...clamp, easing: out })}deg)`,
          scale: String(interpolate(f, [0, 10], [1.12, 1], { ...clamp, easing: out }) * (1 + 0.0009 * f)) }}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 7 supplier logos snapping into a grid on a white card, leaving the caption band clear. */
export const LogoGrid: React.FC<{ logos: string[]; at?: number; stagger?: number; style?: React.CSSProperties }> = ({ logos, at = 0, stagger = 2, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slots = [[28, 17], [72, 17], [28, 31], [72, 31], [28, 67], [72, 67], [50, 81]];
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, ...style }}>
      {logos.map((src, i) => {
        const p = pop(f, at + i * stagger, fps);
        const [x, y] = slots[i];
        return <Img key={i} src={src} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: 380, height: 150, objectFit: "contain", translate: "-50% -50%",
          opacity: Math.min(1, p * 1.4), scale: String(0.8 + 0.2 * p), filter: "drop-shadow(-1.2px 0 rgba(255,40,40,0.35)) drop-shadow(1.2px 0 rgba(20,160,255,0.35))" }} />;
      })}
    </AbsoluteFill>
  );
};

/* 100 dots, `pct` of them fill red as the number is spoken; at `hollowAt` the filled ones lose their fill ("no votes"). */
export const DotGrid: React.FC<{ pct: number; fillAt: number; fillDur: number; hollowAt: number; logos: string[]; plate?: string; trim?: number; style?: React.CSSProperties }> = ({ pct, fillAt, fillDur, hollowAt, logos, style , plate, trim}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const filled = interpolate(f, [fillAt, fillAt + fillDur], [0, pct], { ...clamp, easing: out });
  const hollow = interpolate(f, [hollowAt, hollowAt + 6], [0, 1], clamp);
  const S = 64, N = 10, x0 = 540 - (S * N) / 2 + S / 2, y0 = 1060;
  return (
    <Dark style={style} plate={plate} trim={trim}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 36 }}>
        {logos.map((src, i) => {
          const p = pop(f, 2 + i * 3, fps);
          return <div key={i} style={{ backgroundColor: PAPER, borderRadius: 60, padding: "26px 44px", opacity: p, scale: String(0.9 + 0.1 * p) }}>
            <Img src={src} style={{ height: 70, width: 230, objectFit: "contain", display: "block" }} />
          </div>;
        })}
      </div>
      {Array.from({ length: N * N }, (_, i) => {
        const r = Math.floor(i / N), c = i % N;
        const on = i < Math.floor(filled), part = i === Math.floor(filled) ? filled - Math.floor(filled) : 0;
        const fillA = (on ? 1 : part) * (1 - hollow);
        return <div key={i} style={{ position: "absolute", left: x0 + c * S - 22, top: y0 + r * S - 22, width: 44, height: 44, borderRadius: "50%",
          backgroundColor: fillA > 0 ? `rgba(223,5,42,${fillA})` : "rgba(255,255,255,0.10)",
          border: on || part ? `3px solid rgba(223,5,42,${0.35 + 0.65 * hollow})` : "3px solid rgba(255,255,255,0.0)", boxSizing: "border-box" }} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: y0 + S * N - 6, textAlign: "center", ...label, fontSize: 30, color: "rgba(255,255,255,0.75)", opacity: 1 - hollow }}>
        {filled.toFixed(1)}% of the company</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: y0 + S * N - 6, textAlign: "center", ...label, fontSize: 30, color: RED, opacity: hollow }}>0 votes</div>
    </Dark>
  );
};

/* One engraved share certificate; a red seal lands; then a vote meter fills to 50.1 %. */
export const Certificate: React.FC<{ sealAt: number; meterAt: number; meterDur?: number; pct?: number; plate?: string; trim?: number; style?: React.CSSProperties }> = ({ sealAt, meterAt, meterDur = 20, pct = 50.1, style , plate, trim}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, 0, fps);
  const seal = pop(f, sealAt, fps);
  const m = interpolate(f, [meterAt, meterAt + meterDur], [0, pct], { ...clamp, easing: out });
  const meterOn = interpolate(f, [meterAt - 4, meterAt], [0, 1], clamp);
  const guilloche = "repeating-radial-gradient(circle at 50% 50%, rgba(120,90,40,0.18) 0 2px, rgba(0,0,0,0) 2px 7px)";
  return (
    <Dark style={style} plate={plate} trim={trim}>
      <div style={{ position: "absolute", left: 90, top: 230, width: 900, height: 600, rotate: `${-2 + 2 * p}deg`, scale: String(0.92 + 0.08 * p), opacity: p,
        backgroundColor: "#F3EBD8", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", padding: 26, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", inset: 26, border: "10px double rgba(110,80,35,0.7)", backgroundImage: guilloche }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", ...label, fontSize: 30, color: "rgba(70,50,20,0.85)" }}>Certificate of stock</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 185, textAlign: "center", fontFamily: "FSerif", fontStyle: "italic", fontSize: 150, lineHeight: 1, color: INK }}>One share</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", ...label, fontSize: 26, color: "rgba(70,50,20,0.8)" }}>held by the founders</div>
        <div style={{ position: "absolute", right: 70, bottom: 50, width: 150, height: 150, borderRadius: "50%", backgroundColor: RED, opacity: seal,
          scale: String(1.6 - 0.6 * seal), boxShadow: "0 6px 14px rgba(0,0,0,0.35), inset 0 0 0 10px rgba(255,255,255,0.12)" }} />
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 1240, opacity: meterOn }}>
        <div style={{ ...label, fontSize: 28, color: "rgba(255,255,255,0.7)", marginBottom: 18 }}>Share of the vote</div>
        <div style={{ height: 34, backgroundColor: "rgba(255,255,255,0.12)", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${m}%`, backgroundColor: RED }} />
          <div style={{ position: "absolute", left: "50%", top: -14, bottom: -14, width: 3, backgroundColor: "rgba(255,255,255,0.8)" }} />
        </div>
        <div style={{ marginTop: 26, fontFamily: "FSerif", fontStyle: "italic", fontSize: 120, color: "#fff", textShadow: FRINGE, lineHeight: 1 }}>{m.toFixed(1)}%</div>
      </div>
    </Dark>
  );
};

/* Seven board seats around a table; four turn red; later each red seat gets "0 shares". */
export const Seats: React.FC<{ redAt: number; zeroAt: number; plate?: string; trim?: number; style?: React.CSSProperties }> = ({ redAt, zeroAt, style , plate, trim}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cx = 540, cy = 1340, rx = 380, ry = 230;
  const seats = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.08 + (i / 6) * 0.84) ; return [cx + rx * Math.cos(a) * -1, cy + ry * Math.sin(a)]; });
  const z = interpolate(f, [zeroAt, zeroAt + 5], [0, 1], clamp);
  return (
    <Dark style={style} plate={plate} trim={trim}>
      <div style={{ position: "absolute", left: cx - 300, top: cy - 120, width: 600, height: 240, borderRadius: "50%", backgroundColor: "#2A1D14",
        boxShadow: "inset 0 0 40px rgba(0,0,0,0.6), 0 20px 40px rgba(0,0,0,0.5)" }} />
      {seats.map(([x, y], i) => {
        const p = pop(f, i * 2, fps);
        const red = i < 4 && f >= redAt + i * 3;
        return (
          <div key={i} style={{ position: "absolute", left: x - 48, top: y - 48, width: 96, height: 96, borderRadius: 22, opacity: p, scale: String(0.8 + 0.2 * p),
            backgroundColor: red ? RED : "rgba(255,255,255,0.16)", border: "3px solid rgba(255,255,255,0.25)", boxSizing: "border-box" }}>
            {red ? <div style={{ position: "absolute", left: -40, right: -40, top: 104, textAlign: "center", ...label, fontSize: 22, color: "#fff", opacity: z }}>0 shares</div> : null}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", ...label, fontSize: 30, color: "rgba(255,255,255,0.7)", opacity: interpolate(f, [redAt, redAt + 6], [0, 1], clamp) }}>
        The trust: 4 of 7 seats</div>
    </Dark>
  );
};

/* What it promised against what it earned. */
export const Bars: React.FC<{ aAt: number; bAt: number; plate?: string; trim?: number; style?: React.CSSProperties }> = ({ aAt, bAt, style , plate, trim}) => {
  const f = useCurrentFrame();
  const H = 1100, base = 1660;
  const a = interpolate(f, [aAt, aAt + 12], [0, 1], { ...clamp, easing: out });
  const b = interpolate(f, [bAt, bAt + 8], [0, 1], { ...clamp, easing: out });
  const bh = H * (17 / 895.4);
  return (
    <Dark style={style} plate={plate} trim={trim}>
      <div style={{ position: "absolute", left: 210, top: base - H * a, width: 260, height: H * a, backgroundColor: RED }} />
      <div style={{ position: "absolute", left: 610, top: base - Math.max(3, bh * b), width: 260, height: Math.max(3, bh * b), backgroundColor: "#fff", opacity: b }} />
      <div style={{ position: "absolute", left: 120, right: 120, top: base, height: 3, backgroundColor: "rgba(255,255,255,0.4)" }} />
      <div style={{ position: "absolute", left: 160, width: 360, top: base + 24, textAlign: "center", opacity: a }}>
        <div style={{ fontFamily: "FSerif", fontStyle: "italic", fontSize: 72, color: "#fff", textShadow: FRINGE }}>$895.4B</div>
        <div style={{ ...label, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>promised</div>
      </div>
      <div style={{ position: "absolute", left: 560, width: 360, top: base + 24, textAlign: "center", opacity: b }}>
        <div style={{ fontFamily: "FSerif", fontStyle: "italic", fontSize: 72, color: "#fff", textShadow: FRINGE }}>$17B</div>
        <div style={{ ...label, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>earned last quarter</div>
      </div>
    </Dark>
  );
};

/* The one ticket: it rises out of a slot; later the suppliers' marks print onto its stub. */
export const Ticket: React.FC<{ number: string; printAt?: number; logos?: string[]; style?: React.CSSProperties }> = ({ number, printAt = 9999, logos = [], style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 1, fps, config: { damping: 18, stiffness: 120, mass: 0.9 } });
  const holes = "radial-gradient(circle at 0 50%, rgba(0,0,0,1) 9px, rgba(0,0,0,0) 10px)";
  return (
    <Dark style={style}>
      <div style={{ position: "absolute", left: 120, right: 120, top: 1230, height: 30, backgroundColor: "#151210", borderRadius: 8, boxShadow: "inset 0 6px 10px rgba(0,0,0,0.9)" }} />
      <div style={{ position: "absolute", left: 540 - 300, top: 1245 - 640 * p, width: 600, height: 640, rotate: `${-3 * p}deg`, overflow: "hidden",
        clipPath: "inset(0 0 0 0)" }}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: RED, boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
          WebkitMaskImage: `${holes}, linear-gradient(#000,#000)`, WebkitMaskSize: "28px 28px, 100% 100%", WebkitMaskRepeat: "repeat-y, no-repeat",
          WebkitMaskComposite: "xor" as any }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", ...label, fontSize: 30, color: "rgba(255,255,255,0.85)" }}>Your number</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontFamily: "FHeros", fontWeight: 700, fontSize: 250, letterSpacing: "-0.05em", color: "#fff", lineHeight: 1 }}>{number}</div>
        <div style={{ position: "absolute", left: 40, right: 40, top: 470, borderTop: "4px dashed rgba(255,255,255,0.5)" }} />
        <div style={{ position: "absolute", left: 30, right: 30, top: 505, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
          {logos.map((src, i) => (
            <div key={i} style={{ backgroundColor: "#fff", borderRadius: 10, padding: "8px 12px", opacity: f >= printAt + i * 2 ? 1 : 0 }}>
              <Img src={src} style={{ height: 34, width: 110, objectFit: "contain", display: "block" }} />
            </div>
          ))}
        </div>
      </div>
    </Dark>
  );
};

/* A take-a-number display: NOW SERVING, digits stepping. */
export const NowServing: React.FC<{ from: number; to: number; stepEvery?: number; style?: React.CSSProperties }> = ({ from, to, stepEvery = 8, style }) => {
  const f = useCurrentFrame();
  const n = Math.min(to, from + Math.floor(f / stepEvery));
  return (
    <Dark style={style}>
      <div style={{ position: "absolute", left: 140, right: 140, top: 520, height: 520, backgroundColor: "#050505", borderRadius: 24, border: "6px solid #222",
        boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", ...label, fontSize: 40, color: "rgba(255,80,60,0.85)" }}>Now serving</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: "FHeros", fontWeight: 700, fontSize: 280, color: "#FF2A1A",
          letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums", textShadow: "0 0 30px rgba(255,40,20,0.8)", lineHeight: 1 }}>{String(n).padStart(3, "0")}</div>
      </div>
    </Dark>
  );
};

/* A company mark on a white pill, laid over footage (separate layer above a Shot). */
export const LogoPill: React.FC<{ src: string; y?: number; w?: number; style?: React.CSSProperties }> = ({ src, y = 24, w = 280, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, 0, fps);
  return (
    <div style={{ position: "absolute", left: "50%", top: `${y}%`, translate: "-50% -50%", backgroundColor: PAPER, borderRadius: 80, padding: "26px 48px",
      opacity: p, scale: String(0.85 + 0.15 * p), boxShadow: "0 18px 40px rgba(0,0,0,0.45)", ...style }}>
      <Img src={src} style={{ width: w, height: w * 0.32, objectFit: "contain", display: "block" }} />
    </div>
  );
};
