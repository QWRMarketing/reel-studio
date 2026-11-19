import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { loadFont as loadInstrument } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArimo } from "@remotion/google-fonts/Arimo";
import { COLOR, KICKER, LIGHT, MOTION, PAGE, PAL, SAFE, SCRIM, SIZE_PX, TYPE, UNDERLINE, ink, shadowFor, type SizeClass, type TextColor } from "./style.ts";

// Motion pack "metro": the Metromedia caption system (docu-reel engine/src/Captions.tsx, ported to Kino) and the pieces
// the build places (Count, SerifWord, StrikeWord, Punch, Pivot, NameTag, FreeLine, Finish). Frame-size aware (sizes are
// px at 1080 tall, widths fit 1440x1080 or 1920x1080). Every component that lands on a spoken word takes ABSOLUTE
// composition frames: `from` = the frame its Sequence starts on; word frames are absolute.

// ---- Fonts ---------------------------------------------------------------------------------------------------------
// The caption face is the Helvetica Neue Bold look. Kino takes fonts from Google Fonts, fonts INSTALLED on this machine
// or a URL (no .otf media, no embedded base64). So the stack is: "TeX Gyre Heros" (the free Helvetica stand-in; used
// automatically once installed on the machine: kit/fonts/texgyreheros-bold.otf → right-click → Install for me), then
// Arimo Bold (Google Fonts, Helvetica/Arial metrics) as the fallback that always loads, then the system Helvetica.
const arimoF = loadArimo("normal", { weights: ["700"], subsets: ["latin"] });
const serifF = loadInstrument("italic", { weights: ["400"], subsets: ["latin"] });
const antonF = loadAnton("normal", { weights: ["400"], subsets: ["latin"] });
await Promise.all([arimoF.waitUntilDone(), serifF.waitUntilDone(), antonF.waitUntilDone()]);
export const F = {
	sans: `"TeX Gyre Heros", "Helvetica Neue", ${arimoF.fontFamily}, Helvetica, Arial, sans-serif`,
	serif: serifF.fontFamily,
	condensed: antonF.fontFamily,
};
const MEASURE_SANS = F.sans;

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT3 = (x: number) => 1 - Math.pow(1 - x, 3);
const ARRIVE = Easing.bezier(0.16, 1, 0.3, 1);
export const useAbs = (from: number) => useCurrentFrame() + from;
export type W = [string, number][]; // [text, absolute frame]

// ---- The caption engine ------------------------------------------------------------------------------------------
export type Font = "sans" | "serif" | "condensed";
export type MWord = { text: string; at: number; end?: number; size: SizeClass; color: TextColor; font?: Font; slam?: boolean; logo?: string; build?: "chars"; boost?: number; underline?: boolean; knock?: boolean; label?: string; track?: number; caps?: boolean };
export type Layout =
	| { mode: "center"; y?: number }
	| { mode: "free"; x: number; y: number; align?: "left" | "center" | "right" }
	| { mode: "stack"; x: number; y: number; align: "left" | "right" | "center" }
	| { mode: "flank"; x?: number; y?: number; split?: number; gap?: number }
	| { mode: "row"; y?: number };

const big = (w: MWord) => w.size === "L" || w.size === "XL" || w.size === "XXL";
const px = (w: MWord, k: number) => SIZE_PX[w.size] * k * (w.font === "condensed" ? 1.15 : 1) * (w.boost ?? 1);
const shown = (w: MWord) => (w.font === "condensed" || w.caps ? w.text.toUpperCase() : w.text);
const trackOf = (w: MWord) => w.track ?? (w.font === "serif" ? TYPE.serifTracking : w.font === "condensed" ? 0.01 : TYPE.tracking);
/** rendered width of one word incl. its 0.13 em margins each side */
const wordW = (w: MWord, k: number) => {
	const s = px(w, k);
	if (w.logo) return s * 2.4 + s * TYPE.gap;
	const fam = w.font === "serif" ? F.serif : w.font === "condensed" ? F.condensed : MEASURE_SANS;
	const track = trackOf(w);
	const t = shown(w);
	return measureText({ text: t, fontFamily: fam, fontSize: s, fontWeight: w.font === "sans" || !w.font ? "700" : "400" }).width + track * s * t.length + s * TYPE.gap;
};
const lineH = (line: MWord[], k: number) => Math.max(...line.map((w) => px(w, k))) * 0.9 + 4;

/** Small words tuck above/below big ones: a new line whenever the size class jumps between S/M and L/XL (≤ 2 big a line). */
export const toLines = (words: MWord[]): MWord[][] => {
	const lines: MWord[][] = [];
	for (const w of words) {
		const last = lines[lines.length - 1];
		if (!last || big(last[last.length - 1]) !== big(w) || (big(w) && last.length >= 2)) lines.push([w]);
		else last.push(w);
	}
	return lines;
};

const WordSpan: React.FC<{ w: MWord; abs: number; k: number; paper: boolean }> = ({ w, abs, k, paper }) => {
	const { fps } = useVideoConfig();
	const t = abs - w.at;
	const e = OUT3(interpolate(t, [0, MOTION.enter], [0, 1], CL));
	const size = px(w, k);
	const color = ink(w.color, paper);
	const shadow = shadowFor(w.color, paper, w.font === "serif");
	// palette "pantone2": the enemy name is a knockout, body ink on a tight field-colour block with a slight shadow
	const knock = w.color === "red" && PAL.enemyMode === "knockout";
	let motion: React.CSSProperties;
	if (w.slam) {
		// on in one frame at 1.9×, lands in 4 frames, one decaying shake, then dead still
		const ks = ARRIVE(interpolate(t, [0, MOTION.slamIn], [0, 1], CL));
		const shake = t >= MOTION.slamIn ? 10 * Math.exp((-14 * (t - MOTION.slamIn)) / fps) * (t % 2 ? -1 : 1) : 0;
		motion = { opacity: t >= 0 ? 1 : 0, filter: `blur(${(1 - ks) * 4}px)`, transform: `translate(${shake}px, ${-shake * 0.5}px) scale(${1 + 0.9 * (1 - ks)})` };
	} else {
		motion = { opacity: e, filter: `blur(${(1 - e) * MOTION.blur}px)`, transform: `translateY(${(1 - e) * MOTION.rise}px) scale(${1 + (1 - e) * MOTION.scale})` };
	}
	if (w.logo) return <Img src={w.logo} style={{ display: "inline-block", ...motion, height: size * 0.82, margin: `0 ${size * 0.12}px`, alignSelf: "center" }} />;
	let text = shown(w);
	if (w.build === "chars" && w.end != null) {
		const n = Math.ceil(((abs - w.at) / Math.max(1, w.end - w.at)) * text.length);
		text = text.slice(0, Math.max(1, Math.min(text.length, n)));
	}
	const font = w.font ?? "sans";
	return (
		<span style={{ display: "inline-block", position: w.underline || w.label ? "relative" : undefined, ...motion, fontFamily: font === "serif" ? F.serif : font === "condensed" ? F.condensed : F.sans, fontWeight: font === "sans" ? 700 : 400, fontStyle: font === "serif" ? "italic" : "normal", fontSize: size, letterSpacing: `${trackOf(w)}em`, whiteSpace: "pre", lineHeight: 0.9, margin: `0 ${size * 0.13}px`,
			...(knock ? { color: PAL.fieldInk, background: PAL.field, padding: "0.06em 0.12em 0.1em", textShadow: "none", boxShadow: "0 6px 18px rgba(0,0,0,0.35)" }
				: w.knock ? (() => { // accent "knockout": a tight white bar slides in under the word, the ink flips to black on it
					const m = interpolate(t, [0, 5], [0, 100], CL);
					return { backgroundImage: "linear-gradient(#ffffff, #ffffff)", backgroundRepeat: "no-repeat", backgroundSize: `${m}% 100%`, color: m >= 55 ? "#111111" : color, textShadow: m >= 55 ? "none" : shadow, padding: "0.05em 0.12em 0.08em", boxShadow: m >= 99 ? "0 6px 18px rgba(0,0,0,0.3)" : "none" };
				})()
				: { color, textShadow: shadow }) }}>
			{w.label ? <span style={{ position: "absolute", left: "50%", bottom: "100%", marginBottom: size * 0.08, transform: "translateX(-50%)", fontFamily: F.sans, fontWeight: 700, fontSize: Math.max(16, SIZE_PX.S * k * KICKER.scale), letterSpacing: `${KICKER.track}em`, color: ink("white", paper), textShadow: shadowFor("white", paper), whiteSpace: "nowrap", textTransform: "uppercase" }}>{w.label}</span> : null}
			{text}
			{/* accent "underline": a thin bar in the ink colour wipes in under the word once it has landed; it spans the
			    word's margins so a run of underlined words reads as one stroke */}
			{w.underline ? <span style={{ position: "absolute", left: -size * 0.13, top: "100%", marginTop: size * 0.04, height: Math.max(3, size * 0.045), width: `calc((100% + ${size * 0.26}px) * ${interpolate(t, [MOTION.enter, MOTION.enter + 6], [0, 1], CL)})`, background: color, boxShadow: "0 1px 6px rgba(0,0,0,0.45)" }} /> : null}
		</span>
	);
};

const Block: React.FC<{ lines: MWord[][]; align: "left" | "center" | "right"; abs: number; k: number; maxWidth: number; paper: boolean }> = ({ lines, align, abs, k, maxWidth, paper }) => {
	const widest = Math.max(1, ...lines.map((l) => l.reduce((s, w) => s + wordW(w, k), 0)));
	const fit = Math.min(1, maxWidth / widest);
	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center", gap: 4, transform: fit < 1 ? `scale(${fit})` : undefined, transformOrigin: align === "left" ? "0 50%" : align === "right" ? "100% 50%" : "50% 50%" }}>
			{lines.map((line, i) => (
				<div key={i} style={{ display: "flex", alignItems: "baseline", justifyContent: align }}>
					{line.map((w, j) => <WordSpan key={`${i}-${j}-${w.at}`} w={w} abs={abs} k={k} paper={paper} />)}
				</div>
			))}
		</div>
	);
};

const anchor = (x: number, y: number, align: "left" | "center" | "right"): React.CSSProperties => ({
	position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, transform: `translate(${align === "left" ? "0" : align === "right" ? "-100%" : "-50%"}, -50%)`,
});
const clampY = (y: number, h: number, H: number) => Math.min(Math.max(y * H, SAFE * H + h / 2), H - SAFE * H - h / 2) / H;
const area = (l: Layout) => {
	if (l.mode === "stack") return { cx: l.align === "left" ? l.x + 0.17 : l.align === "right" ? l.x - 0.17 : l.x, cy: l.y, rx: 0.3, ry: 0.42 };
	if (l.mode === "free") return { cx: l.x, cy: l.y, rx: 0.42, ry: 0.16 };
	if (l.mode === "row" || l.mode === "flank") return { cx: 0.5, cy: l.y ?? 0.5, rx: 0.62, ry: 0.22 };
	return { cx: 0.5, cy: l.y ?? 0.5, rx: 0.48, ry: 0.22 };
};

/** One phrase: words land on their frames and accumulate; the block re-centres as it grows and drifts with the shot.
 *  scrim = a soft dark ellipse behind the phrase area on footage (not a box); paper = charcoal ink, no scrim. */
export const MetroPhrase: React.FC<{ from: number; words: MWord[]; layout?: Layout; scrim?: number; paper?: boolean; drift?: number }> = ({ from, words, layout = { mode: "center", y: 0.5 }, scrim = SCRIM, paper = false, drift = MOTION.drift }) => {
	const { width: W, height: H } = useVideoConfig();
	const abs = useAbs(from);
	const k = H / 1080;
	const visible = words.filter((w) => abs >= w.at - 0.001);
	if (!visible.length) return null;
	const room = (x: number, align: "left" | "center" | "right") => (align === "left" ? 1 - x - SAFE : align === "right" ? x - SAFE : 2 * Math.min(x, 1 - x) - 2 * SAFE) * W;
	const height = (ls: MWord[][]) => ls.reduce((h, l) => h + lineH(l, k), 0);
	const d = (abs - (words[0]?.at ?? from)) * drift;
	const sc = !paper && scrim > 0 ? scrim * interpolate(abs - (words[0]?.at ?? from), [0, 4], [0, 1], CL) : 0;
	const { cx, cy, rx, ry } = area(layout);
	let body: React.ReactNode;
	if (layout.mode === "row") {
		const ws = words.map((w) => wordW(w, k));
		const span = (1 - 2 * SAFE) * W;
		const gap = Math.max(0, (span - ws.reduce((a, b) => a + b, 0)) / Math.max(1, words.length));
		let x = SAFE * W + gap / 2;
		body = words.map((w, i) => {
			const c = (x + ws[i] / 2) / W;
			x += ws[i] + gap;
			return visible.includes(w) ? <div key={i} style={anchor(c, layout.y ?? 0.5, "center")}><WordSpan w={w} abs={abs} k={k} paper={paper} /></div> : null;
		});
	} else if (layout.mode === "flank") {
		const split = layout.split ?? Math.ceil(words.length / 2);
		const gap = layout.gap ?? 0.22;
		const fx = layout.x ?? 0.5; // centre of the gap (the subject: a head, an object)
		const tall = Math.max(height(toLines(words.slice(0, split))), height(toLines(words.slice(split))));
		const y = clampY(layout.y ?? 0.5, tall, H);
		const left = visible.filter((w) => words.indexOf(w) < split), right = visible.filter((w) => words.indexOf(w) >= split);
		body = (<>
			<div style={anchor(fx - gap / 2, y, "right")}><Block lines={toLines(left)} align="right" abs={abs} k={k} maxWidth={room(fx - gap / 2, "right")} paper={paper} /></div>
			<div style={anchor(fx + gap / 2, y, "left")}><Block lines={toLines(right)} align="left" abs={abs} k={k} maxWidth={room(fx + gap / 2, "left")} paper={paper} /></div>
		</>);
	} else if (layout.mode === "stack") {
		body = <div style={anchor(layout.x, clampY(layout.y, height(words.map((w) => [w])), H), layout.align)}><Block lines={visible.map((w) => [w])} align={layout.align} abs={abs} k={k} maxWidth={room(layout.x, layout.align)} paper={paper} /></div>;
	} else {
		const x = layout.mode === "free" ? layout.x : 0.5;
		const align = layout.mode === "free" ? layout.align ?? "center" : "center";
		const y = clampY(layout.y ?? 0.5, height(toLines(words)), H);
		body = <div style={anchor(x, y, align)}><Block lines={toLines(visible)} align={align} abs={abs} k={k} maxWidth={room(x, align)} paper={paper} /></div>;
	}
	return (
		<AbsoluteFill name="Metro phrase">
			{sc > 0 ? <AbsoluteFill name="Scrim" style={{ background: `radial-gradient(ellipse ${rx * 100}% ${ry * 100}% at ${cx * 100}% ${cy * 100}%, rgba(0,0,0,${sc}) 0%, rgba(0,0,0,${sc * 0.7}) 45%, rgba(0,0,0,0) 100%)` }} /> : null}
			<AbsoluteFill style={{ transform: `translateX(${d}px)` }}>{body}</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---- Text classes: money, connective words ---------------------------------------------------------------------
const STOPW = new Set(["the", "a", "an", "and", "or", "but", "of", "to", "in", "on", "at", "for", "is", "it", "its", "it's", "that", "this", "was", "with", "as", "by", "be", "are", "they", "them", "their", "he", "she", "his", "her", "you", "your", "i", "we", "so", "if", "then", "from", "who", "what", "has", "have", "had", "not", "just", "even", "one", "about", "into", "than", "were", "been", "do", "did"]);
const NUMWORD = /^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|trillion|half|a)$/;
const clean = (t: string) => t.toLowerCase().replace(/[^a-z0-9$%.'-]/g, "").replace(/\.$/, "");
export const isConnective = (t: string) => STOPW.has(clean(t));
/** indexes of money words: "$6.3B", "6.3 billion dollars", "fifty dollars", "$300 million" */
export const moneyIdx = (texts: string[]): number[] => {
	const out = new Set<number>();
	texts.forEach((t, i) => {
		const c = clean(t);
		if (c.startsWith("$")) { out.add(i); if (/^(million|billion|trillion|thousand|dollars?)$/.test(clean(texts[i + 1] ?? ""))) out.add(i + 1); }
		if (/^(dollars?|cents?|bucks)$/.test(c)) {
			out.add(i);
			for (let j = i - 1; j >= Math.max(0, i - 3); j--) { const p = clean(texts[j]); if (/\d/.test(p) || (NUMWORD.test(p) && p !== "a")) out.add(j); else break; }
		}
	});
	return [...out].sort((a, b) => a - b);
};

// ---- Pieces the build places ------------------------------------------------------------------------------------
const fmt = (v: number, d: number) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/** The number: footage dims, the figure counts up from begin×value in Heros Bold (white; acid green for money), the
 *  unit fades in under it once it lands (+0.2 s). tone "page" = charcoal on paper. */
export const Count: React.FC<{ from: number; start: number; end: number; value: number; begin?: number; decimals?: number; prefix?: string; suffix?: string; unit?: string; size?: number; y?: number; dim?: number; tone?: "film" | "page" | "field"; money?: boolean; color?: string; kicker?: string }> = ({
	from, start, end, value, begin = 0.85, decimals = 0, prefix = "", suffix = "", unit = "", size = 170, y = 0.5, dim = 0, tone = "film", money, color, kicker,
}) => {
	const { width, height, fps } = useVideoConfig();
	const abs = useAbs(from);
	const kk = OUT3(interpolate(abs, [start, end], [0, 1], CL));
	const v = value * (begin + (1 - begin) * kk);
	const isMoney = money ?? (prefix.includes("$") || /dollar|cent|million|billion|trillion/i.test(unit) || /^[BMK]$/.test(suffix));
	const field = tone === "field"; // a number page: the palette's field colour block behind it
	const inkC = color ?? (tone === "page" ? ink("white", true) : field ? PAL.fieldInk /* on the colour block the figure is the field ink (cream on Surf the Web) */ : isMoney ? ink("green") : ink("white"));
	const shadowC = tone === "page" ? PAL.shadowPage : field ? "0 4px 18px rgba(0,0,0,0.35)" : isMoney ? shadowFor("green") : shadowFor("white");
	const s = Math.min(size * (height / 1080), (width * 0.86) / Math.max(1, (`${prefix}${fmt(value, decimals)}${suffix}`.length * 0.56)));
	const op = interpolate(abs, [start, start + 4], [0, 1], CL);
	const unitOp = interpolate(abs, [end + 0.2 * fps, end + 0.2 * fps + 5], [0, 1], CL);
	return (
		<AbsoluteFill name="Number">
			{field ? <AbsoluteFill name="Field" style={{ background: PAL.field }} /> : null}
			{dim && !field ? <AbsoluteFill name="Dim" style={{ background: "#000", opacity: dim * interpolate(abs, [start - 3, start + 3], [0, 1], CL) }} /> : null}
			<div style={{ position: "absolute", left: "50%", top: `${y * 100}%`, transform: "translate(-50%, -50%)", textAlign: "center", opacity: op }}>
				{kicker ? <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: Math.max(16, SIZE_PX.S * (height / 1080) * KICKER.scale), letterSpacing: `${KICKER.track}em`, textTransform: "uppercase", color: tone === "page" ? ink("white", true) : field ? PAL.fieldInk : ink("white"), textShadow: tone === "page" ? PAL.shadowPage : shadowFor("white"), marginBottom: s * 0.08, whiteSpace: "nowrap" }}>{kicker}</div> : null}
				<div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: s, letterSpacing: `${TYPE.trackingBig}em`, lineHeight: 1, whiteSpace: "nowrap", color: inkC, textShadow: shadowC, fontVariantNumeric: "tabular-nums" }}>{prefix}{fmt(v, decimals)}{suffix}</div>
				{UNDERLINE && isMoney && tone !== "page" ? <div style={{ height: Math.max(3, s * 0.035), width: `${interpolate(abs, [end, end + 8], [0, 100], CL)}%`, background: inkC, boxShadow: "0 1px 6px rgba(0,0,0,0.45)", marginTop: s * 0.05 }} /> : null}
				{unit ? <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: s * 0.3, letterSpacing: `${TYPE.tracking}em`, marginTop: s * 0.04, opacity: unitOp, whiteSpace: "nowrap", color: tone === "page" ? ink("white", true) : field ? PAL.fieldInk : ink("white"), textShadow: tone === "page" ? PAL.shadowPage : shadowFor("white") }}>{unit}</div> : null}
			</div>
		</AbsoluteFill>
	);
};

/** A big word or year (type event "year"): XL Heros Bold white, landing like a caption word. (The editorial pack's
 *  props are accepted; the serif / gradient ones are ignored: metro has one face.) */
export const SerifWord: React.FC<{ from: number; at: number; text: string; size?: number; x?: number; y?: number; color?: string; dim?: number; glow?: boolean; italic?: boolean; iri?: boolean; dark?: boolean }> = ({ from, at, text, x = 0.5, y = 0.5, color, dim = 0, dark = true }) => {
	const abs = useAbs(from);
	return (
		<AbsoluteFill>
			{dim ? <AbsoluteFill name="Dim" style={{ background: "#000", opacity: dim * interpolate(abs, [at - 3, at + 3], [0, 1], CL) }} /> : null}
			<MetroPhrase from={from} scrim={0} paper={!dark} layout={{ mode: "free", x, y, align: "center" }} words={[{ text, at, size: "XL", color: color === PAL.onPage ? "charcoal" : "white" }]} />
		</AbsoluteFill>
	);
};

/** A word struck through in red (drawn left → right over 5 frames), then optionally its replacement under it. */
export const StrikeWord: React.FC<{ from: number; at: number; text: string; strikeAt?: number; replace?: string; replaceAt?: number; theme?: "film" | "paper"; y?: number; dim?: number }> = ({ from, at, text, strikeAt, replace, replaceAt, theme = "film", y = 0.48, dim = 0.3 }) => {
	const { width, height } = useVideoConfig();
	const abs = useAbs(from);
	const paper = theme === "paper";
	const s = Math.min(SIZE_PX.XL * (height / 1080), (width * 0.8) / Math.max(1, text.length * 0.56));
	const e = OUT3(interpolate(abs, [at, at + MOTION.enter], [0, 1], CL));
	const sa = strikeAt ?? at + 8;
	const st = interpolate(abs, [sa, sa + 5], [0, 100], CL);
	const ra = replaceAt ?? sa + 8;
	return (
		<AbsoluteFill name={`Strike "${text}"`}>
			{!paper && dim ? <AbsoluteFill style={{ background: "#000", opacity: dim * interpolate(abs, [at - 3, at + 3], [0, 1], CL) }} /> : null}
			<div style={{ position: "absolute", left: "50%", top: `${y * 100}%`, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
				<span style={{ position: "relative", fontFamily: F.sans, fontWeight: 700, fontSize: s, letterSpacing: `${TYPE.tracking}em`, lineHeight: 0.9, color: ink("white", paper), textShadow: shadowFor("white", paper), opacity: e, filter: `blur(${(1 - e) * MOTION.blur}px)`, transform: `translateY(${(1 - e) * MOTION.rise}px)`, whiteSpace: "nowrap" }}>
					{text}
					<span style={{ position: "absolute", left: 0, top: "54%", height: Math.max(3, s * 0.07), width: `${st}%`, background: PAL.strike, boxShadow: "0 1px 4px rgba(0,0,0,0.4)" }} />
				</span>
				{replace ? <div style={{ marginTop: s * 0.1 }}>
					<span style={{ fontFamily: F.sans, fontWeight: 700, fontSize: s * 0.6, letterSpacing: `${TYPE.tracking}em`, color: ink("white", paper), textShadow: shadowFor("white", paper), opacity: OUT3(interpolate(abs, [ra, ra + 3], [0, 1], CL)), whiteSpace: "nowrap" }}>{replace}</span></div> : null}
			</div>
		</AbsoluteFill>
	);
};

/** A punch word slammed in (type event "title"): XL Heros Bold white; style "condensed" = Anton yellow caps with glow,
 *  only for a pop-culture title. */
export const Punch: React.FC<{ from: number; at: number; text: string; width?: number; y?: number; onFilm?: boolean; box?: boolean; style?: "sans" | "condensed"; field?: boolean }> = ({ from, at, text, y = 0.5, onFilm = true, style = "sans", field = false }) => field ? (
	<AbsoluteFill name="Punch page" style={{ background: PAL.field }}>
		<MetroPhrase from={from} scrim={0} layout={{ mode: "free", x: 0.5, y, align: "center" }} words={[{ text, at, size: "XL", color: "white", slam: true }]} />
	</AbsoluteFill>
) : (
	<MetroPhrase from={from} scrim={onFilm ? SCRIM : 0} paper={!onFilm} layout={{ mode: "free", x: 0.5, y, align: "center" }}
		words={[{ text, at, size: "XL", color: style === "condensed" ? "yellow" : "white", font: style === "condensed" ? "condensed" : "sans", slam: true }]} />
);

/** The pivot: a hard cut to near-black, the line stacked right-aligned (small words S), its last word (or punch) slammed XL. */
export const Pivot: React.FC<{ from: number; words: W; punch?: [string, number]; seed?: string }> = ({ from, words, punch }) => {
	const ws: MWord[] = words.map(([t, at]) => ({ text: t, at, size: "S" as SizeClass, color: "white" as TextColor }));
	if (punch) ws.push({ text: punch[0], at: punch[1], size: "XL", color: "white", slam: true });
	return (
		<AbsoluteFill name="Pivot" style={{ background: PAGE.dark }}>
			<MetroPhrase from={from} scrim={0} layout={ws.length > 4 ? { mode: "center", y: 0.5 } : { mode: "stack", x: 0.9, y: 0.5, align: "right" }} words={ws} />
		</AbsoluteFill>
	);
};

/** Who is speaking: bottom-left, a white dot, the name in Heros Bold, the context under it, smaller and dimmer
 *  ("• Ilya Sutskever / OpenAI co-founder · Dwarkesh Podcast"). theme "paper" = charcoal. */
export const NameTag: React.FC<{ from: number; name: string; detail?: string; theme?: "film" | "paper"; at?: number }> = ({ from, name, detail = "", theme = "film", at }) => {
	const { height } = useVideoConfig();
	const abs = useAbs(from);
	const a = at ?? from + 2;
	const e = OUT3(interpolate(abs, [a, a + 6], [0, 1], CL));
	const e2 = OUT3(interpolate(abs, [a + 4, a + 10], [0, 1], CL));
	const paper = theme === "paper";
	const inkT = ink("white", paper);
	const k = height / 1080;
	const title = name.replace(/\b([A-Z])([A-Z]+)\b/g, (_, f, r) => f + r.toLowerCase()); // "ELON MUSK" → "Elon Musk"
	return (
		<div name="Name tag" style={{ position: "absolute", left: 72 * k, bottom: 92 * k, display: "flex", flexDirection: "column", gap: 6 * k }}>
			<div style={{ display: "flex", alignItems: "center", gap: 12 * k, opacity: e, filter: `blur(${(1 - e) * 6}px)`, transform: `translateY(${(1 - e) * MOTION.rise}px)` }}>
				<span style={{ width: 12 * k, height: 12 * k, borderRadius: "50%", background: inkT, boxShadow: paper ? "none" : "0 0 8px rgba(0,0,0,0.5)" }} />
				<span style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 38 * k, letterSpacing: `${TYPE.tracking}em`, color: inkT, textShadow: shadowFor("white", paper), whiteSpace: "nowrap" }}>{title}</span>
			</div>
			{detail ? <span style={{ marginLeft: 24 * k, fontFamily: F.sans, fontWeight: 700, fontSize: 24 * k, letterSpacing: "-0.01em", color: paper ? PAGE.inkDim : inkT, textShadow: paper ? "none" : shadowFor("white"), opacity: e2 * 0.8, whiteSpace: "nowrap" }}>{detail.replace(/\b([A-Z])([A-Z]+)\b/g, (_, f, r) => f + r.toLowerCase())}</span> : null}
		</div>
	);
};

/** A quote's own words (the clip's timings) in M, low in frame; serif indexes in italic serif, red = red with glow. */
export const FreeLine: React.FC<{ from: number; words: W; y?: number; size?: number; serif?: number[]; red?: number[]; theme?: "film" | "paper" }> = ({ from, words, y = 0.78, serif = [], red = [], theme = "film" }) => (
	<MetroPhrase from={from} paper={theme === "paper"} layout={{ mode: "free", x: 0.5, y, align: "center" }}
		words={words.map(([t, at], i) => ({ text: t, at, size: "M" as SizeClass, color: (red.includes(i) ? "red" : "white") as TextColor, font: (serif.includes(i) ? "serif" : "sans") as Font }))} />
);

/** Paper page for graphics (charcoal ink on it). */
export const Paper: React.FC<{ children?: React.ReactNode; tone?: "paper" | "canvas" | "dark" }> = ({ children, tone = "paper" }) => (
	<AbsoluteFill name="Page" style={{ background: tone === "dark" ? PAGE.dark : tone === "canvas" ? PAGE.canvas : PAGE.paper }}>{children}</AbsoluteFill>
);

/** Fine grain over everything; a vignette on footage (film = [from, to) ranges). dots is accepted and ignored. */
export const Finish: React.FC<{ film?: [number, number][]; grain?: number; vignette?: number; dots?: number }> = ({ film = [], grain = 0.08, vignette = 0.36 }) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	if (LIGHT) return null;
	const onFilm = film.some(([a, b]) => f >= a && f < b);
	return (
		<AbsoluteFill name="Finish" style={{ pointerEvents: "none" }}>
			{onFilm && vignette > 0 ? <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,0,0,${vignette}) 100%)` }} /> : null}
			<AbsoluteFill style={{ opacity: grain, mixBlendMode: "overlay" }}>
				<svg width={Math.ceil(width / 3)} height={Math.ceil(height / 3)} style={{ transform: "scale(3)", transformOrigin: "0 0" }}>
					<filter id="metro-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 11} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
					<rect width="100%" height="100%" filter="url(#metro-grain)" />
				</svg>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
