import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Video } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import { useMediaDimensions } from "kino";

/* @founded house kit (measured from 4 @founded reels, Nov 2026; study in study/founded):
   - captions centred at 49 % H, bold grotesk (Helvetica: TeX Gyre Heros Bold, cap ~40 px = 55 px font) for the key
     words, thin italic serif (Instrument Serif Italic) for the connecting words; words appear as spoken and the line
     re-centres; no box, no dark shadow (plates are framed dark behind the words); RGB fringe on everything.
   - footage graded low-key and warm: blacks lifted to ~16, highlights capped near 200 so white type is always the
     brightest thing; warm (orange) highlights, red-warm shadows; light vignette; static scanlines (~7.4 px); grain.
   - full-frame red slates (#DF052A) and white logo cards (#FCFCFC) as punctuation. */
await Promise.all([
  loadFont({ family: "FHeros", url: "kino:bd349145-8563-4c16-882f-94f7e7747b20", weight: "700" }),
  loadFont({ family: "FSerif", url: "kino:f4c86a71-afea-452d-b6b4-a3d07fa82770", weight: "400", style: "italic" }),
]);

export const RED = "#DF052A";
export const PAPER = "#FCFCFC";
export const INK = "#0B0A09";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
const FRINGE = "-1.3px 0 rgba(255,46,46,0.55), 1.3px 0 rgba(30,170,255,0.55), 0 0 14px rgba(0,0,0,0.18)";
const FRINGE_DARK = "-1.3px 0 rgba(255,46,46,0.35), 1.3px 0 rgba(30,170,255,0.35)";

/* ---------- SHOT: footage or still, cover-fit around (cx, cy) %, slow push or pull ---------- */
export const Shot: React.FC<{
  src: string; img?: boolean; w?: number; h?: number; trimBefore?: number; cx?: number; cy?: number; zoom?: number;
  move?: "in" | "out" | "left" | "right" | "none"; rate?: number; mono?: boolean; dim?: number; rate2?: number;
  playbackRate?: number; style?: React.CSSProperties;
  /* founded devices: an inverted blue "photo window" over the subject from frame win.at; a step punch-in from frame punch */
  win?: { x: number; y: number; w: number; h: number; at: number }; punch?: number; orx?: number;
}> = ({ src, img, w: wp = 1920, h: hp = 1080, trimBefore = 0, cx = 50, cy = 50, zoom = 1, move = "in", rate = 0.035, mono, dim = 1, playbackRate = 1, style, win, punch, orx = 50 }) => {
  const f = useCurrentFrame();
  const { width: W, height: H, fps } = useVideoConfig();
  const dims = useMediaDimensions(src);
  const w = dims?.width ?? wp, h = dims?.height ?? hp;
  const t = f / fps;
  // cover-fit, then position the crop window at (cx, cy) via objectPosition (0-100 % of the overflow)
  const k = Math.max(W / w, H / h);
  const ox = (w * k - W) > 1 ? Math.min(100, Math.max(0, ((cx / 100) * w * k - W / 2) / (w * k - W) * 100)) : 50;
  const oy = (h * k - H) > 1 ? Math.min(100, Math.max(0, ((cy / 100) * h * k - H / 2) / (h * k - H) * 100)) : 50;
  const pk = punch !== undefined && f >= punch ? 1.13 : 1;
  const s = pk * zoom * (move === "in" ? 1.02 + rate * t : move === "out" ? 1.02 + Math.max(0, 0.09 - rate * t) : move === "none" ? 1 : 1.06);
  const pan = move === "left" ? -rate * t * W * 0.6 : move === "right" ? rate * t * W * 0.6 : 0;
  const filter = `brightness(${(0.86 * dim).toFixed(3)}) contrast(1.07) saturate(${mono ? 0 : 1.06})`;
  const media: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: W, height: H, objectFit: "cover", objectPosition: `${ox}% ${oy}%`, filter,
    scale: String(s), translate: `${pan}px 0px`, transformOrigin: `${orx}% ${cy}%` };
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000", ...style }}>
      {img ? <Img src={src} style={media} /> : <Video src={src} muted trimBefore={trimBefore} playbackRate={playbackRate} style={media} />}
      <GradeLayers />
      {win && f >= win.at ? (
        <div style={{ position: "absolute", left: win.x, top: win.y, width: win.w, height: win.h, overflow: "hidden",
          scale: String(interpolate(f, [win.at, win.at + 4], [1.04, 1], { ...clamp, easing: easeOut })) }}>
          {img ? <Img src={src} style={{ ...media, left: -win.x, top: -win.y, filter: "invert(1) sepia(1) hue-rotate(165deg) saturate(2.4) contrast(1.15) brightness(1.02)" }} />
            : <Video src={src} muted trimBefore={trimBefore} playbackRate={playbackRate}
                style={{ ...media, left: -win.x, top: -win.y, filter: "invert(1) sepia(1) hue-rotate(165deg) saturate(2.4) contrast(1.15) brightness(1.02)" }} />}
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(10,20,40,0.38) 1.1px, rgba(0,0,0,0) 1.5px)", backgroundSize: "4px 4px" }} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- GRADE: the warm low-key finish, rendered INSIDE each shot (Kino isolates root layers, so a
   separate blend layer cannot reach the footage) ---------- */
export const GradeLayers: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: "rgb(15,11,10)", mixBlendMode: "lighten" }} />
    <AbsoluteFill style={{ backgroundColor: "rgba(255,150,70,0.07)", mixBlendMode: "overlay" }} />
    <AbsoluteFill style={{ backgroundColor: "rgba(40,60,90,0.06)", mixBlendMode: "soft-light" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 62% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.42) 100%)" }} />
  </AbsoluteFill>
);

/* ---------- FINISH: scanlines + grain over everything (very low opacity) ---------- */
export const Finish: React.FC<{ style?: React.CSSProperties }> = ({ style }) => {
  const f = useCurrentFrame();
  const seed = f % 24;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", ...style }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(180deg, rgba(0,0,0,0.13) 0px, rgba(0,0,0,0.13) 1.2px, rgba(0,0,0,0) 1.0px, rgba(0,0,0,0) 4.14px)", opacity: 0.5 }} />
      <svg width={540} height={960} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", opacity: 0.05 }}>
        <filter id="fgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter="url(#fgrain)" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- CAP: one phrase, built word by word, centred (re-centres as words land) ---------- */
export type Word = { t: string; b?: boolean; at: number };
export const Cap: React.FC<{ words: Word[]; y?: number; size?: number; color?: string; box?: boolean; dark?: boolean; style?: React.CSSProperties }> = ({
  words, y: yIn, size = 58, color = "#FFFFFF", box, dark, style,
}) => {
  const f = useCurrentFrame();
  const { width: CW, height: CH } = useVideoConfig();
  const y = yIn ?? (CH > CW ? 49 : 91); // @founded: mid-frame (49 % H) on 9:16; lower third (91 %) on 16:9
  const shown = words.filter((w) => f >= w.at && w.t.length > 0);
  if (!shown.length) return null;
  const ink = dark ? INK : color;
  // the red box fades in with its first word, so it never flashes empty (fix from the Nov 2026 review)
  const boxIn = box ? interpolate(f, [shown[0].at, shown[0].at + 3], [0, 1], clamp) : 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, translate: "0 -50%", textAlign: "center", whiteSpace: "nowrap", ...style }}>
      <span style={{ display: "inline-block", opacity: boxIn, padding: box ? `${size * 0.14}px ${size * 0.3}px ${size * 0.2}px` : 0, backgroundColor: box ? RED : "transparent" }}>
        {shown.map((w, i) => {
          const o = box && i === 0 ? 1 : interpolate(f, [w.at, w.at + 3], [0, 1], clamp);
          const serif = box || !w.b;
          return (
            <span key={i} style={{
              opacity: o, color: ink, fontFamily: serif ? "FSerif" : "FHeros", fontStyle: serif ? "italic" : "normal",
              fontWeight: serif ? 400 : 700, fontSize: serif ? size * 1.13 : size, letterSpacing: serif ? "-0.01em" : "-0.045em",
              lineHeight: 1, marginLeft: i === 0 ? 0 : size * 0.2, textShadow: dark || box ? (box ? "none" : FRINGE_DARK) : FRINGE,
            }}>{w.t}</span>
          );
        })}
      </span>
    </div>
  );
};

/* ---------- NAME: two-line intro ("Meet" small serif over a bigger bold name) ---------- */
export const Name: React.FC<{ pre: string; name: string; preAt: number; nameAt: number; y?: number; size?: number; style?: React.CSSProperties }> = ({ pre, name, preAt, nameAt, y = 49, size = 55, style }) => {
  const f = useCurrentFrame();
  const o1 = interpolate(f, [preAt, preAt + 3], [0, 1], clamp);
  const o2 = interpolate(f, [nameAt, nameAt + 3], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, translate: "0 -50%", textAlign: "center", whiteSpace: "nowrap", zIndex: 4, ...style }}>
      <div style={{ opacity: o1, fontFamily: "FSerif", fontStyle: "italic", fontSize: size * 1.15, color: "#fff", lineHeight: 1, textShadow: FRINGE, marginBottom: size * 0.05 }}>{pre}</div>
      <div style={{ opacity: f >= nameAt ? o2 : 0, fontFamily: "FHeros", fontWeight: 700, fontSize: size * 1.5, letterSpacing: "-0.05em", color: "#fff", lineHeight: 1, textShadow: FRINGE }}>{name}</div>
    </div>
  );
};

/* ---------- SLATE: full-frame colour (red punctuation / black silence) ---------- */
export const Slate: React.FC<{ color: string; style?: React.CSSProperties }> = ({ color, style }) => (
  <AbsoluteFill style={{ backgroundColor: color, ...style }} />
);

/* ---------- CARD: white logo card, logo drifts in scale, RGB fringe ---------- */
export const Card: React.FC<{ src: string; width: number; y?: number; style?: React.CSSProperties }> = ({ src, width, y = 50, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = 1 + 0.03 * (f / fps);
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, ...style }}>
      <Img src={src} style={{ position: "absolute", left: "50%", top: `${y}%`, width, translate: "-50% -50%", scale: String(s),
        filter: "drop-shadow(-1.4px 0 rgba(255,40,40,0.45)) drop-shadow(1.4px 0 rgba(20,160,255,0.45))" }} />
    </AbsoluteFill>
  );
};

/* ---------- COUNT: money counting up ("$64" serif italic + "BILLION" bold caps) ---------- */
export const Count: React.FC<{ from: number; to: number; prefix?: string; unit: string; decimals?: number; dur?: number; y?: number; size?: number; commas?: boolean; style?: React.CSSProperties }> = ({
  from, to, prefix = "$", unit, decimals = 0, dur = 16, y = 49, size = 96, commas, style,
}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [0, dur], [from, to], { ...clamp, easing: easeOut });
  const num = commas ? Math.round(v).toLocaleString("en-US") : v.toFixed(decimals);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, translate: "0 -50%", textAlign: "center", whiteSpace: "nowrap", color: "#fff", ...style }}>
      <span style={{ fontFamily: "FSerif", fontStyle: "italic", fontSize: size, lineHeight: 1, textShadow: FRINGE, fontVariantNumeric: "tabular-nums" }}>{prefix}{num}</span>
      {unit ? <span style={{ fontFamily: "FHeros", fontWeight: 700, fontSize: size * 0.34, letterSpacing: "0.02em", marginLeft: size * 0.14, textShadow: FRINGE }}>{unit}</span> : null}
    </div>
  );
};

/* ---------- PAPER: a document receipt framed on a region, with red marks drawing on ---------- */
export type Mark = { x0: number; y0: number; x1: number; y1: number; at: number; kind?: "box" | "line" };
export const Paper: React.FC<{ src: string; pw: number; ph: number; region: number[]; marks?: Mark[]; rate?: number; bg?: string; style?: React.CSSProperties }> = ({
  src, pw, ph, region, marks = [], rate = 0.03, bg = "#0b0a09", style,
}) => {
  const f = useCurrentFrame();
  const { width: W, height: H, fps } = useVideoConfig();
  const [rx0, ry0, rx1, ry1] = region;
  const k = (W * 0.98) / (rx1 - rx0);
  const ox = W / 2 - ((rx0 + rx1) / 2) * k, oy = H / 2 - ((ry0 + ry1) / 2) * k;
  const s = 1 + rate * (f / fps);
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden", ...style }}>
      <AbsoluteFill style={{ scale: String(s), transformOrigin: "50% 50%" }}>
        <Img src={src} style={{ position: "absolute", left: ox, top: oy, width: pw * k, height: ph * k, filter: "brightness(0.8) contrast(1.12) sepia(0.22) blur(0.4px)" }} />
        {marks.map((m, i) => {
          const p = interpolate(f, [m.at, m.at + 6], [0, 1], { ...clamp, easing: easeOut });
          const x = ox + m.x0 * k, y = oy + m.y0 * k, w = (m.x1 - m.x0) * k, h = (m.y1 - m.y0) * k;
          return m.kind === "line"
            ? <div key={i} style={{ position: "absolute", left: x, top: y + h - 6, width: w * p, height: 6, backgroundColor: RED }} />
            : <div key={i} style={{ position: "absolute", left: x - 8, top: y - 8, width: w + 16, height: h + 16, border: `5px solid ${RED}`, opacity: p, scale: String(1.08 - 0.08 * p) }} />;
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 62% 55% at 48% 46%, rgba(255,190,120,0.10) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.62) 100%)" }} />
    </AbsoluteFill>
  );
};

/* ---------- NAMETAG (16:9, edo): bottom-left, a red dot, the name, then the context ---------- */
export const NameTag: React.FC<{ name: string; ctx: string; at?: number; style?: React.CSSProperties }> = ({ name, ctx, at = 0, style }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 5], [0, 1], clamp);
  const x = interpolate(f, [at, at + 7], [-24, 0], { ...clamp, easing: easeOut });
  return (
    <div style={{ position: "absolute", left: 72, top: 68, opacity: o, translate: x + "px 0px", display: "flex", alignItems: "center", gap: 16, ...style }}>
      <div style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: RED }} />
      <div style={{ fontFamily: "FHeros", fontWeight: 700, fontSize: 40, letterSpacing: "-0.03em", color: "#fff", textShadow: FRINGE }}>{name}</div>
      <div style={{ fontFamily: "FSerif", fontStyle: "italic", fontSize: 40, color: "rgba(255,255,255,0.8)", textShadow: FRINGE }}>{ctx}</div>
    </div>
  );
};

/* ---------- YEAR: an edo year stamp, big serif year centred, drifting ---------- */
export const Year: React.FC<{ year: string; at?: number; style?: React.CSSProperties }> = ({ year, at = 0, style }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 3], [0, 1], clamp);
  const s = interpolate(f, [at, at + 6], [1.25, 1], { ...clamp, easing: easeOut }) * (1 + 0.002 * Math.max(0, f - at));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: "45%", translate: "0 -50%", textAlign: "center", opacity: o, scale: String(s), ...style }}>
      <span style={{ fontFamily: "FSerif", fontStyle: "italic", fontSize: 300, lineHeight: 1, color: "#fff", textShadow: FRINGE }}>{year}</span>
    </div>
  );
};
