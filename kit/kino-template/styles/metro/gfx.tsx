import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, useVideoConfig } from "remotion";
import { MARK, PAGE, PAL, TYPE, ink, shadowFor } from "./style.ts";
import { CL, F, MetroPhrase, Paper, useAbs, type MWord, type W } from "./kit.tsx";

// Motion pack "metro", graphics: the Metromedia cards and composites the edo reels need. Same contract as the other
// packs: a shot {kind: "gfx", gfx: {use: "<Name>", props: {...}}}; times in reel seconds become absolute frames.
// One face (Heros Bold) on graphics too; charcoal on paper, white on footage; white cards r22 with a soft shadow.
// The motion pages (BinanceDrain, HeistTimeline, SignedPrint, SwarmNodes, PriceTag, SplitBars, MultiplyLaptops,
// CrackClose, TileShot) live in motion.tsx and are re-exported here, so the build's one gfx import finds them.
export * from "./motion.tsx";

const ARRIVE = Easing.bezier(0.16, 1, 0.3, 1);
const pop = (abs: number, at: number, len = 8) => ARRIVE(interpolate(abs, [at, at + len], [0, 1], CL));

/** Company names or logos on their words (type event "logo", or a page). Over footage: the logo image (or the name in
 *  XL white) lands like a caption word; several items spread in a row. paper = charcoal on the paper page. */
export const LogoRow: React.FC<{ from: number; items: { name: string; at: number; src?: string }[]; words?: W; y?: number; size?: number; paper?: boolean }> = ({ from, items, words, y = 0.5, paper = false }) => {
	const { height } = useVideoConfig();
	const abs = useAbs(from);
	const body = (
		<>
			{words?.length ? <MetroPhrase from={from} scrim={0} paper={paper} layout={{ mode: "free", x: 0.5, y: 0.22 }} words={words.map(([t, at]) => ({ text: t, at, size: "S", color: "white" }))} /> : null}
			{items.some((i) => i.src)
				? <div style={{ position: "absolute", left: 0, right: 0, top: `${y * 100}%`, transform: "translateY(-50%)", display: "flex", justifyContent: "center", gap: height * 0.08 }}>
					{items.map((it, i) => {
						const p = pop(abs, it.at, 6);
						return it.src
							? <Img key={i} src={it.src} style={{ height: height * 0.22, width: "auto", opacity: p, transform: `translateY(${(1 - p) * 10}px) scale(${1.05 - 0.05 * p})`, filter: `blur(${(1 - p) * 8}px) drop-shadow(0 6px 18px rgba(0,0,0,0.45))` }} />
							: <span key={i} style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 124 * (height / 1080), letterSpacing: `${TYPE.tracking}em`, color: ink("white", paper), textShadow: shadowFor("white", paper), opacity: p }}>{it.name}</span>;
					})}
				</div>
				: <MetroPhrase from={from} paper={paper} layout={{ mode: items.length > 1 ? "row" : "free", x: 0.5, y, align: "center" } as never} words={items.map((it) => ({ text: it.name, at: it.at, size: items.length > 2 ? "L" : "XL", color: "white" }) as MWord)} />}
		</>
	);
	return paper ? <Paper>{body}</Paper> : <AbsoluteFill>{body}</AbsoluteFill>;
};

/** A headline card (the news receipt as a card): white card r22 with a soft shadow, the outlet + date small and dim, the
 *  headline in Heros Bold charcoal, a yellow highlighter sweeping the key phrase. bg: "film" (over the dimmed footage
 *  underneath), "paper", "dark". */
export const HeadlineCard: React.FC<{ from: number; outlet: string; date?: string; headline: string; mark?: string; markAt?: number; at?: number; bg?: "film" | "paper" | "dark"; logo?: string }> = ({ from, outlet, date = "", headline, mark = "", markAt, at, bg = "film", logo }) => {
	const { width, height } = useVideoConfig();
	const abs = useAbs(from);
	const a = at ?? from + 1;
	const p = pop(abs, a, 9);
	const cw = Math.min(1180, width * 0.82);
	const words = headline.split(/\s+/);
	const mw = mark.toLowerCase().split(/\s+/).filter(Boolean);
	let ms = -1;
	for (let i = 0; i + mw.length <= words.length && mw.length; i++) if (mw.every((t, j) => words[i + j].toLowerCase().replace(/[^\w$%.]/g, "").startsWith(t.replace(/[^\w$%.]/g, "")))) { ms = i; break; }
	const mAt = markAt ?? a + 14;
	const fs = Math.min(64 * (height / 1080), cw / 14);
	const card = (
		<div name="Headline card" style={{ position: "absolute", left: "50%", top: "50%", width: cw, transform: `translate(-50%, calc(-50% + ${(1 - p) * 30}px)) scale(${0.95 + 0.05 * p})`, opacity: p, background: PAGE.card.bg, borderRadius: PAGE.card.radius, boxShadow: PAGE.card.shadow, padding: `${fs * 0.7}px ${fs * 0.85}px ${fs * 0.85}px` }}>
			<div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: fs * 0.45 }}>
				{logo ? <Img src={logo} style={{ height: fs * 0.62, width: "auto" }} /> : <span style={{ width: fs * 0.5, height: fs * 0.5, borderRadius: 6, background: PAL.cardInk }} />}
				<span style={{ fontFamily: F.sans, fontWeight: 700, fontSize: fs * 0.42, letterSpacing: `${TYPE.tracking}em`, color: PAGE.card.ink }}>{outlet}</span>
				{date ? <span style={{ fontFamily: F.sans, fontWeight: 700, fontSize: fs * 0.36, color: PAGE.card.inkDim, marginLeft: "auto" }}>{date}</span> : null}
			</div>
			<div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: fs, letterSpacing: "-0.035em", lineHeight: 1.04, color: PAGE.card.ink, textWrap: "balance" }}>
				{words.map((w, i) => {
					const inMark = ms >= 0 && i >= ms && i < ms + mw.length;
					const m = inMark ? interpolate(abs, [mAt + (i - ms) * 3, mAt + (i - ms + 1) * 3], [0, 100], CL) : 0;
					const dark = PAL.markInk !== "#111111"; // a dark field marker: full height, the word knocks out in the field ink
					return <span key={i}><span style={inMark ? { backgroundImage: `linear-gradient(${MARK.yellow}, ${MARK.yellow})`, backgroundRepeat: "no-repeat", backgroundSize: `${m}% ${dark ? 100 : 72}%`, backgroundPosition: dark ? "0 50%" : "0 70%", padding: "0 0.04em", color: dark && m > 50 ? PAL.markInk : undefined } : undefined}>{w}</span>{i < words.length - 1 ? " " : ""}</span>;
				})}
			</div>
		</div>
	);
	if (bg === "paper") return <Paper tone="canvas">{card}</Paper>;
	if (bg === "dark") return <Paper tone="dark">{card}</Paper>;
	return <AbsoluteFill><AbsoluteFill style={{ background: "#000", opacity: 0.45 * p }} />{card}</AbsoluteFill>;
};

/** Polaroid photo cards dropping in one by one (rotated ±4°), each with a Heros Bold label under the photo. */
export const Polaroids: React.FC<{ from: number; items: { src: string; label?: string; at: number; pos?: string }[]; bg?: "film" | "paper" | "dark" }> = ({ from, items, bg = "film" }) => {
	const { width, height } = useVideoConfig();
	const abs = useAbs(from);
	const n = items.length;
	const w = Math.min(width * 0.3, (width * 0.86) / Math.max(1, n) - 30), h = w * 1.05;
	const cards = items.map((it, i) => {
		const p = pop(abs, it.at, 8);
		const rot = [-4, 3, -2, 4][i % 4];
		const x = width / 2 + (i - (n - 1) / 2) * (w * 0.92);
		return (
			<div key={i} name={`Polaroid ${it.label ?? i}`} style={{ position: "absolute", left: x - w / 2, top: height / 2 - (h + 90) / 2, width: w, background: "#fbfbf8", padding: `${w * 0.05}px ${w * 0.05}px ${w * 0.05}px`, boxShadow: "0 18px 40px rgba(0,0,0,0.35)", transform: `translateY(${(1 - p) * -60}px) rotate(${rot * (0.6 + 0.4 * p)}deg) scale(${1.08 - 0.08 * p})`, opacity: p }}>
				<Img src={it.src} style={{ width: "100%", height: h, objectFit: "cover", objectPosition: it.pos ?? "50% 30%", display: "block" }} />
				<div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: Math.max(22, w * 0.075), letterSpacing: `${TYPE.tracking}em`, color: ink("white", true), padding: `${w * 0.05}px 0 ${w * 0.02}px`, textAlign: "center", whiteSpace: "nowrap" }}>{it.label}</div>
			</div>
		);
	});
	if (bg === "paper") return <Paper tone="canvas">{cards}</Paper>;
	if (bg === "dark") return <Paper tone="dark">{cards}</Paper>;
	return <AbsoluteFill>{cards}</AbsoluteFill>;
};
