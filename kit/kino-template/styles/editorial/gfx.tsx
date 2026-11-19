import React from "react";
import { AbsoluteFill, Img, interpolate, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import * as Lucide from "lucide-react";
import { C, EASE, GRAD, KEYWORD, MONO_TILES, R, THEME, cell, glass, hairline, iriGlow, iriText } from "./style.ts";
import { CL, Count, F, FilmLine, Montage, NameTag, Paper, PhotoTile, Punch, SerifWord, Spread, VideoTile, enter, labelStyle, useAbs, type W } from "./kit.tsx";

// Motion pack "editorial", graphics pages (the AGI money reel's one-off beats, generalised to props) in the active
// theme. HUMBL: pure white page, hairline grids r22 with 1px gaps, liquid glass, Hanken 600 caps labels, the accent
// blue for marks, ONE iridescent DM Serif italic word a screen. AGI: paper, grey blocks, red.
// Every page is a full-frame shot: `from` = its first composition frame, all `at`/`start`/`end` are ABSOLUTE frames.
// build_kino.mjs renders a shot {kind: "gfx", gfx: {use: "<Name>", props: {...}}} as <Name from={…} {...props} />,
// converting reel seconds to frames for the time keys and asset paths to kino: ids (see MENU.md).
// paper (default true) puts the page on the white page; false lays it over the footage underneath.

const HUMBL = THEME === "humbl";
const IRI = KEYWORD === "iri";
const Page: React.FC<{ paper?: boolean; children: React.ReactNode }> = ({ paper = true, children }) =>
	paper ? <Paper>{children}</Paper> : <AbsoluteFill>{children}</AbsoluteFill>;

const isVideo = (src: string, video?: boolean) => video ?? /\.(mp4|mov|webm|m4v)$/i.test(src);
/** the one iridescent italic serif word of a page (HUMBL), else ink / white serif */
const keyWord = (dark: boolean): React.CSSProperties => (IRI ? { ...iriText(dark), filter: iriGlow(dark) } : { color: dark ? C.caption : C.ink });
const cardFrame = (dark = false): React.CSSProperties => (HUMBL ? hairline(dark) : { background: "#FFFFFF", boxShadow: "14px 18px 34px rgba(0,0,0,0.14)" });

/** Company names or logos popping on their words ("Samsung, SK hynix and Micron"). HUMBL: one hairline grid card r22,
 *  a cell per company (logo image, or the name in DM Serif Display), a Hanken caps label under each; over footage
 *  (paper false) dark liquid-glass cells. items: {name, at, src?}; words = optional narration line above. */
export const LogoRow: React.FC<{ from: number; items: { name: string; at: number; src?: string }[]; words?: W; y?: number; size?: number; paper?: boolean }> = ({ from, items, words, y = 0.56, size = 84, paper = true }) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const dark = !paper;
	const cw = Math.min(380, (width * 0.86) / Math.max(1, items.length));
	const S = Math.min(size, cw * 0.24);
	const card = enter(abs, Math.min(...items.map((i) => i.at)) - 1, 6);
	return (
		<Page paper={paper}>
			{words?.length ? <Spread from={from} words={words} y={0.2} size={58} gap={50} /> : null}
			<div name="Logo grid" style={{ position: "absolute", top: `${y * 100}%`, left: "50%", transform: `translate(-50%, calc(-50% + ${(1 - card) * 30}px))`, opacity: card, display: "flex", gap: HUMBL ? 1 : S * 0.55, ...(HUMBL && !dark ? hairline(false) : {}) }}>
				{items.map((it, i) => {
					const p = enter(abs, it.at, 5);
					return (
						<div key={i} name={`Logo ${it.name}`} style={{ position: "relative", width: cw, height: cw * 0.78, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", ...(HUMBL ? (dark ? { ...glass("dark"), borderRadius: R.card, margin: "0 8px" } : cell(false)) : { background: `linear-gradient(180deg, ${C.line}, rgba(222,222,220,0.3))` }) }}>
							<div style={{ opacity: p, transform: `translateY(${(1 - p) * 26}px) scale(${0.94 + 0.06 * p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: S * 0.3 }}>
								{it.src
									? <Img src={it.src} style={{ height: cw * 0.32, width: "auto", maxWidth: cw * 0.7, objectFit: "contain" }} />
									: <span style={{ fontFamily: HUMBL ? F.serif : F.sans, fontWeight: HUMBL ? 400 : 500, fontSize: S, letterSpacing: HUMBL ? "-0.01em" : "-0.03em", color: dark ? C.panelInk : C.ink, whiteSpace: "nowrap" }}>{it.name}</span>}
								<span style={{ ...labelStyle(20), color: dark ? C.caption : C.dim, whiteSpace: "nowrap" }}>{it.name}</span>
							</div>
						</div>
					);
				})}
			</div>
		</Page>
	);
};

/** Line chart card that draws itself; the last stretch turns to the accent with a labelled marker ("53.8% · record
 *  low"). HUMBL: hairline card r22, title DM Serif Display, Hanken caps axis labels, ink line, Azure tail with glow.
 *  points [[x, y]] in data units; highlightFrom = index where the accent tail starts; start/end = draw frames. */
export const LineChart: React.FC<{ from: number; title: string; source?: string; points: [number, number][]; yTicks?: number[]; xTicks?: number[]; unit?: string; highlightFrom?: number; label?: string; start?: number; end?: number; words?: W; paper?: boolean }> = ({
	from, title, source = "", points, yTicks, xTicks, unit = "", highlightFrom, label, start, end, words, paper = true,
}) => {
	const { width, height } = useVideoConfig();
	const abs = useAbs(from);
	const Wc = Math.min(1300, width * 0.86), Hc = Math.min(520, height * 0.48), x0 = 100, y0 = 30;
	const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
	const xmin = Math.min(...xs), xmax = Math.max(...xs);
	const yt = yTicks ?? [Math.floor(Math.min(...ys)), Math.ceil(Math.max(...ys))];
	const ymin = Math.min(...yt, ...ys), ymax = Math.max(...yt, ...ys);
	const X = (v: number) => x0 + ((v - xmin) / Math.max(1e-9, xmax - xmin)) * (Wc - x0 - 50);
	const Y = (v: number) => y0 + ((ymax - v) / Math.max(1e-9, ymax - ymin)) * (Hc - y0 - 50);
	const s0 = start ?? from + 2, s1 = end ?? from + 24;
	const k = interpolate(abs, [s0, s1], [0, 1], { ...CL, easing: EASE.reveal });
	const n = points.length;
	const shown = points.slice(0, Math.max(2, Math.ceil(k * n)));
	const last = shown[shown.length - 1];
	const pts = shown.map(([a, b]) => `${X(a)},${Y(b)}`).join(" ");
	const hf = highlightFrom ?? Math.max(0, n - 3);
	const tail = points.slice(hf).map(([a, b]) => `${X(a)},${Y(b)}`).join(" ");
	const done = interpolate(abs, [s1, s1 + 5], [0, 1], { ...CL, easing: EASE.snap });
	const card = enter(abs, from, 6);
	const xt = xTicks ?? [xmin, xmax];
	const axis = { fontFamily: F.label, fontWeight: 600, fontSize: 20, letterSpacing: "0.1em", fill: C.dim } as const;
	return (
		<Page paper={paper}>
			{words?.length ? <Spread from={from} words={words} y={0.11} size={54} gap={60} /> : null}
			<div name="Chart card" style={{ position: "absolute", left: (width - Wc) / 2, top: height * 0.23, width: Wc, height: Hc + 130, opacity: card, transform: `translateY(${(1 - card) * 30}px)`, ...cardFrame(false), background: C.bg }}>
				<div style={{ position: "absolute", left: 40, top: 26, fontFamily: HUMBL ? F.serif : F.sans, fontWeight: HUMBL ? 400 : 500, fontSize: 40, color: C.ink, letterSpacing: "-0.02em" }}>{title}</div>
				{source ? <div style={{ position: "absolute", right: 40, top: 40, ...labelStyle(18), color: C.dim }}>{source}</div> : null}
				<svg width={Wc} height={Hc} style={{ position: "absolute", left: 0, top: 110, overflow: "visible" }}>
					{yt.map(v => (<g key={v}>
						<line x1={x0} x2={Wc - 40} y1={Y(v)} y2={Y(v)} stroke={C.line} strokeWidth={2} />
						<text x={x0 - 16} y={Y(v) + 7} textAnchor="end" {...axis}>{v}{unit}</text>
					</g>))}
					{xt.map(v => <text key={v} x={X(v)} y={Hc - 8} textAnchor="middle" {...axis}>{v}</text>)}
					<polyline points={pts} fill="none" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
					{done > 0 && <polyline points={tail} fill="none" stroke={C.accent} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" opacity={done} style={{ filter: HUMBL ? "drop-shadow(0 0 10px rgba(110,139,255,0.55))" : undefined }} />}
					<circle cx={X(last[0])} cy={Y(last[1])} r={9 + 5 * done} fill={done > 0 ? C.accent : C.ink} style={{ filter: HUMBL && done > 0 ? "drop-shadow(0 0 12px rgba(110,139,255,0.7))" : undefined }} />
					{done > 0 && label ? <text x={X(points[n - 1][0]) - 22} y={Y(points[n - 1][1]) - 26} textAnchor="end" fontFamily={HUMBL ? F.serif : F.sans} fontStyle={HUMBL ? "italic" : "normal"} fontWeight={HUMBL ? 400 : 600} fontSize={44} fill={C.accent} opacity={done}>{label}</text> : null}
				</svg>
			</div>
		</Page>
	);
};

/** A receipt printing in steps from a slot, a big serif word beside it (the page's iridescent word in HUMBL).
 *  rows [[left, right]]; total [left, right]. Receipt text in the label face (mono is retired in HUMBL). */
export const ReceiptPrint: React.FC<{ from: number; header?: string; rows: [string, string][]; total?: [string, string]; footer?: string; word?: string; wordAt?: number; printEnd?: number; paper?: boolean }> = ({
	from, header = "RECEIPT", rows, total, footer, word, wordAt, printEnd, paper = true,
}) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const lines = 2 + rows.length + (total ? 2 : 0) + (footer ? 1 : 0);
	const full = 70 * lines + 60;
	const h = Math.floor(interpolate(abs, [from, printEnd ?? from + 15], [0, full], CL) / 70) * 70;
	const x = word ? width * 0.14 : width / 2 - 250;
	const line = { fontFamily: F.label, fontWeight: 500, fontSize: 28, letterSpacing: "0.06em", color: C.ink, display: "flex", justifyContent: "space-between", fontVariantNumeric: "tabular-nums" } as const;
	const rule = <div style={{ height: 1, background: C.line2, margin: "4px 0" }} />;
	return (
		<Page paper={paper}>
			<div name="Printer slot" style={{ position: "absolute", left: x - 30, top: 150, width: 560, height: 26, background: C.panel, borderRadius: HUMBL ? R.pill : 6 }} />
			<div name="Receipt" style={{ position: "absolute", left: x, top: 166, width: 500, height: h, overflow: "hidden", background: C.bg, border: HUMBL ? `1px solid ${C.line}` : undefined, borderTop: "none", boxShadow: HUMBL ? "0 10px 28px rgba(10,12,18,0.10)" : "10px 16px 26px rgba(0,0,0,0.16)", borderRadius: HUMBL ? `0 0 ${R.card}px ${R.card}px` : 0 }}>
				<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "30px 34px", display: "flex", flexDirection: "column", gap: 18 }}>
					<div style={{ ...line, justifyContent: "center", ...labelStyle(30) }}>{header}</div>
					{rule}
					{rows.map(([l, r], i) => <div key={i} style={line}><span>{l}</span><span>{r}</span></div>)}
					{total ? <>{rule}<div style={{ ...line, fontWeight: 700 }}><span>{total[0]}</span><span style={{ color: C.accent }}>{total[1]}</span></div></> : null}
					{footer ? <div style={{ ...line, justifyContent: "center", color: C.dim, fontSize: 22 }}>{footer}</div> : null}
				</div>
			</div>
			{word ? <SerifWord from={from} at={wordAt ?? from + 4} text={word} size={230} x={0.7} y={0.5} italic iri={IRI} glow={IRI} /> : null}
		</Page>
	);
};

/** Footage in a circle with one wedge pulled out and outlined in the accent ("your slice of"). src2 fills the wedge
 *  with a second clip/photo (Kino draws one instance of a media id per frame); without it the wedge is the solid
 *  accent gradient. word = the page's serif word. */
export const SliceCircle: React.FC<{ from: number; src: string; src2?: string; trim?: number; trim2?: number; deg?: number; word?: string; wordAt?: number; label?: string; paper?: boolean }> = ({
	from, src, src2, trim = 0, trim2 = 0, deg = 60, word, wordAt, label, paper = true,
}) => {
	const { width, height } = useVideoConfig();
	const abs = useAbs(from);
	const p = enter(abs, from, 6);
	const d = interpolate(abs, [from + 2, from + 11], [0, 70], { ...CL, easing: EASE.snap });
	const S = Math.min(620, height * 0.58);
	const cx = word ? width * 0.3 : width / 2, cy = height / 2;
	const rest = `conic-gradient(from 0deg, transparent 0deg ${deg}deg, #000 ${deg}deg 360deg)`;
	const wedge = `conic-gradient(from 0deg, #000 0deg ${deg}deg, transparent ${deg}deg 360deg)`;
	const a = ((deg / 2) * Math.PI) / 180;
	const ox = Math.sin(a) * d, oy = -Math.cos(a) * d;
	const tone = MONO_TILES ? "grayscale(1) contrast(1.35) brightness(1.05)" : "contrast(1.04)";
	const media = (s: string, t: number) => isVideo(s)
		? <Video src={s} trimBefore={t} muted objectFit="cover" style={{ width: "100%", height: "100%", filter: tone }} />
		: <Img src={s} style={{ width: "100%", height: "100%", objectFit: "cover", filter: tone }} />;
	const disc = (mask: string, dx: number, dy: number, name: string, children: React.ReactNode) => (
		<div name={name} style={{ position: "absolute", left: cx - S / 2 + dx, top: cy - S / 2 + dy, width: S, height: S, borderRadius: "50%", overflow: "hidden", WebkitMaskImage: mask, maskImage: mask }}>{children}</div>
	);
	return (
		<Page paper={paper}>
			<div style={{ position: "absolute", inset: 0, opacity: p, transform: `scale(${0.92 + 0.08 * p})` }}>
				{disc(rest, 0, 0, "Pie", media(src, trim))}
				{disc(wedge, ox, oy, "Slice", src2 ? media(src2, trim2) : <div style={{ width: "100%", height: "100%", background: HUMBL ? GRAD.solid : C.accent }} />)}
				<div name="Slice outline" style={{ position: "absolute", left: cx - S / 2 + ox, top: cy - S / 2 + oy, width: S, height: S, borderRadius: "50%", WebkitMaskImage: wedge, maskImage: wedge, boxShadow: `0 0 0 8px ${C.accent} inset` }} />
				{label ? <div style={{ position: "absolute", left: cx - S / 2, top: cy + S / 2 + 24, ...labelStyle(22), color: paper ? C.mut : C.caption }}>{label}</div> : null}
			</div>
			{word ? <SerifWord from={from} at={wordAt ?? from + 6} text={word} size={190} x={0.72} y={0.5} italic iri={IRI} dark={!paper} glow /> : null}
		</Page>
	);
};

/** Icon cards landing on their words ("use · sell · give away"): HUMBL = one hairline grid r22, a Lucide icon (1.5px
 *  stroke) per cell, the label in DM Serif Display, the one that matters iridescent; icon = Lucide PascalCase name
 *  ("Cpu", "BadgeDollarSign", "Gift", "Smartphone", "Factory"). words = optional line above. */
export const IconCards: React.FC<{ from: number; items: { label: string; at: number; icon: string; red?: boolean }[]; words?: W; paper?: boolean }> = ({ from, items, words, paper = true }) => {
	const { width } = useVideoConfig();
	const abs = useAbs(from);
	const box = Math.min(300, (width * 0.8) / Math.max(1, items.length) - 20);
	const card = enter(abs, from, 6);
	return (
		<Page paper={paper}>
			{words?.length ? <Spread from={from} words={words} y={0.16} size={64} gap={60} /> : null}
			<div name="Cards" style={{ position: "absolute", top: "30%", left: "50%", transform: `translate(-50%, ${(1 - card) * 30}px)`, opacity: card, display: "flex", gap: HUMBL ? 1 : Math.min(120, width * 0.06), ...(HUMBL ? hairline(!paper) : {}) }}>
				{items.map((it) => {
					const Icon = ((Lucide as unknown as Record<string, React.FC<{ size?: number; strokeWidth?: number; color?: string }>>)[it.icon]) ?? Lucide.Circle;
					const p = enter(abs, it.at, 5);
					const pop = interpolate(abs, [it.at - 1, it.at + 4], [0.7, 1], { ...CL, easing: EASE.snap });
					return (
						<div key={it.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, width: box + 60, padding: "34px 0", ...(HUMBL ? cell(!paper) : {}) }}>
							<div style={{ position: "relative", width: box * 0.62, height: box * 0.62, transform: `scale(${pop})`, opacity: p, display: "flex", alignItems: "center", justifyContent: "center" }}>
								{HUMBL ? null : <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${C.line}, rgba(222,222,220,0.3))` }} />}
								<Icon size={box * 0.5} strokeWidth={1.5} color={it.red ? C.accent : paper ? C.ink : C.panelInk} />
							</div>
							<span style={{ display: "inline-block", padding: "0 0.06em", opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: F.serif, fontStyle: HUMBL && !it.red ? "normal" : "italic", fontSize: Math.min(96, box * 0.32), whiteSpace: "nowrap", ...(it.red && IRI ? keyWord(!paper) : { color: it.red ? C.accent : paper ? C.ink : C.panelInk }) }}>{it.label}</span>
						</div>
					);
				})}
			</div>
		</Page>
	);
};

/** A framed montage swapping every `step` frames with label stamps, beside a big serif word (+ an optional second
 *  word under it): "5,000 / years". HUMBL: r22 card, glass label, the word iridescent. */
export const MontageGrid: React.FC<{ from: number; items: { src: string; label: string; pos?: string; zoom?: number }[]; step?: number; start?: number; word?: string; wordAt?: number; sub?: string; subAt?: number; paper?: boolean }> = ({
	from, items, step = 3, start, word, wordAt, sub, subAt, paper = true,
}) => {
	const { width, height } = useVideoConfig();
	const w = word ? width * 0.46 : width * 0.62, h = Math.min(560, height * 0.52);
	return (
		<Page paper={paper}>
			<Montage from={from} start={start ?? from} step={step} items={items} x={word ? width * 0.06 : (width - w) / 2} y={height * 0.17} w={w} h={h} rot={HUMBL ? 0 : -1.5} />
			{word ? <SerifWord from={from} at={wordAt ?? from + 4} text={word} size={300} x={0.76} y={sub ? 0.44 : 0.5} italic iri={IRI} glow={IRI} /> : null}
			{sub ? <SerifWord from={from} at={subAt ?? (wordAt ?? from + 4) + 6} text={sub} size={140} x={0.76} y={0.68} color={C.ink} /> : null}
		</Page>
	);
};

/** Up to four tiles in the corners (photos or clips, colour, r22 in HUMBL) and the punch word across the middle
 *  ("2036", "AGI", "lowest", "own"). tiles[i].video forces clip/photo; otherwise it is read from the path. */
export const TilePunch: React.FC<{ from: number; tiles: { src: string; video?: boolean; trim?: number; pos?: string }[]; text: string; at: number; width?: number; paper?: boolean }> = ({ from, tiles, text, at, width: share = 0.5, paper = true }) => {
	const { width, height } = useVideoConfig();
	const m = HUMBL ? 28 : 0;
	const tw = width * 0.36, th = height * 0.38;
	const spots = [
		{ x: m, y: m, dx: 0, dy: -40 }, { x: width - tw - m, y: height - th - m, dx: 0, dy: 40 },
		{ x: width - tw - m, y: m, dx: 60, dy: 0 }, { x: m, y: height - th - m, dx: -60, dy: 0 },
	];
	return (
		<Page paper={paper}>
			{tiles.slice(0, 4).map((t, i) => {
				const s = spots[i];
				const props = { from, at: from + Math.floor(i / 2), x: s.x, y: s.y, w: tw, h: th, dx: s.dx, dy: s.dy, shadow: HUMBL, name: `Tile ${i + 1}` };
				return isVideo(t.src, t.video)
					? <VideoTile key={i} {...props} src={t.src} trim={t.trim ?? 0} pos={t.pos ?? "50% 50%"} />
					: <PhotoTile key={i} {...props} src={t.src} pos={t.pos ?? "50% 25%"} />;
			})}
			<Punch from={from} at={at} text={text} width={share} max={560} onFilm={!paper} />
		</Page>
	);
};

/** A quote with no usable video: a portrait tile on the page, the name tag, the quote beside it word by word (body
 *  in Hanken, its key words iridescent). words = [text, frame]; serif / red index into words. */
export const PortraitQuote: React.FC<{ from: number; src: string; name: string; detail?: string; words: W; serif?: number[]; red?: number[]; pos?: string }> = ({ from, src, name, detail = "", words, serif = [], red = [], pos = "40% 30%" }) => {
	const { width, height } = useVideoConfig();
	const pw = width * 0.33, ph = height * 0.70;
	return (
		<Paper>
			<PhotoTile from={from} at={from} src={src} x={width * 0.06} y={height * 0.18} w={pw} h={ph} pos={pos} dy={40} name={`${name} tile`} />
			<NameTag from={from} name={name} detail={detail} theme="paper" />
			<FilmLine from={from} theme="paper" align="left" x={0.06 + 0.33 + 0.05} y={0.52} size={76} serif={serif} red={red} words={words} />
		</Paper>
	);
};

/** One dollar split two ways: a bar sliding from `startPct` to `endPct` between two frames ("WORKERS 52¢ / OWNERS
 *  48¢"). HUMBL: pills, ink and the solid accent gradient, Hanken caps labels; an optional image above (r22 tile) and
 *  an optional line above (words). */
export const SplitBar: React.FC<{ from: number; left: string; right: string; startPct: number; endPct: number; start: number; end: number; unit?: string; src?: string; words?: W; paper?: boolean }> = ({
	from, left, right, startPct, endPct, start, end, unit = "¢", src, words, paper = true,
}) => {
	const { width, height } = useVideoConfig();
	const abs = useAbs(from);
	const k = interpolate(abs, [start, end], [0, 1], { ...CL, easing: EASE.reveal });
	const a = startPct + (endPct - startPct) * k;
	const bw = Math.min(1000, width * 0.72), bx = (width - bw) / 2;
	const lab = { ...labelStyle(24), display: "flex", alignItems: "center", whiteSpace: "nowrap", overflow: "hidden" } as const;
	return (
		<Page paper={paper}>
			{words?.length ? <Spread from={from} words={words} y={0.11} size={60} gap={50} /> : null}
			{src ? <PhotoTile from={from} at={from} src={src} x={bx} y={height * 0.19} w={bw} h={height * 0.39} pos="50% 50%" name="Image" /> : null}
			<div name="Split bar" style={{ position: "absolute", left: bx, top: height * 0.63, width: bw, height: 90, display: "flex", gap: HUMBL ? 6 : 0, opacity: enter(abs, from + 2, 6) }}>
				<div style={{ width: `${a}%`, background: C.panel, color: C.panelInk, paddingLeft: 26, borderRadius: HUMBL ? R.pill : 0, ...lab }}>{left} {a.toFixed(0)}{unit}</div>
				<div style={{ flex: 1, background: HUMBL ? GRAD.solid : C.accent, color: C.accentInk, justifyContent: "flex-end", paddingRight: 26, borderRadius: HUMBL ? R.pill : 0, boxShadow: HUMBL ? "0 10px 30px rgba(46,134,255,0.35)" : "none", ...lab }}>{right} {(100 - a).toFixed(0)}{unit}</div>
			</div>
		</Page>
	);
};

/** A count that deserves its own page: the figure in the page's iridescent serif (HUMBL) or ink grotesk (AGI), a line
 *  above. One count on its own beat, never a strip of counters (HUMBL refusal). */
export const CountPage: React.FC<{ from: number; value: number; start: number; end: number; prefix?: string; suffix?: string; unit?: string; begin?: number; words?: W }> = ({ from, value, start, end, prefix, suffix, unit, begin, words }) => (
	<Paper>
		{words?.length ? <Spread from={from} words={words} y={0.16} size={58} gap={60} /> : null}
		<Count from={from} start={start} end={end} value={value} prefix={prefix} suffix={suffix} unit={unit} begin={begin} tone="page" font={HUMBL ? "serif" : "sans"} glow={HUMBL} y={0.52} size={210} {...(HUMBL ? {} : { color: C.ink })} />
	</Paper>
);
