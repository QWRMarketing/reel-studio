import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { COLOR, KICKER, PAL, TYPE } from "./style.ts";
import { CL, F } from "./kit.tsx";

// Motion pack "metro", MOTION PAGES: the AGI money reel's motion grammar (pages, punch, montage, tiles, charts,
// receipts printing, split bars, counts, multiply, glitch / crack) in the METRO look: Heros/Arimo Bold, charcoal on a
// pure white page or white on a near-black page, tiny tracked caps kickers, muted red #D8141C ONLY for North Korea.
// No blue, no cream, no green (the DPRK flag badge keeps its own colours; flag={false} drops it).
// Contract: a gfx shot {kind: "gfx", gfx: {use: "<Name>", props: {...}}} (re-exported from metro/gfx.tsx). Each page
// is ≤ 3.5 s at 30 fps and ENDS ON AN ACTION (a slam, a crack, a count landing). Internal timing is in frames from the
// shot's first frame (step / every / land); TIME_KEYS the build converts (split, stops[].at) are reel seconds →
// absolute frames, so they are read relative to `from`. Media: `src` takes a reel asset path (the build swaps in the
// kino id and sets video: true for clips); `inPoint` = seconds into the clip.
// Facts behind the defaults: reels/binance-heist/01-topic/FACTS.md (F1, F3, F4, F5, F12, F14, F16, F19).

const WHITE = "#ffffff";
const DARK = PAL.field; // near-black page
const INK = COLOR.charcoal;
const INK_DIM = "rgba(58,58,58,0.58)";
const INK_FAINT = "rgba(58,58,58,0.14)";
const ON_DARK_DIM = "rgba(255,255,255,0.62)";
const RED = COLOR.red; // North Korea only
const RED_GLOW = "0 0 26px rgba(216,20,28,0.55), 0 4px 18px rgba(0,0,0,0.5)";
const CARD = "#18181b";
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const SNAP = Easing.bezier(0.7, 0, 0.2, 1);
const ramp = (f: number, a: number, b: number, from = 0, to = 1, e: (t: number) => number = OUT) => interpolate(f, [a, Math.max(a + 0.01, b)], [from, to], { ...CL, easing: e });
/** the metro slam: 1.9× → 1 in 4 frames */
const slamS = (f: number, at: number, len = 4, from = 1.9) => interpolate(f, [at, at + len], [from, 1], { ...CL, easing: Easing.out(Easing.cubic) });
/** a decaying shake after a slam */
const shake = (f: number, at: number, amp = 10) => (f < at ? 0 : Math.sin((f - at) * 2.7) * amp * Math.exp(-(f - at) / 4));
const isVideo = (src: string, video?: boolean) => video ?? /\.(mp4|mov|webm|m4v)$/i.test(src);
const fmt = (v: number, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const big = (size: number, color: string, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.sans, fontWeight: 700, fontSize: size, letterSpacing: `${TYPE.trackingBig}em`, lineHeight: 0.95, color, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", ...extra });
const caps = (size: number, color: string, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.sans, fontWeight: 700, fontSize: size, letterSpacing: `${KICKER.track}em`, textTransform: "uppercase", color, whiteSpace: "nowrap", ...extra });
const body = (size: number, color: string, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.sans, fontWeight: 700, fontSize: size, letterSpacing: `${TYPE.tracking}em`, lineHeight: 1.08, color, ...extra });

const Page: React.FC<{ dark?: boolean; children?: React.ReactNode; name?: string }> = ({ dark = false, children, name = "Page" }) => (
	<AbsoluteFill name={name} style={{ background: dark ? DARK : WHITE, overflow: "hidden" }}>{children}</AbsoluteFill>
);

/** tiny tracked caps (the metro kicker), typed on */
export const Kicker: React.FC<{ text: string; at?: number; x?: number; y?: number; dark?: boolean; align?: "left" | "center" | "right"; color?: string; size?: number }> = ({ text, at = 0, x = 72, y = 62, dark = false, align = "left", color, size = 24 }) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const n = Math.floor((f - at) * 2.6);
	const pos: React.CSSProperties = align === "left" ? { left: x * k } : align === "right" ? { right: x * k } : { left: 0, right: 0, textAlign: "center" };
	return <div name={`Kicker ${text}`} style={{ position: "absolute", top: y * k, ...pos, ...caps(size * k, color ?? (dark ? ON_DARK_DIM : INK_DIM)) }}>{text.slice(0, Math.max(0, n))}</div>;
};

/** a picture or a clip filling its box */
const Media: React.FC<{ src: string; video?: boolean; inPoint?: number; pos?: string; zoom?: number; dim?: number }> = ({ src, video, inPoint = 0, pos = "50% 50%", zoom = 1, dim = 0 }) => {
	const { fps } = useVideoConfig();
	const st: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(zoom) };
	return (
		<>
			{isVideo(src, video) ? <Video src={src} muted trimBefore={Math.max(0, Math.round(inPoint * fps))} objectFit="cover" style={st} /> : <Img src={src} style={st} />}
			{dim ? <div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim }} /> : null}
		</>
	);
};

// ---- generic TileShot: a crowded clip sits small and framed on a clean page instead of full-frame -------------------
/** A clip or photo SMALL on a clean page. look "polaroid" (white border, label under the picture) or "card" (r16,
 *  soft shadow, caps label under it). The tile drops in and its tilt settles, the picture pushes in slowly inside the
 *  frame, the tile drifts. bg "white" (captions go charcoal) | "dark". Ends on the label landing. */
export const TileShot: React.FC<{ from?: number; src: string; video?: boolean; inPoint?: number; bg?: "white" | "dark"; look?: "polaroid" | "card"; label?: string; kicker?: string; w?: number; x?: number; y?: number; rot?: number; pos?: string }> = ({
	src, video, inPoint = 0, bg = "white", look = "polaroid", label, kicker, w = 0.54, x = 0.5, y = 0.46, rot = -2.5, pos = "50% 50%",
}) => {
	const f = useCurrentFrame();
	const { width, height, durationInFrames } = useVideoConfig();
	const k = height / 1080;
	const dark = bg === "dark";
	const p = ramp(f, 0, 10);
	const W = width * w, H = W * 0.6;
	const pad = look === "polaroid" ? W * 0.034 : 0;
	const foot = look === "polaroid" ? pad * 3.4 : 0;
	const push = interpolate(f, [0, Math.max(45, durationInFrames)], [1.03, 1.12], CL);
	const lp = ramp(f, 9, 15);
	return (
		<Page dark={dark} name="Tile shot">
			{kicker ? <Kicker text={kicker} dark={dark} /> : null}
			<div name="Tile" style={{ position: "absolute", left: width * x - W / 2 - pad, top: height * y - (H + foot) / 2 - pad, width: W + 2 * pad, height: H + 2 * pad + foot, boxSizing: "border-box", background: look === "polaroid" ? WHITE : "transparent", padding: pad, borderRadius: look === "card" ? 16 * k : 2, border: look === "polaroid" && !dark ? `1px solid ${INK_FAINT}` : "none", boxShadow: dark ? "0 26px 60px rgba(0,0,0,0.65)" : "0 24px 56px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.08)", opacity: p, transform: `translate(${f * 0.35 * k}px, ${(1 - p) * 46 * k}px) rotate(${rot * (0.45 + 0.55 * p)}deg) scale(${1.07 - 0.07 * p})` }}>
				<div style={{ position: "relative", width: W, height: H, overflow: "hidden", borderRadius: look === "card" ? 16 * k : 0, background: "#000" }}><Media src={src} video={video} inPoint={inPoint} pos={pos} zoom={push} /></div>
				{look === "polaroid" && label ? <div style={{ position: "absolute", left: pad, right: pad, bottom: foot * 0.32, textAlign: "center", ...body(Math.max(24, W * 0.036), INK), opacity: lp, transform: `translateY(${(1 - lp) * 6}px)` }}>{label}</div> : null}
			</div>
			{look === "card" && label ? <div style={{ position: "absolute", left: 0, right: 0, top: height * y + H / 2 + 34 * k, textAlign: "center", ...caps(26 * k, dark ? ON_DARK_DIM : INK_DIM), opacity: lp }}>{label}</div> : null}
		</Page>
	);
};

// ---- (1) BinanceDrain: the opener (from 06-cut/pages.tsx, restyled: metro type, money WHITE, red only for NK) ---------
const CHAINS = ["ETH", "BTC", "TRX", "XRP", "SOL", "ARB", "OP", "BASE", "AVAX", "POL"];
const NK_BLUE = "#024FA2", NK_RED = "#ED1C27";
const star = (cx: number, cy: number, R: number, r = R * 0.382) => Array.from({ length: 10 }, (_, i) => {
	const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R;
	return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
}).join(" ");
const NKBadge: React.FC<{ w: number; flag: boolean }> = ({ w, flag }) => flag ? (
	<svg width={w} height={w} viewBox="5 0 30 30" style={{ display: "block", borderRadius: "50%" }}>
		<rect width={60} height={30} fill={NK_BLUE} /><rect y={6} width={60} height={18} fill="#fff" /><rect y={7} width={60} height={16} fill={NK_RED} />
		<circle cx={20} cy={15} r={7.6} fill="#fff" /><polygon points={star(20, 15.5, 7.1)} fill={NK_RED} />
	</svg>
) : (
	<div style={{ width: w, height: w, borderRadius: "50%", background: CARD, display: "flex", alignItems: "center", justifyContent: "center", ...caps(w * 0.2, RED, { letterSpacing: "0.08em" }) }}>DPRK</div>
);
/** 10 hot wallets drain into one badge while the minutes run and the money counts up; lands on "$6.3 billion". */
export const BinanceDrain: React.FC<{ from?: number; land?: number; amount?: number; stamp?: string; label?: string; flag?: boolean }> = ({ land = 34, amount = 6.3, stamp = "29 OCT 2026 · 20:05 UTC · BINANCE", label = "STOLEN", flag = true }) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const B = [width * 0.76, height * 0.37];
	const ww = width * 0.15, wh = 88 * k;
	const wallets = CHAINS.map((c, i) => ({ c, x: width * 0.07 + (i % 2) * (ww + 22 * k), y: height * 0.17 + Math.floor(i / 2) * (wh + 18 * k) }));
	const start = (i: number) => 2 + i * 1.6;
	const stolen = amount * ramp(f, 4, land, 0, 1, Easing.out(Easing.cubic));
	const beat = f >= 14 ? (f - 14) % 8 : -1;
	const mins = Math.min(20, Math.floor(interpolate(f, [4, land], [0, 20], CL)));
	const coins = Array.from({ length: 40 }, (_, i) => ({ t0: 3 + i * 0.75, w: i % CHAINS.length }));
	const bez = (a: number[], t: number) => { const c = [(a[0] + B[0]) / 2, Math.min(a[1], B[1]) - 220 * k]; return [0, 1].map((j) => (1 - t) ** 2 * a[j] + 2 * (1 - t) * t * c[j] + t * t * B[j]); };
	const sl = slamS(f, land, 4, 1.18);
	return (
		<Page dark name="Binance drain">
			<Kicker text={stamp} dark />
			<div style={{ position: "absolute", right: 72 * k, top: 52 * k, ...big(34 * k, WHITE, { letterSpacing: "0" }), opacity: ramp(f, 2, 6) }}>+{String(mins).padStart(2, "0")}:00 MIN</div>
			<svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
				{beat >= 0 ? <circle cx={B[0]} cy={B[1]} r={interpolate(beat, [0, 7], [96, 160], CL) * k} fill="none" stroke={RED} strokeWidth={4} opacity={interpolate(beat, [0, 7], [0.85, 0], CL)} /> : null}
				{coins.map(({ t0, w }, i) => {
					const p = interpolate(f, [t0, t0 + 10], [0, 1], { ...CL, easing: Easing.inOut(Easing.quad) });
					if (f < t0 || p >= 1) return null;
					const [x, y] = bez([wallets[w].x + ww, wallets[w].y + wh / 2], p);
					return <g key={i} transform={`translate(${x} ${y}) scale(${(1.15 - 0.5 * p) * k})`}><circle r={20} fill="#ececef" stroke="rgba(0,0,0,0.35)" strokeWidth={2} /><text y={6} textAnchor="middle" fontFamily={F.sans} fontWeight={700} fontSize={CHAINS[w].length > 3 ? 10 : 13} fill={INK}>{CHAINS[w]}</text></g>;
				})}
			</svg>
			{wallets.map(({ c, x, y }, i) => {
				const d = ramp(f, start(i), start(i) + 16);
				const empty = d >= 1;
				return (
					<div key={c} style={{ position: "absolute", left: x, top: y, width: ww, height: wh, boxSizing: "border-box", padding: `${12 * k}px ${14 * k}px`, borderRadius: 12 * k, background: CARD, border: `2px solid ${empty ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.14)"}`, translate: `${d > 0 && !empty ? Math.sin((f + i) * 2.3) * 2 : 0}px 0` }}>
						<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
							<span style={body(24 * k, WHITE)}>{c}</span><span style={caps(12 * k, empty ? WHITE : "rgba(255,255,255,0.5)")}>{empty ? "drained" : d > 0 ? "out" : "hot wallet"}</span>
						</div>
						<div style={{ marginTop: 14 * k, height: 10 * k, borderRadius: 5, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}><div style={{ width: `${(1 - d) * 100}%`, height: "100%", background: WHITE }} /></div>
					</div>
				);
			})}
			<div style={{ position: "absolute", left: B[0], top: B[1], translate: "-50% -50%", borderRadius: "50%", border: `5px solid ${WHITE}`, boxShadow: "0 4px 26px rgba(0,0,0,0.6)", scale: String(beat >= 0 ? 1 + 0.07 * Math.max(0, 1 - beat / 4) : 1) }}><NKBadge w={170 * k} flag={flag} /></div>
			<div style={{ position: "absolute", left: B[0], top: B[1] + 112 * k, translate: "-50% 0", ...caps(40 * k, RED, { letterSpacing: `${KICKER.track * 0.6}em`, textShadow: RED_GLOW }) }}>North Korea</div>
			<div style={{ position: "absolute", left: 0, right: 0, top: height * 0.7, textAlign: "center", opacity: ramp(f, land - 1, land + 2) }}><span style={caps(26 * k, ON_DARK_DIM)}>{label}</span></div>
			<div style={{ position: "absolute", left: 0, right: 0, top: height * 0.745, display: "flex", justifyContent: "center", alignItems: "baseline", scale: String(sl), translate: `${shake(f, land, 6 * k)}px 0` }}>
				<span style={big(180 * k, WHITE, { textShadow: "0 6px 24px rgba(0,0,0,0.5)" })}>${stolen.toFixed(1)}</span>
				<span style={{ ...big(64 * k, WHITE, { letterSpacing: "-0.02em" }), marginLeft: 18 * k, opacity: ramp(f, land - 2, land + 2) }}>billion</span>
			</div>
		</Page>
	);
};

// ---- (2) HeistTimeline: the case file, JUNE → SEPT → OCT 20 → OCT 29 -------------------------------------------------
type Stop = { date: string; label: string; src?: string; video?: boolean; inPoint?: number; pos?: string; at?: number };
const HEIST_STOPS: Stop[] = [
	{ date: "JUNE", label: "a poisoned download" },
	{ date: "SEPT", label: "a fake job interview" },
	{ date: "OCT 20", label: "Binance's own AI tool" },
	{ date: "OCT 29", label: "$6.3B out" },
];
/** A line draws stop to stop; each date pops on its dot, a small framed clip/photo drops onto the stops that have a
 *  src, and the last stop gets a charcoal tag slammed on it ("THE NIGHT"). stops[].at (reel s) times a stop to a word. */
export const HeistTimeline: React.FC<{ from?: number; stops?: Stop[]; kicker?: string; step?: number; tag?: string }> = ({ from = 0, stops = HEIST_STOPS, kicker = "HOW THEY GOT IN · BINANCE REPORT, 3 NOV", step = 22, tag = "THE NIGHT" }) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const n = stops.length;
	const x0 = width * 0.14, x1 = width * 0.86, ly = height * 0.6;
	const sx = (i: number) => (n > 1 ? x0 + ((x1 - x0) * i) / (n - 1) : width / 2);
	const ats: number[] = [];
	stops.forEach((s, i) => ats.push(Math.max(i ? ats[i - 1] + 2 : 0, s.at != null ? s.at - from : 4 + i * step)));
	const lineX = n > 1 ? interpolate(f, ats, stops.map((_, i) => sx(i)), { ...CL, easing: Easing.inOut(Easing.quad) }) : sx(0);
	const gap = n > 1 ? (x1 - x0) / (n - 1) : width;
	const tw = Math.min(width * 0.18, gap - 40 * k), th = tw * 0.64;
	return (
		<Page name="Heist timeline">
			<Kicker text={kicker} />
			<div style={{ position: "absolute", left: x0, top: ly - 2 * k, height: 4 * k, width: x1 - x0, background: INK_FAINT }} />
			<div style={{ position: "absolute", left: x0, top: ly - 2 * k, height: 4 * k, width: Math.max(0, lineX - x0), background: INK }} />
			{stops.map((s, i) => {
				const at = ats[i];
				const on = f >= at;
				const p = ramp(f, at, at + 7);
				const last = i === n - 1;
				return (
					<React.Fragment key={i}>
						<div style={{ position: "absolute", left: sx(i) - 13 * k, top: ly - 13 * k, width: 26 * k, height: 26 * k, boxSizing: "border-box", borderRadius: "50%", background: on ? INK : WHITE, border: `${4 * k}px solid ${on ? INK : "rgba(58,58,58,0.3)"}`, scale: String(on ? slamS(f, at, 4, 1.8) : 1) }} />
						<div style={{ position: "absolute", left: sx(i) - gap / 2 + 10 * k, width: gap - 20 * k, top: ly + 36 * k, textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 12 * k}px)` }}>
							<div style={big((last ? 70 : 54) * k, INK)}>{s.date}</div>
							<div style={{ marginTop: 12 * k, ...body(26 * k, INK_DIM), textWrap: "balance" }}>{s.label}</div>
						</div>
						{s.src ? (
							<div style={{ position: "absolute", left: sx(i) - tw / 2, top: ly - th - 60 * k, width: tw, height: th, padding: 8 * k, background: WHITE, border: `1px solid ${INK_FAINT}`, boxShadow: "0 16px 34px rgba(0,0,0,0.2)", opacity: p, transform: `translateY(${(1 - p) * -40 * k}px) rotate(${[-3, 2.5, -2, 3][i % 4] * (0.4 + 0.6 * p)}deg)` }}>
								<div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#000" }}><Media src={s.src} video={s.video} inPoint={s.inPoint} pos={s.pos} zoom={interpolate(f, [at, at + 90], [1.04, 1.12], CL)} /></div>
							</div>
						) : last && tag ? (
							<div style={{ position: "absolute", left: sx(i), top: ly - 128 * k, translate: `calc(-50% + ${shake(f, at + 2, 6 * k)}px) 0`, ...caps(30 * k, WHITE, { letterSpacing: `${KICKER.track * 0.8}em` }), background: INK, padding: `${10 * k}px ${18 * k}px`, opacity: f >= at + 2 ? 1 : 0, scale: String(slamS(f, at + 2)) }}>{tag}</div>
						) : null}
					</React.Fragment>
				);
			})}
		</Page>
	);
};

// ---- (3) SignedPrint: a printer strip of transfers, each stamped SIGNED · BINANCE; the printer runs away -------------
/** A white receipt strip feeds out of a slot on a near-black page. The first rows print one by one, then the printer
 *  accelerates (accel) until all `count` authorisations are out, the counter racing; ends on a big stamp slam. */
export const SignedPrint: React.FC<{ from?: number; count?: number; chains?: string[]; stamp?: string; kicker?: string; first?: number; accel?: number; row?: string; final?: string }> = ({
	count = 50, chains = CHAINS, stamp = "SIGNED · BINANCE", kicker = "PRE-SIGNED AUTHORISATIONS · TRM LABS", first = 8, accel = 0.8, row = "AUTH", final = "SIGNED · BINANCE",
}) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const at: number[] = [], dur: number[] = [];
	let t = 4, iv = first;
	for (let i = 0; i < count; i++) { at.push(t); dur.push(Math.max(0.6, Math.min(4, iv))); t += iv; iv = Math.max(0.75, iv * accel); }
	const end = t;
	const fedAt = (fr: number) => at.reduce((s, a, i) => s + interpolate(fr, [a, a + dur[i]], [0, 1], { ...CL, easing: OUT }), 0);
	const fed = fedAt(f), speed = fed - fedAt(f - 1);
	const rowH = 74 * k, slotY = height * 0.18, sw = width * 0.46, sx0 = (width - sw) / 2;
	const blur = Math.min(5, Math.max(0, speed * 2.2 - 0.8));
	const printed = at.filter((a) => f >= a).length;
	const fin = end + 3;
	return (
		<Page dark name="Signed print">
			<Kicker text={kicker} dark />
			<div style={{ position: "absolute", right: 72 * k, top: 48 * k, ...big(40 * k, WHITE, { letterSpacing: "0" }) }}>{String(printed).padStart(2, "0")}<span style={{ color: ON_DARK_DIM }}> / {count}</span></div>
			<div style={{ position: "absolute", left: sx0, top: slotY, width: sw, height: height - slotY, overflow: "hidden" }}>
				<div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: fed * rowH, background: WHITE, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }} />
				<div style={{ position: "absolute", inset: 0, filter: blur > 0.2 ? `blur(${blur}px)` : undefined }}>
					{at.map((a, i) => {
						const y = (fed - i - 1) * rowH;
						if (f < a - 1 || y < -rowH || y > height) return null;
						const sp = ramp(f, a + dur[i] * 0.6, a + dur[i] * 0.6 + 3, 0, 1, SNAP);
						const st = dur[i] >= 3;
						return (
							<div key={i} style={{ position: "absolute", left: 0, top: y, width: "100%", height: rowH, boxSizing: "border-box", padding: `0 ${26 * k}px`, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `2px dashed ${INK_FAINT}` }}>
								<span style={body(30 * k, INK, { whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" })}>{row} {String(i + 1).padStart(2, "0")} <span style={{ color: INK_DIM }}>· {chains[i % chains.length]}</span></span>
								<span style={{ ...caps(17 * k, INK, { letterSpacing: "0.16em" }), border: `${3 * k}px solid ${INK}`, padding: `${4 * k}px ${10 * k}px`, opacity: st ? sp : 1, transform: `rotate(-7deg) scale(${st ? 1.9 - 0.9 * sp : 1})` }}>{stamp}</span>
							</div>
						);
					})}
				</div>
			</div>
			<div style={{ position: "absolute", left: sx0 - 50 * k, top: slotY - 26 * k, width: sw + 100 * k, height: 30 * k, background: "#26262b", borderRadius: 10 * k, boxShadow: "inset 0 -8px 0 #050506, 0 6px 18px rgba(0,0,0,0.6)" }} />
			{f >= fin ? (
				<div style={{ position: "absolute", left: "50%", top: height * 0.58, translate: `calc(-50% + ${shake(f, fin, 10 * k)}px) -50%`, rotate: "-8deg", scale: String(slamS(f, fin)), ...caps(64 * k, INK, { letterSpacing: "0.12em" }), background: WHITE, border: `${7 * k}px solid ${INK}`, padding: `${10 * k}px ${26 * k}px`, boxShadow: "0 18px 50px rgba(0,0,0,0.55)" }}>{final}</div>
			) : null}
		</Page>
	);
};

// ---- (4) SwarmNodes: a BOSS node hands one job to each of 4 agents (MAP / FIND / WRITE / TAKE) -----------------------
/** The boss sits on top; a job tag travels down each line and lights its agent (charcoal fill, the job in white, a note
 *  under it). When the four are lit, results run back up and the boss slams with a ring. */
export const SwarmNodes: React.FC<{ from?: number; agents?: string[]; notes?: string[]; boss?: string; kicker?: string; every?: number }> = ({
	agents = ["MAP", "FIND", "WRITE", "TAKE"], notes = ["map the network", "find a weak spot", "write the exploit", "take the data"], boss = "BOSS", kicker = "ONE ATTACK, SPLIT INTO SMALL JOBS", every = 11,
}) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const n = agents.length;
	const bx = width / 2, by = height * 0.27, ay = height * 0.63;
	const ax = (i: number) => (n > 1 ? width * (0.16 + (0.68 * i) / (n - 1)) : width / 2);
	const sendAt = (i: number) => 8 + i * every, TRAVEL = 9;
	const landAt = (i: number) => sendAt(i) + TRAVEL;
	const back = landAt(n - 1) + 5, bossSlam = back + 7;
	const BS = 190 * k, AS = 150 * k;
	const ring = f >= bossSlam ? f - bossSlam : -1;
	return (
		<Page name="Agent swarm">
			<Kicker text={kicker} />
			<svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
				{agents.map((_, i) => {
					const draw = ramp(f, 2 + i * 1.5, 10 + i * 1.5, 0, 1, Easing.inOut(Easing.quad));
					const x2 = ax(i), len = Math.hypot(x2 - bx, ay - by);
					const lit = f >= landAt(i);
					return <line key={i} x1={bx} y1={by} x2={x2} y2={ay} stroke={lit ? INK : "rgba(58,58,58,0.25)"} strokeWidth={(lit ? 5 : 3) * k} strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />;
				})}
				{f >= back ? agents.map((_, i) => {
					const p = ramp(f, back, back + 7, 0, 1, Easing.in(Easing.quad));
					if (p >= 1) return null;
					return <circle key={`r${i}`} cx={ax(i) + (bx - ax(i)) * p} cy={ay + (by - ay) * p} r={9 * k} fill={INK} />;
				}) : null}
				{ring >= 0 ? <circle cx={bx} cy={by} r={(BS / 2) * interpolate(ring, [0, 12], [1, 1.7], CL)} fill="none" stroke={INK} strokeWidth={4 * k} opacity={interpolate(ring, [0, 12], [0.7, 0], CL)} /> : null}
			</svg>
			{agents.map((a, i) => {
				const p = interpolate(f, [sendAt(i), landAt(i)], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
				if (f < sendAt(i) || f >= landAt(i)) return null;
				return <div key={`j${i}`} style={{ position: "absolute", left: bx + (ax(i) - bx) * p, top: by + (ay - by) * p, translate: "-50% -50%", ...caps(22 * k, WHITE, { letterSpacing: "0.14em" }), background: INK, padding: `${8 * k}px ${14 * k}px`, borderRadius: 6 * k, boxShadow: "0 8px 20px rgba(0,0,0,0.25)" }}>{a}</div>;
			})}
			<div style={{ position: "absolute", left: bx, top: by, width: BS, height: BS, translate: `calc(-50% + ${shake(f, bossSlam, 6 * k)}px) -50%`, borderRadius: "50%", background: INK, display: "flex", alignItems: "center", justifyContent: "center", opacity: ramp(f, 0, 5), scale: String(f >= bossSlam ? slamS(f, bossSlam, 4, 1.25) : ramp(f, 0, 6, 0.8, 1)), boxShadow: "0 14px 30px rgba(0,0,0,0.2)" }}>
				<span style={caps(36 * k, WHITE, { letterSpacing: "0.12em" })}>{boss}</span>
			</div>
			{agents.map((a, i) => {
				const lit = f >= landAt(i);
				const appear = ramp(f, 3 + i * 1.5, 9 + i * 1.5);
				return (
					<React.Fragment key={`a${i}`}>
						<div style={{ position: "absolute", left: ax(i), top: ay, width: AS, height: AS, boxSizing: "border-box", translate: "-50% -50%", borderRadius: "50%", background: lit ? INK : WHITE, border: `${4 * k}px solid ${lit ? INK : "rgba(58,58,58,0.3)"}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: appear, scale: String(lit ? slamS(f, landAt(i), 4, 1.3) : 0.9 + 0.1 * appear), boxShadow: lit ? "0 12px 26px rgba(0,0,0,0.2)" : "none" }}>
							<span style={caps((lit ? 30 : 18) * k, lit ? WHITE : INK_DIM, { letterSpacing: lit ? "0.1em" : "0.2em" })}>{lit ? a : "agent"}</span>
						</div>
						<div style={{ position: "absolute", left: ax(i) - 150 * k, width: 300 * k, top: ay + AS / 2 + 22 * k, textAlign: "center", ...body(24 * k, INK_DIM), opacity: ramp(f, landAt(i) + 1, landAt(i) + 6) }}>{notes[i] ?? ""}</div>
					</React.Fragment>
				);
			})}
		</Page>
	);
};

// ---- (5) PriceTag: "$50 / site" -----------------------------------------------------------------------------------------
/** A price tag drops in on its string and swings to rest; the unit lands, then a charcoal bar slams the scale under it. */
export const PriceTag: React.FC<{ from?: number; price?: string; unit?: string; pre?: string; kicker?: string; note?: string; noteAt?: number; dark?: boolean }> = ({
	price = "$50", unit = "/ site", pre = "about", kicker = "REUTERS · 19 OCT 2026", note = "100+ company websites", noteAt = 26, dark = false,
}) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const ink = dark ? WHITE : INK;
	const p = ramp(f, 0, 11);
	const swing = 13 * Math.exp(-f / 16) * Math.sin(f * 0.34 + 0.6);
	const hx = width / 2, hy = height * 0.26;
	const TW = 600 * k, TH = 330 * k;
	return (
		<Page dark={dark} name="Price tag">
			<Kicker text={kicker} dark={dark} />
			<div style={{ position: "absolute", left: hx, top: hy - 220 * k, width: 3 * k, height: 220 * k, background: ink, translate: `0 ${(1 - p) * -260 * k}px` }} />
			<div style={{ position: "absolute", left: hx - TW / 2, top: hy - 34 * k, width: TW, height: TH, transformOrigin: `50% ${34 * k}px`, transform: `translateY(${(1 - p) * -260 * k}px) rotate(${swing}deg)` }}>
				<svg width={TW} height={TH} viewBox="0 0 600 330" style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.2))" }}>
					<path d="M 90 0 L 510 0 L 600 70 L 600 300 Q 600 330 570 330 L 30 330 Q 0 330 0 300 L 0 70 Z" fill={dark ? CARD : WHITE} stroke={ink} strokeWidth={6} strokeLinejoin="round" />
					<circle cx={300} cy={34} r={14} fill={dark ? DARK : WHITE} stroke={ink} strokeWidth={6} />
				</svg>
				<div style={{ position: "absolute", left: 0, right: 0, top: 84 * k, textAlign: "center", ...caps(22 * k, dark ? ON_DARK_DIM : INK_DIM) }}>{pre}</div>
				<div style={{ position: "absolute", left: 0, right: 0, top: 122 * k, display: "flex", alignItems: "baseline", justifyContent: "center", gap: 16 * k }}>
					<span style={big(160 * k, ink)}>{price}</span>
					<span style={{ ...big(58 * k, ink, { letterSpacing: "-0.02em" }), opacity: ramp(f, 10, 15), transform: `translateX(${(1 - ramp(f, 10, 15)) * 14 * k}px)`, display: "inline-block" }}>{unit}</span>
				</div>
			</div>
			{note && f >= noteAt ? (
				<div style={{ position: "absolute", left: "50%", top: height * 0.79, translate: `calc(-50% + ${shake(f, noteAt, 8 * k)}px) 0`, scale: String(slamS(f, noteAt)), ...body(46 * k, dark ? INK : WHITE, { whiteSpace: "nowrap" }), background: dark ? WHITE : INK, padding: `${12 * k}px ${24 * k}px` }}>{note}</div>
			) : null}
		</Page>
	);
};

// ---- (6) SplitBars: two shares filling to their figures (India, ISC2 2025) ---------------------------------------------
/** Two shares, one under the other: each number counts with its bar and slams when it lands. Source line at the foot. */
export const SplitBars: React.FC<{ from?: number; bars?: { pct: number; label: string }[]; kicker?: string; source?: string; gap?: number }> = ({
	bars = [{ pct: 74, label: "of security teams are short of skills" }, { pct: 44, label: "had a hiring freeze" }], kicker = "INDIA · ISC2 WORKFORCE STUDY 2025", source = "ISC2, India release 24 Sept 2026 · n = 524", gap = 24,
}) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const bx = width * 0.1, bw = width * 0.8;
	return (
		<Page name="Split bars">
			<Kicker text={kicker} />
			{bars.map((b, i) => {
				const at = 6 + i * gap, land = at + 18;
				const p = ramp(f, at, land, 0, 1, Easing.inOut(Easing.cubic));
				const y = height * (0.24 + i * 0.32);
				return (
					<div key={i} style={{ position: "absolute", left: bx, top: y, width: bw }}>
						<div style={{ display: "flex", alignItems: "baseline", gap: 26 * k, opacity: ramp(f, at, at + 5) }}>
							<span style={{ ...big(156 * k, i === 0 ? INK : "rgba(58,58,58,0.82)"), display: "inline-block", minWidth: 300 * k, transformOrigin: "0% 80%", scale: String(f >= land ? slamS(f, land, 4, 1.14) : 1) }}>{Math.round(b.pct * p)}%</span>
							<span style={body(42 * k, INK, { textWrap: "balance" })}>{b.label}</span>
						</div>
						<div style={{ marginTop: 20 * k, height: 26 * k, background: INK_FAINT, borderRadius: 4 * k, overflow: "hidden" }}>
							<div style={{ width: `${b.pct * p}%`, height: "100%", background: i === 0 ? INK : "rgba(58,58,58,0.62)" }} />
						</div>
					</div>
				);
			})}
			{source ? <div style={{ position: "absolute", left: bx, bottom: 64 * k, ...body(22 * k, INK_DIM), opacity: ramp(f, 10, 16) }}>{source}</div> : null}
		</Page>
	);
};

// ---- (7) MultiplyLaptops: one tile splits into a grid (1 → 4 → 16 → 64 → 256) while the count races to 30,000 ---------
/** One laptop tile (a picture via src, or a drawn laptop) multiplies stage by stage; the count lands on value with the
 *  "+" and a slam. */
export const MultiplyLaptops: React.FC<{ from?: number; src?: string; pos?: string; value?: number; plus?: boolean; unit?: string; kicker?: string; every?: number }> = ({
	src, pos = "50% 50%", value = 30000, plus = true, unit = "devices infected in 100+ countries", kicker = "FBI + ALLIES · JOINT ADVISORY, 18 SEPT 2026", every = 12,
}) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const stages = [1, 4, 16, 64, 256];
	const st = Math.max(0, Math.min(stages.length - 1, Math.floor((f - 6) / every) + 1));
	const stAt = 6 + (st - 1) * every;
	const cols = Math.sqrt(stages[st]);
	const gw = width * 0.6, gh = gw * 0.6, gx = (width - gw) / 2, gy = height * 0.12;
	const cw = gw / cols, ch = gh / cols, g = Math.max(2, 8 / cols) * k;
	const land = 6 + (stages.length - 1) * every + 8;
	const v = value * ramp(f, 6, land, 0, 1, Easing.out(Easing.cubic));
	const tiles = Array.from({ length: stages[st] }, (_, i) => {
		const pop = st === 0 ? ramp(f, 0, 6) : ramp(f, stAt + random(`m${st}-${i}`) * 5, stAt + random(`m${st}-${i}`) * 5 + 4);
		const hot = st > 1 && random(`hot${i}`) < 0.3;
		return (
			<div key={`${st}-${i}`} style={{ position: "absolute", left: gx + (i % cols) * cw + g / 2, top: gy + Math.floor(i / cols) * ch + g / 2, width: cw - g, height: ch - g, background: CARD, borderRadius: Math.max(2, 12 / cols) * k, overflow: "hidden", opacity: pop, scale: String(0.82 + 0.18 * pop) }}>
				{src ? <Media src={src} pos={pos} dim={hot ? 0 : 0.25} /> : (
					<>
						<div style={{ position: "absolute", left: "16%", right: "16%", top: "14%", bottom: "32%", border: `${Math.max(1, 5 / cols)}px solid rgba(255,255,255,0.75)`, borderRadius: Math.max(1, 6 / cols), background: hot ? "rgba(255,255,255,0.22)" : "transparent" }} />
						<div style={{ position: "absolute", left: "8%", right: "8%", top: "72%", height: `${Math.max(1, 6 / cols)}%`, minHeight: 1, background: "rgba(255,255,255,0.75)", borderRadius: 2 }} />
					</>
				)}
			</div>
		);
	});
	return (
		<Page dark name="Multiply laptops">
			<Kicker text={kicker} dark />
			{tiles}
			<div style={{ position: "absolute", left: 0, right: 0, top: gy + gh + 50 * k, textAlign: "center" }}>
				<div style={{ display: "inline-block", ...big(170 * k, WHITE, { textShadow: "0 6px 24px rgba(0,0,0,0.5)" }), scale: String(f >= land ? slamS(f, land, 4, 1.16) : 1), translate: `${shake(f, land, 6 * k)}px 0` }}>{fmt(Math.round(v))}{plus && f >= land ? "+" : ""}</div>
				<div style={{ marginTop: 10 * k, ...body(40 * k, WHITE), opacity: ramp(f, land - 8, land) }}>{unit}</div>
			</div>
		</Page>
	);
};

// ---- (8) CrackClose: "North Korea." in muted red lands, glitches, cracks apart ------------------------------------------
const CRACK = [[56, 0], [53, 12], [57, 23], [48, 37], [45, 47], [50, 60], [46, 74], [53, 87], [51, 100]];
/** The name lands (blur → sharp), a tiny THE THIEF kicker types on above it, glitch bands tear it, a crack runs down it
 *  and the two halves split apart. split = the crack frame (reel s via the build, else 40 frames in). */
export const CrackClose: React.FC<{ from?: number; text?: string; split?: number; label?: string; kicker?: string }> = ({ from = 0, text = "North Korea.", split, label = "THE THIEF", kicker = "" }) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	const k = height / 1080;
	const sp = split != null ? split - from : 40;
	const p = ramp(f, 2, 8);
	const line = ramp(f, sp - 7, sp, 0, 1, Easing.in(Easing.quad));
	const c = ramp(f, sp, sp + 10, 0, 1, OUT);
	const size = Math.min(220 * k, (width * 0.84) / Math.max(1, text.length * 0.56));
	const glitch = (f >= sp - 16 && f < sp - 13) || (f >= sp - 3 && f < sp + 1);
	const pad = "0.2em 0.25em";
	const word = (side: "l" | "r", dx: number, dy: number, rot: number) => {
		const pts = CRACK.map(([x, y]) => `${x}% ${y}%`);
		const poly = side === "l" ? `polygon(0 0, ${pts.join(", ")}, 0 100%)` : `polygon(100% 0, ${pts.join(", ")}, 100% 100%)`;
		return <span key={side} style={{ position: "absolute", left: 0, top: 0, padding: pad, clipPath: poly, transform: `translate(${dx * c * k}px, ${dy * c * k}px) rotate(${rot * c}deg)`, ...big(size, RED, { letterSpacing: `${TYPE.tracking}em`, textShadow: RED_GLOW }) }}>{text}</span>;
	};
	return (
		<Page dark name="Crack close">
			{kicker ? <Kicker text={kicker} dark /> : null}
			<div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${shake(f, sp, 12 * k)}px), -50%) scale(${1.22 - 0.22 * p})`, opacity: p, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined }}>
				{label ? <Kicker text={label} at={8} y={-8} align="center" dark size={26} /> : null}
				<span style={{ visibility: "hidden", display: "inline-block", padding: pad, ...big(size, RED, { letterSpacing: `${TYPE.tracking}em` }) }}>{text}</span>
				{word("l", -54, 26, -5)}
				{word("r", 58, -18, 4)}
				{glitch ? [0, 1, 2, 3, 4].map((b) => {
					const top = Math.floor(random(`gt${f}-${b}`) * 84), h = 5 + Math.floor(random(`gh${f}-${b}`) * 12);
					return <span key={`g${b}`} style={{ position: "absolute", left: 0, top: 0, padding: pad, clipPath: `inset(${top}% 0 ${Math.max(0, 100 - top - h)}% 0)`, transform: `translateX(${(random(`gx${f}-${b}`) - 0.5) * 130 * k}px)`, ...big(size, b % 2 ? WHITE : RED, { letterSpacing: `${TYPE.tracking}em` }) }}>{text}</span>;
				}) : null}
				{line > 0 && c < 0.6 ? (
					<svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", opacity: 1 - c / 0.6 }}>
						<polyline points={CRACK.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={WHITE} strokeWidth={4} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - line} strokeLinejoin="miter" />
					</svg>
				) : null}
			</div>
		</Page>
	);
};
