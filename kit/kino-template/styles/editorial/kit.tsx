import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { halftone } from "@remotion/effects/halftone";
import { fitText, measureText } from "@remotion/layout-utils";
import { loadFont as loadInterTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadInstrument } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadPlex } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as loadHanken } from "@remotion/google-fonts/HankenGrotesk";
import { loadFont as loadDMSerif } from "@remotion/google-fonts/DMSerifDisplay";
import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";
import { loadFont as loadNews } from "@remotion/google-fonts/Newsreader";
import { ACCENT, C, CAPTION, CAPTION_FONTS, CAPTION_STYLE, EASE, GRAD, KEYWORD, LIGHT, MONO_TILES, PUNCH_STYLE, R, ROLE, T, THEME, cell, glass, hairline, iriGlow, iriText, solidGlass, strip } from "./style.ts";

// Motion pack "editorial", primitives. LAYOUT grammar, spacing rhythm and kinetic timing from the AGI money reel;
// colours, gradients, radii, shadows, easing and fonts from the active theme (style.ts → theme.humbl.ts by default).
// Every component that lands on a spoken word takes ABSOLUTE composition frames: `from` is the frame its Sequence
// starts on, and word lists are [text, frame] pairs (build_kino.mjs writes them from 03-voice/words.json).
// Sizes are px at 1080 high; widths fit the composition (1440x1080 or 1920x1080) through useVideoConfig.

// ---- Fonts: only the families the theme and the caption pair use are loaded ----------------------------------
const LOADERS: Record<string, () => { fontFamily: string; waitUntilDone: () => Promise<unknown> }> = {
	InterTight: () => loadInterTight("normal", { weights: ["300", "400", "500", "600"], subsets: ["latin"] }),
	InstrumentSerif: () => loadInstrument("italic", { weights: ["400"], subsets: ["latin"] }),
	IBMPlexMono: () => loadPlex("normal", { weights: ["400", "500"], subsets: ["latin"] }),
	HankenGrotesk: () => loadHanken("normal", { weights: ["300", "400", "500", "600", "700"], subsets: ["latin"] }),
	DMSerifDisplay: () => loadDMSerif("normal", { weights: ["400"], subsets: ["latin"] }),
	DMSerifDisplayItalic: () => loadDMSerif("italic", { weights: ["400"], subsets: ["latin"] }),
	Archivo: () => loadArchivo("normal", { weights: ["800"], subsets: ["latin"] }),
	Newsreader: () => loadNews("normal", { weights: ["400"], subsets: ["latin"] }),
	NewsreaderItalic: () => loadNews("italic", { weights: ["500"], subsets: ["latin"] }),
};
const CAP_SANS = CAPTION_FONTS === "agi" ? "InterTight" : "HankenGrotesk";
const CAP_SERIF = CAPTION_FONTS === "agi" ? "InstrumentSerif" : "DMSerifDisplay";
const need = new Set<string>([ROLE.sans, ROLE.serif, ROLE.display, ROLE.label, ROLE.quote, CAP_SANS, CAP_SERIF]);
if (need.has("DMSerifDisplay")) need.add("DMSerifDisplayItalic");
if (need.has("Newsreader")) need.add("NewsreaderItalic");
const FAM: Record<string, string> = {};
const loaded = [...need].map((k) => { const f = LOADERS[k](); FAM[k] = f.fontFamily; return f; });
await Promise.all(loaded.map((f) => f.waitUntilDone()));
FAM.DMSerifDisplay = FAM.DMSerifDisplay ?? FAM.DMSerifDisplayItalic;
FAM.Newsreader = FAM.Newsreader ?? FAM.NewsreaderItalic;
export const F = {
	sans: FAM[ROLE.sans], serif: FAM[ROLE.serif], display: FAM[ROLE.display], label: FAM[ROLE.label], quote: FAM[ROLE.quote],
	capSans: FAM[CAP_SANS], capSerif: FAM[CAP_SERIF],
	mono: FAM[ROLE.label], // old name: the label face (HUMBL retired mono; labels are Hanken 600 caps)
};
/** label style (HUMBL: Hanken 600 CAPS .13em; AGI: IBM Plex Mono) at a size */
export const labelStyle = (size: number): React.CSSProperties => ({ fontFamily: F.label, fontWeight: ROLE.labelWeight, letterSpacing: ROLE.labelTrack, textTransform: ROLE.labelCaps ? "uppercase" : "none", fontSize: size });
// the serif emphasis is set larger than the grotesk around it: AGI ×1.24 (Instrument Serif); the HUMBL pair gets ×1.15,
// the same visual emphasis measured on x-heights (DM Serif Display is larger on the body than Instrument Serif)
const CAP_SERIF_K = CAPTION_FONTS === "agi" ? 1.24 : 1.15;

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = EASE.reveal;
export type W = [string, number][]; // [display text, absolute frame it is spoken]
const HUMBL = THEME === "humbl";
const PILL_ACCENT = ACCENT === "pill";
const IRI = KEYWORD === "iri";

/** Absolute composition frame inside a Sequence that starts at `from`. */
export const useAbs = (from: number) => useCurrentFrame() + from;

/** 0→1 entrance progress for something that lands on absolute frame `at` (theme reveal curve). */
export const enter = (abs: number, at: number, len: number = T.wordIn) =>
	interpolate(abs, [at - T.lead, at - T.lead + len], [0, 1], { ...CL, easing: EASE.reveal });

const wordWidth = (t: string, isSerif: boolean, size: number, sans = F.capSans, serif = F.capSerif, k = CAP_SERIF_K) =>
	measureText({ text: t, fontFamily: isSerif ? serif : sans, fontSize: isSerif ? size * k : size, fontWeight: "400" }).width;

/** Split a word list into 1–2 balanced lines that fit maxW, shrinking only if two lines still don't fit. */
export const fitLines = (texts: string[], serifIdx: number[], size: number, maxW: number, maxLines: number = CAPTION.maxLines, padIdx: number[] = []) => {
	const gap = size * 0.26;
	const w = texts.map((t, i) => wordWidth(t, serifIdx.includes(i), size) + (padIdx.includes(i) ? size * 0.56 : 0));
	const span = (a: number, b: number) => w.slice(a, b).reduce((s, x) => s + x, 0) + gap * Math.max(0, b - a - 1);
	const total = span(0, texts.length);
	if (total <= maxW || texts.length < 2 || maxLines < 2) return { lines: [[0, texts.length]] as [number, number][], size: Math.min(size, (size * maxW) / Math.max(1, total)) };
	let best = 1, worst = Infinity;
	for (let i = 1; i < texts.length; i++) {
		const m = Math.max(span(0, i), span(i, texts.length));
		if (m < worst) { worst = m; best = i; }
	}
	return { lines: [[0, best], [best, texts.length]] as [number, number][], size: Math.min(size, (size * maxW) / worst) };
};

/** The page. HUMBL: pure white, a faint cool raise (#F4F7FB) at the edges. AGI: the off-white paper. */
export const Paper: React.FC<{ children?: React.ReactNode; tone?: string }> = ({ children, tone }) => (
	<AbsoluteFill name="Page" style={{ background: HUMBL
		? `radial-gradient(ellipse at 50% 42%, ${C.bg} 0%, ${C.bg} 55%, ${tone ?? C.bg2} 100%)`
		: `radial-gradient(ellipse at 50% 45%, #FBFBF9 0%, ${tone ?? C.paper} 62%, #E6E5E1 100%)` }}>
		{children}
	</AbsoluteFill>
);

/** The dark slab (HUMBL: #06070B with a radial blue glow; AGI: black). Used for the pivot and the closing card. */
export const Slab: React.FC<{ children?: React.ReactNode; glowX?: number }> = ({ children, glowX = 0.72 }) => {
	const { width, height } = useVideoConfig();
	const g = Math.min(width, height) * 0.95;
	return (
		<AbsoluteFill name="Slab" style={{ background: C.panel, overflow: "hidden" }}>
			{HUMBL ? <div name="Slab glow" style={{ position: "absolute", left: width * glowX - g / 2, top: height / 2 - g / 2, width: g, height: g, borderRadius: "50%", background: GRAD.slabGlow }} /> : null}
			{children}
		</AbsoluteFill>
	);
};

type WordOpt = { serif?: number[]; red?: number[]; strike?: number[] };

/** The ONE accent word of a beat on a page or slab: HUMBL = italic serif with the iridescent gradient; AGI = red. */
const accentText = (dark: boolean): React.CSSProperties => (HUMBL ? { ...iriText(dark), fontFamily: F.serif, fontStyle: "italic" } : { color: C.accent });

/** Narration on a page (or the slab with dark): words spread across the frame, each landing on its syllable on a glass
 *  pill that wipes in a frame ahead (AGI: the grey block), the word rising out of a blur; the row drifts slowly.
 *  mode "stack" sets the words one under another, sliding in from alternate sides. red = the accent word. */
export const Spread: React.FC<{ from: number; words: W; y?: number; size?: number; gap?: number; quote?: boolean; mode?: "row" | "stack"; x?: number; dark?: boolean } & WordOpt> = ({
	from, words: list, y = 0.5, size = 80, gap = 120, serif = [], red = [], strike = [], quote = false, mode = "row", x = 0.5, dark = false,
}) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const local = abs - from;
	const stack = mode === "stack";
	const raw = list.reduce((s, [t], i) => s + wordWidth(t, serif.includes(i) || red.includes(i), size, F.sans, F.serif, 1.45) + size * 0.6, 0) + gap * (list.length - 1);
	const k = stack ? 1 : Math.min(1, (width * 0.9) / Math.max(1, raw));
	const S = size * k, G = gap * k;
	const drift = interpolate(local, [0, 40], [0, 1], CL);
	const base = dark ? C.panelInk : C.ink;
	return (
		<AbsoluteFill name="Spread words" style={{ alignItems: "center", justifyContent: "center" }}>
			<div name="Word row" style={{ position: "absolute", top: `${y * 100}%`, left: stack ? `${x * 100}%` : undefined, transform: `translate(${stack ? -50 : 0}%, -50%) translateX(${stack ? 0 : -drift * 24}px) scale(${1 + drift * 0.03})`, display: "flex", flexDirection: stack ? "column" : "row", gap: stack ? S * 0.16 : G, alignItems: stack ? "flex-start" : "center", whiteSpace: "nowrap" }}>
				{list.map(([t, at], i) => {
					const p = enter(abs, at);
					const box = interpolate(abs, [at - 3, at + 2], [0, 1], { ...CL, easing: EASE.snap });
					const isAccent = red.includes(i);
					const isSerif = serif.includes(i) || isAccent;
					const s = interpolate(abs, [at + 3, at + 7], [0, 1], { ...CL, easing: EASE.snap });
					const side = i % 2 === 0 ? -1 : 1;
					const tone: React.CSSProperties = isAccent ? accentText(dark) : { color: p < 0.85 ? C.inkSoft : base };
					return (
						<div key={i} style={{ position: "relative", padding: HUMBL ? "0.1em 0.42em 0.14em" : "0.04em 0.14em", opacity: Math.max(box * 0.9, p), transform: stack ? `translateX(${(1 - p) * side * 90}px)` : "none", marginLeft: stack ? (i % 2) * S * 1.4 : 0 }}>
							<div name="Glass" style={{ position: "absolute", inset: 0, borderRadius: R.pill, ...glass(dark ? "dark" : "light"), clipPath: `inset(0 ${(1 - box) * 100}% 0 0 round ${HUMBL ? 999 : 0}px)` }} />
							<span style={{ position: "relative", display: "inline-block", fontFamily: isSerif ? F.serif : F.sans, fontStyle: isSerif ? "italic" : "normal", fontWeight: isSerif ? 400 : ROLE.sansWeight, fontSize: isSerif ? S * (HUMBL ? 1.3 : 1.45) : S, letterSpacing: isSerif ? "-0.01em" : HUMBL ? "-0.02em" : "-0.025em", lineHeight: 1.1, opacity: p, transform: `translateY(${(1 - p) * T.rise}px) scale(${0.96 + 0.04 * p})`, filter: `blur(${(1 - p) * 7}px)`, ...tone }}>
								{quote && i === 0 ? "“" : ""}{t}{quote && i === list.length - 1 ? "”" : ""}
							</span>
							{strike.includes(i) && <div style={{ position: "absolute", left: "-4%", top: "54%", height: S * 0.1, width: `${s * 108}%`, background: C.strike, borderRadius: R.pill }} />}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** The caption line (the AGI reel's FilmLine; FreeLine = variant "quote"): words build one by one on the syllable,
 *  rising out of a 6 px blur (theme rise + reveal curve); the line creeps ×1.04 over 40 frames (60 for quotes).
 *  HUMBL (KEYWORD "iri"): body words in Hanken Grotesk, the key words (serif indexes + the beat's accent) in DM Serif
 *  Display italic filled with the iridescent gradient (one gradient across a run of key words) + the blue glow; over
 *  footage the line sits on the dark liquid-glass strip (CAPTION_STYLE "strip"; "lightstrip" = white glass + ink body;
 *  "scrim" = soft dark ellipse only) with the AGI text shadow on the body. theme "paper" = ink body, light gradient.
 *  AGI: white body + white serif words + red accent, soft scrim. A line wider than maxWidth splits into two balanced
 *  lines, then shrinks. align "left" + x sets it flush left (quotes beside a portrait). */
export const FilmLine: React.FC<{ from: number; words: W; y?: number; size?: number; glow?: boolean; theme?: "film" | "paper"; align?: "center" | "left"; x?: number; maxWidth?: number; scrim?: number; variant?: "caption" | "quote" } & WordOpt> = ({
	from, words: list, y = CAPTION.y, size, glow = false, serif = [], red = [], strike = [], theme = "film", align = "center", x = 0.08, maxWidth = CAPTION.maxWidth, scrim = CAPTION.scrim, variant = "caption",
}) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	if (!list.length) return null;
	const film = theme === "film";
	const quote = variant === "quote";
	const keys = IRI ? [...new Set([...serif, ...red])] : serif;
	const pill = PILL_ACCENT && film;
	const avail = align === "left" ? width * (1 - x - 0.05) : width * maxWidth;
	const fit = fitLines(list.map(([t]) => t), keys, size ?? (quote ? CAPTION.quoteSize : CAPTION.size), avail, CAPTION.maxLines, pill ? red : []);
	const S = fit.size;
	const creep = interpolate(abs - from, [0, quote ? 60 : 40], [1, 1.04], CL);
	const useStrip = film && (CAPTION_STYLE === "strip" || CAPTION_STYLE === "lightstrip");
	const lightStrip = film && CAPTION_STYLE === "lightstrip";
	const sc = film && !useStrip && scrim > 0 ? scrim * enter(abs, list[0][1], 6) : 0;
	const stripIn = useStrip ? enter(abs, list[0][1], T.captionIn) : 0;
	const darkGrad = film && !lightStrip;
	const body = film ? (lightStrip ? C.ink : C.caption) : C.ink;
	const ww = list.map(([t], i) => wordWidth(t, keys.includes(i), S));
	return (
		<AbsoluteFill name={film ? (quote ? "Quote caption" : "Film caption") : "Paper caption"} style={{ alignItems: align === "center" ? "center" : "flex-start" }}>
			<div name="Caption lines" style={{ position: "absolute", top: `${y * 100}%`, left: align === "left" ? `${x * 100}%` : undefined, transform: `translateY(-50%) scale(${creep})`, transformOrigin: align === "left" ? "0 50%" : "50% 50%", display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start" }}>
				{useStrip ? <div name="Caption strip" style={{ position: "absolute", inset: `-${S * 0.28}px -${S * 0.55}px`, borderRadius: Math.round(S * 0.36), ...strip(lightStrip ? "light" : "dark"), opacity: stripIn, transform: `scale(${0.985 + 0.015 * stripIn})` }} /> : null}
				{sc > 0 ? <div name="Scrim" style={{ position: "absolute", inset: `-${S * 0.9}px -${S * 1.6}px`, background: `radial-gradient(closest-side, rgba(0,0,0,${sc}) 0%, rgba(0,0,0,${sc * 0.55}) 55%, rgba(0,0,0,0) 100%)`, pointerEvents: "none" }} /> : null}
				{fit.lines.map(([a, b], li) => {
					// one gradient across each run of consecutive key words: its width and each word's offset in it
					const run: Record<number, { w: number; off: number }> = {};
					for (let i = a; i < b;) {
						if (!keys.includes(i)) { i++; continue; }
						let j = i, w = 0;
						const offs: number[] = [];
						while (j < b && keys.includes(j)) { offs.push(w); w += ww[j] + (j + 1 < b && keys.includes(j + 1) ? S * 0.26 : 0); j++; }
						for (let k = i; k < j; k++) run[k] = { w, off: offs[k - i] };
						i = j;
					}
					return (
						<div key={li} name="Caption line" style={{ position: "relative", display: "flex", gap: S * 0.26, alignItems: "baseline", whiteSpace: "nowrap" }}>
							{list.slice(a, b).map(([t, at], j) => {
								const i = a + j;
								const p = enter(abs, at, T.captionIn);
								const isKey = keys.includes(i);
								const isAccent = red.includes(i);
								const s = interpolate(abs, [at + 3, at + 7], [0, 1], { ...CL, easing: EASE.snap });
								// the AGI text shadows, verbatim (FilmLine 0.45 / 0.5, FreeLine 0.5 / 0.55)
								const shadow = !film || lightStrip ? "none" : glow || isKey
									? `0 0 22px rgba(255,255,255,0.45), 0 2px 18px rgba(0,0,0,${quote ? 0.5 : 0.45})`
									: `0 2px 18px rgba(0,0,0,${quote ? 0.55 : 0.5})`;
								let tone: React.CSSProperties;
								let fx = `blur(${(1 - p) * T.blur}px)`;
								if (isKey && IRI) {
									tone = { backgroundImage: darkGrad ? GRAD.iriDark : GRAD.iri, backgroundSize: `${run[i]?.w ?? ww[i]}px 100%`, backgroundPosition: `${-(run[i]?.off ?? 0)}px 0`, backgroundRepeat: "no-repeat", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" };
									fx = `${fx} ${iriGlow(darkGrad)}`;
								} else if (isAccent && pill) tone = { color: C.accentInk, textShadow: "0 1px 2px rgba(10,20,60,0.35)" };
								else if (isAccent) tone = { color: C.accent, textShadow: shadow };
								else tone = { color: film && isKey ? C.captionSerif : body, textShadow: shadow };
								return (
									<span key={i} style={{ position: "relative", display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * T.captionRise}px)`, fontFamily: isKey ? F.capSerif : F.capSans, fontStyle: isKey ? "italic" : "normal", fontWeight: 400, fontSize: isKey ? S * CAP_SERIF_K : S, letterSpacing: isKey ? "-0.005em" : HUMBL ? "-0.02em" : "-0.03em", filter: fx, padding: isAccent && pill ? "0.02em 0.28em 0.08em" : undefined, ...tone }}>
										{isAccent && pill && !IRI ? <span name="Accent glass" style={{ position: "absolute", inset: 0, borderRadius: R.pill, ...solidGlass(true) }} /> : null}
										{t}
										{strike.includes(i) && <span style={{ position: "absolute", left: "-3%", top: "55%", height: S * 0.1, width: `${s * 106}%`, background: C.strike, borderRadius: R.pill }} />}
									</span>
								);
							})}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** A quote's own words (whisper timings of the clip): the AGI reel's FreeLine (92 px, 60-frame creep, its shadows). */
export const FreeLine: React.FC<React.ComponentProps<typeof FilmLine>> = (props) => <FilmLine variant="quote" {...props} />;

/** One big serif word or number ("1999", "5,000"): HUMBL = DM Serif Display (roman for figures, italic + iridescent
 *  for the accent word with iri); AGI = Instrument Serif italic. Fits 86 % of the frame width. */
export const SerifWord: React.FC<{ from: number; at: number; text: string; size?: number; x?: number; y?: number; color?: string; glow?: boolean; box?: boolean; dim?: number; italic?: boolean; iri?: boolean; dark?: boolean }> = ({
	from, at, text, size = 260, x = 0.5, y = 0.5, color = C.ink, glow = false, box = false, dim = 0, italic = !HUMBL, iri = false, dark = false,
}) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const p = enter(abs, at, 6);
	const drift = interpolate(abs, [at, at + 40], [1, 1.035], CL);
	const S = Math.min(size, (size * width * 0.86) / Math.max(1, measureText({ text, fontFamily: F.serif, fontSize: size, fontWeight: "400" }).width));
	const useIri = iri && IRI; // AGI theme has no gradient: the solid colour stands in
	const look: React.CSSProperties = useIri ? { ...iriText(dark), filter: glow ? iriGlow(dark) : undefined } : { color, textShadow: glow ? (HUMBL ? `${GRAD.glowDark}, 0 2px 18px rgba(0,0,0,0.45)` : "0 0 30px rgba(255,255,255,0.55), 0 0 4px rgba(255,255,255,0.6)") : "none" };
	return (
		<>
			{dim ? <AbsoluteFill name="Dim" style={{ background: "#000", opacity: interpolate(abs, [at - 3, at + 2], [0, dim], CL) }} /> : null}
			<div name={`Serif "${text}"`} style={{ position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, transform: `translate(-50%, calc(-50% + ${(1 - p) * T.rise}px)) scale(${(0.94 + 0.06 * p) * drift})`, opacity: p, whiteSpace: "nowrap", filter: `blur(${(1 - p) * 8}px)` }}>
				{box && <div style={{ position: "absolute", inset: "8% -6% 2% -6%", borderRadius: R.pill, ...glass(dark ? "dark" : "light") }} />}
				<span style={{ position: "relative", display: "inline-block", fontFamily: F.serif, fontStyle: italic || useIri ? "italic" : "normal", fontWeight: 400, fontSize: S, lineHeight: 1.1, letterSpacing: "-0.015em", fontVariantNumeric: "tabular-nums", padding: "0 0.06em", ...look }}>{text}</span>
			</div>
		</>
	);
};

/** The punch word. HUMBL PUNCH_STYLE "serif" (default): DM Serif Display italic filled with the iridescent gradient +
 *  the blue glow, no block; "archivo": Archivo 800 (−.03em, lh .96) in Azure on a liquid-glass block. AGI: Inter Tight
 *  500 red on the grey block. Snaps in from 1.35× in 4 frames (snap curve) with two ghost trails, a one-frame flash and
 *  a 2-frame shake. width = share of the frame. onFilm = over footage / on the slab. */
export const Punch: React.FC<{ from: number; at: number; text: string; width?: number; max?: number; y?: number; box?: boolean; onFilm?: boolean; iri?: boolean; style?: "serif" | "archivo" }> = ({
	from, at, text, width = 0.78, max = 520, y = 0.5, box = true, onFilm = false, iri, style = PUNCH_STYLE,
}) => {
	const { width: Wd } = useVideoConfig();
	const abs = useAbs(from);
	const serifP = HUMBL && style === "serif";
	const fam = serifP ? F.serif : F.display;
	const weight = serifP ? "400" : String(ROLE.displayWeight);
	const fs = Math.min(max * (serifP ? 1.15 : 1), fitText({ text, withinWidth: Wd * width * (serifP ? 1.06 : 1), fontFamily: fam, fontWeight: weight, fontStyle: serifP ? "italic" : "normal" } as Parameters<typeof fitText>[0]).fontSize);
	const p = interpolate(abs, [at - 1, at - 1 + T.punchIn], [0, 1], { ...CL, easing: EASE.snap });
	const settle = interpolate(abs, [at + T.punchIn, at + 45], [1, 1.05], CL);
	const shake = abs >= at + 2 && abs < at + 4 ? (abs % 2 === 0 ? 6 : -6) : 0;
	const flash = interpolate(abs, [at + 2, at + 3, at + 5], [0, onFilm ? 0.3 : 0.5, 0], CL);
	const boxW = interpolate(abs, [at - 2, at + 3], [0, 1], { ...CL, easing: EASE.snap });
	const colour = onFilm ? C.punchDark : C.punch;
	const useIri = iri ?? serifP;
	const showBox = box && !serifP;
	const look: React.CSSProperties = useIri ? { ...iriText(onFilm), filter: iriGlow(onFilm) } : { color: colour, textShadow: HUMBL ? (onFilm ? GRAD.glowDark : GRAD.glow) : onFilm ? "0 10px 40px rgba(0,0,0,0.55)" : `${fs * 0.035}px ${fs * 0.045}px ${fs * 0.05}px ${C.shadow}` };
	const word = (scale: number, alpha: number, key: string) => (
		<span key={key} style={{ position: key === "main" ? "relative" : "absolute", left: key === "main" ? undefined : 0, top: key === "main" ? undefined : 0, display: "block", fontFamily: fam, fontStyle: serifP ? "italic" : "normal", fontWeight: Number(weight), fontSize: fs, lineHeight: serifP ? 1.1 : ROLE.displayLine, letterSpacing: serifP ? "-0.01em" : ROLE.displayTrack, opacity: alpha, transform: `scale(${scale})`, whiteSpace: "nowrap", padding: HUMBL ? "0.08em 0.16em 0.1em" : undefined,
			...(key === "main" ? look : useIri ? { ...iriText(onFilm) } : { color: colour }) }}>{text}</span>
	);
	return (
		<AbsoluteFill name={`Punch "${text}"`} style={{ alignItems: "center", justifyContent: "center" }}>
			<div style={{ position: "absolute", top: `${y * 100}%`, transform: `translate(${shake}px, -50%) scale(${(1.35 - 0.35 * p) * settle})`, opacity: interpolate(p, [0, 0.3], [0, 1], CL), filter: `blur(${(1 - p) * 12}px)` }}>
				{showBox && <div name="Glass" style={{ position: "absolute", inset: HUMBL ? "0 -2% 0 -2%" : "4% -3% -2% -3%", borderRadius: HUMBL ? R.card : 0, ...(HUMBL ? glass(onFilm ? "dark" : "light") : { background: "linear-gradient(90deg, rgba(214,214,212,0.95), rgba(236,236,234,0.6) 70%, rgba(244,243,239,0))" }), clipPath: `inset(0 ${(1 - boxW) * 100}% 0 0 round ${HUMBL ? R.card : 0}px)` }} />}
				{p < 1 && word(1 + (1 - p) * 0.5, 0.25 * (1 - p), "ghost1")}
				{p < 1 && word(1 + (1 - p) * 0.9, 0.15 * (1 - p), "ghost2")}
				{word(1, 1, "main")}
			</div>
			<AbsoluteFill name="Flash" style={{ background: "#FFFFFF", opacity: flash }} />
		</AbsoluteFill>
	);
};

/** The pivot: glitches in, the line spreads across the page in glass pills, its last word (punch) snaps in.
 *  HUMBL = on the dark slab with the radial blue glow, the punch word Archivo 800 in the iridescent gradient (the ONE
 *  gradient word of the screen); AGI = on paper, the punch word red on the grey block. */
export const Pivot: React.FC<{ from: number; words: W; punch?: [string, number]; seed?: string }> = ({ from, words, punch, seed = "pivot" }) => {
	const body = (
		<>
			{words.length ? <Spread from={from} words={words} y={punch ? 0.34 : 0.5} size={72} gap={40} dark={HUMBL} /> : null}
			{punch ? <Punch from={from} at={punch[1]} text={punch[0]} width={0.62} y={words.length ? 0.62 : 0.5} onFilm={HUMBL} /> : null}
		</>
	);
	return <Glitch from={from} start={from} end={from + 3} seed={seed}>{HUMBL ? <Slab>{body}</Slab> : <Paper>{body}</Paper>}</Glitch>;
};

type TileProps = { from: number; at: number; x: number; y: number; w: number; h: number; rot?: number; dx?: number; dy?: number; pos?: string; dots?: number; shadow?: boolean; name?: string };

const tileMotion = (abs: number, at: number, dx: number, dy: number) => {
	const p = interpolate(abs, [at - 1, at + 5], [0, 1], { ...CL, easing: EASE.reveal });
	const push = interpolate(abs, [at, at + 60], [1, 1.05], CL);
	return { p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`, push };
};
const tileFrame = (shadow: boolean): React.CSSProperties => HUMBL
	? { borderRadius: R.card, border: `1px solid ${C.line}`, background: C.bg, boxShadow: shadow ? "0 10px 28px rgba(10,12,18,0.10)" : "none" }
	: { background: "#FFFFFF", boxShadow: shadow ? "10px 14px 26px rgba(0,0,0,0.22)" : "none" };

/** A photo tile on the page (HUMBL: r22, hairline, soft shadow; colour). mono + halftoned = the AGI printed tile. */
export const PhotoTile: React.FC<TileProps & { src: string; halftoned?: boolean; mono?: boolean }> = ({ from, at, src, x, y, w, h, rot = 0, dx = 0, dy = 40, pos = "50% 30%", dots = 3, shadow = true, name = "Photo tile", halftoned = false, mono = MONO_TILES }) => {
	const abs = useAbs(from);
	const m = tileMotion(abs, at, dx, dy);
	return (
		<div name={name} style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", opacity: m.p, transform: `${m.transform} rotate(${rot}deg)`, ...tileFrame(shadow) }}>
			<Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(m.push), filter: mono ? "grayscale(1) contrast(1.25)" : "contrast(1.04)" }} effects={[halftone({ dotSize: dots, dotSpacing: dots, rotation: 45, shape: "circle", colorMode: "solid", dotColor: "#111111", disabled: LIGHT || !halftoned })]} />
		</div>
	);
};

/** Same tile with moving footage inside. Kino draws one instance of a media id per frame: use different clips. */
export const VideoTile: React.FC<TileProps & { src: string; trim?: number; halftoned?: boolean; mono?: boolean }> = ({ from, at, src, trim = 0, x, y, w, h, rot = 0, dx = 0, dy = 40, pos = "50% 50%", shadow = true, name = "Video tile", dots = 3, halftoned = false, mono = MONO_TILES }) => {
	const abs = useAbs(from);
	const m = tileMotion(abs, at, dx, dy);
	return (
		<div name={name} style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", opacity: m.p, transform: `${m.transform} rotate(${rot}deg)`, ...tileFrame(shadow) }}>
			<Video src={src} muted trimBefore={trim} objectFit="cover" style={{ width: "100%", height: "100%", objectPosition: pos, scale: String(m.push), filter: mono ? "grayscale(1) contrast(1.3)" : "contrast(1.04)" }} effects={[halftone({ dotSize: dots, dotSpacing: dots, rotation: 45, shape: "circle", colorMode: "solid", dotColor: "#111111", disabled: LIGHT || !halftoned })]} />
		</div>
	);
};

const fmt = (v: number, decimals: number) => v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** A single counting number on its own beat ("$700,000,000,000", "87%"; never a strip of counters). HUMBL: DM Serif
 *  Display italic filled with the iridescent gradient + glow (tone "film" = dark gradient over dimmed footage, "page" =
 *  light gradient on white); AGI: Instrument Serif italic in the caption colour with a white glow. A short unit sits
 *  after the number; a long one ("% of the world's memory") on a line under it in the body face. dim darkens the plate. */
export const Count: React.FC<{ from: number; start: number; end: number; value: number; begin?: number; decimals?: number; prefix?: string; suffix?: string; unit?: string; size?: number; y?: number; color?: string; glow?: boolean; font?: "serif" | "sans"; dim?: number; tone?: "film" | "page" }> = ({
	from, start, end, value, begin = 0, decimals = 0, prefix = "", suffix = "", unit = "", size = 170, y = 0.5, color, glow = true, font = "serif", dim = 0, tone = "film",
}) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const k = interpolate(abs, [start, end], [begin, 1], { ...CL, easing: Easing.out(Easing.quad) });
	const n = value * k;
	const p = enter(abs, start, 5);
	const isSerif = font === "serif";
	const page = tone === "page";
	const iri = IRI && isSerif && !color;
	const fam = isSerif ? F.serif : F.display;
	const text = `${prefix}${fmt(value, decimals)}${suffix}`;
	const longUnit = unit.length > 10;
	const inline = unit && !longUnit ? ` ${unit}` : "";
	const S = Math.min(size, (size * width * 0.86) / Math.max(1, measureText({ text: text + inline, fontFamily: fam, fontSize: size, fontWeight: isSerif ? "400" : String(ROLE.displayWeight) }).width));
	const u = enter(abs, start + 6, 6);
	const solid = color ?? (page ? C.ink : C.captionSerif);
	const look: React.CSSProperties = iri
		? { ...iriText(!page), filter: glow ? iriGlow(!page) : undefined }
		: { color: solid, textShadow: !glow ? "none" : HUMBL ? `${GRAD.glowDark}, 0 2px 18px rgba(0,0,0,0.5)` : "0 0 34px rgba(255,255,255,0.5), 0 0 3px rgba(255,255,255,0.7)" };
	const unitCol = page ? C.mut : C.caption;
	return (
		<AbsoluteFill name="Counter" style={{ alignItems: "center", justifyContent: "center" }}>
			{dim ? <AbsoluteFill name="Dim" style={{ background: "#000", opacity: interpolate(abs, [start - 3, start + 2], [0, dim], CL) }} /> : null}
			<div style={{ position: "absolute", top: `${y * 100}%`, transform: `translateY(calc(-50% + ${(1 - p) * T.rise}px))`, display: "flex", flexDirection: "column", alignItems: "center", opacity: p }}>
				<div style={{ display: "flex", alignItems: "baseline", whiteSpace: "nowrap" }}>
					<span style={{ display: "inline-block", fontFamily: fam, fontStyle: isSerif && (HUMBL || THEME === "agi") ? "italic" : "normal", fontWeight: isSerif ? 400 : ROLE.displayWeight, fontSize: S, lineHeight: 1.1, letterSpacing: isSerif ? "-0.01em" : ROLE.displayTrack, fontVariantNumeric: "tabular-nums", padding: "0 0.06em", ...look }}>{prefix}{fmt(n, decimals)}{suffix}</span>
					{inline ? <span style={{ fontFamily: F.sans, fontWeight: ROLE.sansWeight, fontSize: S * 0.32, marginLeft: S * 0.12, color: unitCol, opacity: u, textShadow: page ? "none" : "0 2px 18px rgba(0,0,0,0.55)" }}>{unit}</span> : null}
				</div>
				{longUnit ? <div style={{ marginTop: S * 0.1, whiteSpace: "nowrap", fontFamily: F.sans, fontWeight: ROLE.sansWeight, fontSize: Math.min(64, (width * 0.8) / Math.max(1, unit.length * 0.5)), letterSpacing: "-0.02em", color: unitCol, opacity: u, transform: `translateY(${(1 - u) * 14}px)`, textShadow: page ? "none" : "0 2px 18px rgba(0,0,0,0.55)" }}>{unit}</div> : null}
			</div>
		</AbsoluteFill>
	);
};

/** Slice glitch: horizontal slice displacement + colour blocks between two absolute frames (pivot, section breaks).
 *  HUMBL blocks are the blue family + ink + hairline (teal is reserved, never used); AGI = red / cyan / black / grey. */
const GLITCH = HUMBL ? [C.accent, "#9B8CFF", C.ink, C.line] : ["#ff2a2a", "#2af0ff", "#1a1a1a", "#d8d8d8"];
export const Glitch: React.FC<{ from: number; start: number; end: number; children: React.ReactNode; seed?: string }> = ({ from, start, end, children, seed = "g" }) => {
	const abs = useAbs(from);
	const on = abs >= start && abs < end;
	if (!on) return <>{children}</>;
	const k = Math.floor(abs);
	const sh = (n: number) => (random(`${seed}${k}${n}`) - 0.5) * 2;
	const bands = [0, 1, 2, 3, 4, 5].map(b => ({ top: Math.floor(random(`${seed}b${k}${b}`) * 92), h: 3 + Math.floor(random(`${seed}h${k}${b}`) * 9), dx: sh(b) * 90 }));
	return (
		<AbsoluteFill name="Glitch">
			{children}
			{bands.map((b, i) => (<AbsoluteFill key={i} style={{ clipPath: `inset(${b.top}% 0 ${Math.max(0, 100 - b.top - b.h)}% 0)`, transform: `translateX(${b.dx}px)` }}>{children}</AbsoluteFill>))}
			{[0, 1, 2, 3, 4, 5, 6, 7].map(i => (<div key={`px${i}`} style={{ position: "absolute", left: `${random(`${seed}x${k}${i}`) * 90}%`, top: `${random(`${seed}y${k}${i}`) * 90}%`, width: 40 + random(`${seed}w${k}${i}`) * 220, height: 10 + random(`${seed}hh${k}${i}`) * 50, background: GLITCH[i % 4], opacity: 0.55, mixBlendMode: HUMBL ? "normal" : "multiply", borderRadius: HUMBL ? 6 : 0 }} />))}
		</AbsoluteFill>
	);
};

/** Halftone dot screen + soft vignette over full-frame footage (the AGI reel's printed look). Opt-in: Finish dots > 0. */
export const DotScreen: React.FC<{ strength?: number }> = ({ strength = 0.5 }) => (
	<AbsoluteFill name="Dot screen" style={{ pointerEvents: "none" }}>
		<AbsoluteFill style={{ backgroundColor: "#808080", backgroundImage: "radial-gradient(circle at 50% 50%, #000 0 1.5px, transparent 2.3px)", backgroundSize: "6px 6px", transform: "rotate(45deg) scale(1.5)", mixBlendMode: "soft-light", opacity: strength }} />
		<AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.38) 100%)" }} />
	</AbsoluteFill>
);

/** Film grain over everything; a small turbulence surface scaled up so it stays cheap. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
	const f = useCurrentFrame();
	const { width, height } = useVideoConfig();
	return (
		<AbsoluteFill name="Grain" style={{ pointerEvents: "none", opacity, mixBlendMode: "multiply" }}>
			<svg width={Math.ceil(width / 4)} height={Math.ceil(height / 4)} style={{ transform: "scale(4)", transformOrigin: "0 0" }}>
				<filter id="grain">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 9} stitchTiles="stitch" />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter="url(#grain)" />
			</svg>
		</AbsoluteFill>
	);
};

/** The pack's finish: grain over everything, always; a soft vignette on footage (film = [from, to) frame ranges);
 *  the dot screen only when dots > 0 (opt-in, off by default since 2026-11-06). */
export const Finish: React.FC<{ film?: [number, number][]; dots?: number; grain?: number; vignette?: number }> = ({ film = [], dots = 0, grain = 0.07, vignette = 0.3 }) => {
	const f = useCurrentFrame();
	const onFilm = film.some(([a, b]) => f >= a && f < b);
	if (LIGHT) return null;
	return (
		<AbsoluteFill name="Finish" style={{ pointerEvents: "none" }}>
			{onFilm && dots > 0 && <DotScreen strength={dots} />}
			{onFilm && !(dots > 0) && vignette > 0 && <AbsoluteFill name="Vignette" style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,${vignette}) 100%)` }} />}
			<Grain opacity={grain} />
		</AbsoluteFill>
	);
};

/** Image montage: a framed picture that swaps every `step` frames (2–4 f), each with a label stamp; hard cuts with a
 *  1-frame flash and a slight zoom per image. HUMBL: r22 card, glass label in Hanken 600 caps. */
export const Montage: React.FC<{ from: number; start: number; step: number; items: { src: string; label: string; pos?: string; zoom?: number }[]; x: number; y: number; w: number; h: number; rot?: number; mono?: boolean }> = ({
	from, start, step, items, x, y, w, h, rot = 0, mono = MONO_TILES,
}) => {
	const abs = useAbs(from);
	const k = Math.min(items.length - 1, Math.max(0, Math.floor((abs - start) / step)));
	const local = abs - start - k * step;
	const it = items[k];
	const p = enter(abs, start, 5);
	return (
		<div name="Montage" style={{ position: "absolute", left: x, top: y, width: w, height: h + 80, opacity: p, transform: `translateY(${(1 - p) * T.rise}px) rotate(${rot}deg)` }}>
			<div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", ...tileFrame(true) }}>
				{items.map((m, i) => (<Img key={i} src={m.src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: m.pos ?? "50% 50%", filter: mono ? "grayscale(1) contrast(1.3)" : "contrast(1.04)", opacity: i === k ? 1 : 0, scale: String((m.zoom ?? 1) * (i === k ? 1.02 + local * 0.012 : 1)) }} />))}
				<div style={{ position: "absolute", inset: 0, background: "#FFFFFF", opacity: local === 0 && abs >= start ? 0.35 : 0 }} />
			</div>
			<div style={{ position: "absolute", left: 0, top: h + 18, ...labelStyle(26), color: C.ink, padding: "8px 16px", borderRadius: R.pill, ...(HUMBL ? glass("light") : { background: "rgba(196,196,194,0.5)" }) }}>{it?.label}</div>
		</div>
	);
};

/** The word lands, holds, then its letters drop and tumble off the page ("matter."). */
export const Crumble: React.FC<{ from: number; at: number; fall: number; text: string; size?: number; color?: string }> = ({ from, at, fall, text, size = 300, color = C.ink }) => {
	const abs = useAbs(from);
	const p = enter(abs, at, 5);
	return (
		<AbsoluteFill name={`Crumble "${text}"`} style={{ alignItems: "center", justifyContent: "center" }}>
			<div style={{ display: "flex", opacity: p, filter: `blur(${(1 - p) * 8}px)`, transform: `scale(${0.94 + 0.06 * p})` }}>
				{text.split("").map((ch, i) => {
					const t = Math.max(0, abs - fall - i * 0.7);
					const dy = 0.5 * 9 * t * t;
					const r = (random(`cr${i}`) - 0.5) * 50 * t;
					return <span key={i} style={{ display: "inline-block", fontFamily: F.serif, fontStyle: "italic", fontSize: size, lineHeight: 1, color, transform: `translateY(${dy}px) rotate(${r}deg)`, whiteSpace: "pre" }}>{ch}</span>;
				})}
			</div>
		</AbsoluteFill>
	);
};

/** An accent serif word that cracks along a diagonal and splits apart ("deal."). */
export const Crack: React.FC<{ from: number; at: number; split: number; text: string; size?: number; y?: number }> = ({ from, at, split, text, size = 280, y = 0.6 }) => {
	const abs = useAbs(from);
	const p = enter(abs, at, 4);
	const k = interpolate(abs, [split, split + 6], [0, 1], { ...CL, easing: EASE.snap });
	const half = (clip: string, dx: number, dy: number, rot: number) => (<span style={{ position: "absolute", left: 0, top: 0, clipPath: clip, transform: `translate(${dx * k}px, ${dy * k}px) rotate(${rot * k}deg)`, fontFamily: F.serif, fontStyle: "italic", fontSize: size, lineHeight: 1, color: C.accent, whiteSpace: "nowrap", textShadow: HUMBL ? GRAD.glow : "0 8px 30px rgba(0,0,0,0.5)" }}>{text}</span>);
	return (
		<AbsoluteFill name={`Crack "${text}"`} style={{ alignItems: "center" }}>
			<div style={{ position: "absolute", top: `${y * 100}%`, transform: "translateY(-50%)", opacity: p }}>
				<span style={{ visibility: "hidden", fontFamily: F.serif, fontStyle: "italic", fontSize: size, lineHeight: 1, whiteSpace: "nowrap" }}>{text}</span>
				{half("polygon(0 0, 58% 0, 44% 46%, 52% 100%, 0 100%)", -40, 26, -6)}
				{half("polygon(58% 0, 100% 0, 100% 100%, 52% 100%, 44% 46%)", 46, -18, 5)}
			</div>
		</AbsoluteFill>
	);
};

/** Who is speaking / where it's from, typed top-left letter by letter (2.5 a frame), the AGI layout (84/78, 34 + 24 px).
 *  HUMBL: Hanken 600 CAPS .13em on a liquid-glass pill with a gradient dot; the detail line in the caption blue.
 *  AGI: the IBM Plex Mono stamp. e.g. name "ELON MUSK", detail "US-SAUDI FORUM · NOV 2025". */
export const NameTag: React.FC<{ from: number; name: string; detail?: string; theme?: "film" | "paper"; at?: number }> = ({ from, name, detail = "", theme = "film", at }) => {
	const abs = useAbs(from);
	const n = Math.floor((abs - (at ?? from)) * 2.5);
	const film = theme === "film";
	if (!HUMBL) return (
		<div name="Name tag" style={{ position: "absolute", left: 84, top: 78, display: "flex", flexDirection: "column", gap: 8 }}>
			<span style={{ alignSelf: "flex-start", fontFamily: F.label, fontWeight: 500, fontSize: 34, letterSpacing: "0.08em", color: film ? "#111" : "#F4F3EF", background: film ? "rgba(244,243,239,0.92)" : C.ink, padding: "4px 14px" }}>{name.slice(0, Math.max(0, n))}</span>
			{detail ? <span style={{ alignSelf: "flex-start", fontFamily: F.label, fontSize: 24, letterSpacing: "0.08em", color: film ? C.caption : "#6E6E6E", opacity: n > name.length ? 1 : 0, textShadow: film ? "0 2px 18px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.6)" : "none" }}>{detail}</span> : null}
		</div>
	);
	const pill = interpolate(abs, [(at ?? from) - 1, (at ?? from) + 4], [0, 1], { ...CL, easing: EASE.snap });
	return (
		<div name="Name tag" style={{ position: "absolute", left: 84, top: 78, display: "flex", flexDirection: "column", gap: 12 }}>
			<span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 14, ...labelStyle(30), color: film ? C.panelInk : C.ink, padding: "10px 22px 10px 16px", borderRadius: R.pill, ...glass(film ? "dark" : "light"), opacity: pill, transform: `translateY(${(1 - pill) * 12}px)` }}>
				<span style={{ width: 14, height: 14, borderRadius: "50%", background: GRAD.dot, boxShadow: "0 0 12px rgba(110,139,255,0.6)", flexShrink: 0 }} />
				<span style={{ minWidth: `${name.length * 0.72}em` }}>{name.slice(0, Math.max(0, n))}</span>
			</span>
			{detail ? <span style={{ alignSelf: "flex-start", ...labelStyle(22), fontWeight: 500, color: film ? C.caption : C.mut, opacity: n > name.length ? 1 : 0, paddingLeft: 18, textShadow: film ? "0 2px 18px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.6)" : "none" }}>{detail}</span> : null}
		</div>
	);
};

/** "abundance": the word lands big, then copies of it pour in until the frame is full. */
export const Multiply: React.FC<{ from: number; at: number; text: string; size?: number; color?: string; copies?: number }> = ({ from, at, text, size = 260, color = C.captionSerif, copies = 46 }) => {
	const { width, height } = useVideoConfig();
	const abs = useAbs(from);
	const p = enter(abs, at, 4);
	return (
		<AbsoluteFill name={`Multiply "${text}"`} style={{ overflow: "hidden" }}>
			{Array.from({ length: copies }, (_, i) => {
				const t0 = at + 6 + Math.floor(i * 0.55);
				const q = interpolate(abs, [t0, t0 + 3], [0, 1], CL);
				const x = random(`mx${i}`) * width, y = random(`my${i}`) * height, s = 0.18 + random(`ms${i}`) * 0.5;
				return <span key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s * (0.7 + 0.3 * q)})`, opacity: q * (0.25 + random(`mo${i}`) * 0.55), fontFamily: F.serif, fontStyle: "italic", fontSize: size, color, whiteSpace: "nowrap" }}>{text}</span>;
			})}
			<div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${(0.9 + 0.1 * p) * interpolate(abs, [at, at + 60], [1, 1.08], CL)})`, opacity: p, filter: `blur(${(1 - p) * 8}px)`, fontFamily: F.serif, fontStyle: "italic", fontSize: size, color, whiteSpace: "nowrap", textShadow: HUMBL ? `${GRAD.glowDark}, 0 4px 30px rgba(0,0,0,0.6)` : "0 0 40px rgba(255,255,255,0.45), 0 4px 30px rgba(0,0,0,0.6)" }}>{text}</div>
		</AbsoluteFill>
	);
};

/** Camera for a graphics page: a slow push so no page sits still, plus an optional 2-frame whip in (horizontal smear).
 *  dur in frames; reads its own Sequence's clock. */
export const Drift: React.FC<{ dur: number; whip?: -1 | 0 | 1; children: React.ReactNode }> = ({ dur, whip = 0, children }) => {
	const f = useCurrentFrame();
	const s = interpolate(f, [0, Math.max(1, dur)], [1, 1.035], CL);
	const w = whip ? interpolate(f, [0, 3], [1, 0], { ...CL, easing: EASE.snap }) : 0;
	return <AbsoluteFill name="Camera" style={{ transform: `translateX(${w * whip * 220}px) scale(${s})`, filter: w > 0.02 ? `blur(${w * 14}px)` : undefined }}>{children}</AbsoluteFill>;
};

/** Closing card: words building slowly on the dark slab (HUMBL: panel ink, the accent word iridescent; AGI: white on
 *  black). red = the accent word, serif = italic serif words. */
export const BlackLine: React.FC<{ from: number; words: W; red?: number[]; serif?: number[]; size?: number }> = ({ from, words: list, red = [], serif = [], size = 110 }) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const fit = fitLines(list.map(([t]) => t), serif, size, width * 0.84);
	return (
		<Slab glowX={0.5}>
			<AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
				<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: fit.size * 0.1, transform: `scale(${interpolate(abs - from, [0, 80], [1, 1.05], CL)})` }}>
					{fit.lines.map(([a, b], li) => (
						<div key={li} style={{ display: "flex", gap: fit.size * 0.28, alignItems: "baseline" }}>
							{list.slice(a, b).map(([t, at], j) => {
								const i = a + j;
								const p = enter(abs, at, 6);
								const isSerif = serif.includes(i) || (red.includes(i) && HUMBL);
								const look: React.CSSProperties = red.includes(i) ? (HUMBL ? iriText(true) : { color: C.accent }) : { color: C.panelInk };
								return <span key={i} style={{ opacity: p, filter: `blur(${(1 - p) * 8}px)`, transform: `translateY(${(1 - p) * T.rise}px)`, fontFamily: isSerif ? F.serif : F.sans, fontStyle: isSerif ? "italic" : "normal", fontWeight: isSerif ? 400 : ROLE.sansWeight, fontSize: isSerif ? fit.size * 1.15 : fit.size, letterSpacing: isSerif ? "-0.01em" : "-0.03em", whiteSpace: "nowrap", ...look }}>{t}</span>;
							})}
						</div>
					))}
				</div>
			</AbsoluteFill>
		</Slab>
	);
};

/** A word struck through (accent line), then (optionally) its replacement under it ("CRUCIAL" → struck; "Not on
 *  people." → "On machines."). HUMBL: Archivo 800 word, accent strike, replacement italic serif iridescent. */
export const StrikeWord: React.FC<{ from: number; at: number; text: string; strikeAt?: number; replace?: string; replaceAt?: number; theme?: "film" | "paper"; size?: number; y?: number; dim?: number }> = ({
	from, at, text, strikeAt, replace, replaceAt, theme = "film", size = 200, y = 0.48, dim = 0.35,
}) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const film = theme === "film";
	const S = Math.min(size, (size * width * 0.8) / Math.max(1, measureText({ text, fontFamily: F.display, fontSize: size, fontWeight: String(ROLE.displayWeight) }).width));
	const p = enter(abs, at, 4);
	const sa = strikeAt ?? at + 8;
	const s = interpolate(abs, [sa, sa + 5], [0, 1], { ...CL, easing: EASE.snap });
	const r = replace ? enter(abs, replaceAt ?? sa + 8, 5) : 0;
	return (
		<AbsoluteFill name={`Strike "${text}"`} style={{ alignItems: "center" }}>
			{film && dim ? <AbsoluteFill name="Dim" style={{ background: "#000", opacity: interpolate(abs, [at - 3, at + 2], [0, dim], CL) }} /> : null}
			<div style={{ position: "absolute", top: `${y * 100}%`, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
				<div style={{ position: "relative", opacity: p, filter: `blur(${(1 - p) * 8}px)`, transform: `translateY(${(1 - p) * T.rise}px) scale(${0.95 + 0.05 * p})` }}>
					<span style={{ fontFamily: F.display, fontWeight: ROLE.displayWeight, fontSize: S, letterSpacing: ROLE.displayTrack, lineHeight: ROLE.displayLine, color: film ? C.caption : C.ink, textShadow: film ? "0 6px 30px rgba(0,0,0,0.55)" : "none", whiteSpace: "nowrap" }}>{text}</span>
					<div name="Strike" style={{ position: "absolute", left: "-4%", top: "50%", height: S * 0.1, width: `${s * 108}%`, background: C.strike, borderRadius: R.pill, transform: "rotate(-4deg)", transformOrigin: "0 50%", boxShadow: HUMBL ? GRAD.glow : "none" }} />
				</div>
				{replace ? <span style={{ marginTop: S * 0.15, opacity: r, transform: `translateY(${(1 - r) * 20}px)`, filter: `blur(${(1 - r) * 6}px)`, fontFamily: F.serif, fontStyle: "italic", fontSize: S * 0.8, whiteSpace: "nowrap", ...(HUMBL ? iriText(film) : { color: C.accent, textShadow: film ? "0 4px 24px rgba(0,0,0,0.5)" : "none" }) }}>{replace}</span> : null}
			</div>
		</AbsoluteFill>
	);
};

/** A stamp that slams in ("PAID", "GUILTY", "INCOME"). HUMBL: an accent-bordered glass pill, Hanken 700 caps; AGI: the
 *  red rubber stamp. x/y are 0–1. */
export const Stamp: React.FC<{ from: number; at: number; text: string; x?: number; y?: number; size?: number; rot?: number }> = ({ from, at, text, x = 0.5, y = 0.5, size = 110, rot = -10 }) => {
	const abs = useAbs(from);
	const s = interpolate(abs, [at - 1, at + 3], [0, 1], { ...CL, easing: HUMBL ? EASE.snap : Easing.out(Easing.back(2)) });
	return (
		<div name={`Stamp "${text}"`} style={{ position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, color: C.accent, fontFamily: HUMBL ? F.sans : F.display, fontWeight: HUMBL ? 700 : 600, fontSize: size, letterSpacing: "0.06em", textTransform: "uppercase", padding: HUMBL ? "0.08em 0.5em" : "0.02em 0.25em", lineHeight: 1.1, whiteSpace: "nowrap", borderRadius: HUMBL ? R.pill : 0, ...(HUMBL ? { ...glass("light"), boxShadow: GRAD.glow } : {}), border: `${Math.round(size * 0.07)}px solid ${C.accent}`, opacity: s, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${2 - s})` }}>{text}</div>
	);
};

export { cell, hairline };
