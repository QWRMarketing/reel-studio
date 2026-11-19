import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { C, GRAD, LOOK, R, THEME, glass, iriGlow, iriText } from "./style.ts";
import { F, labelStyle } from "./kit.tsx";

// Motion pack "editorial", receipts: the chosen B · Lift-out (spec: edo-receipts/references/receipt-looks.md) in the
// active theme. Same move and data as /edo/receipts.tsx (headline.py's page PNG, phrase boxes, sentence, source): the
// real page shows sharp for a beat (colour), falls back into a dark blur while the camera drifts to the phrase, the
// sentence is re-set word by word, and the key phrase lights up in sync with the voice.
//   HUMBL: the sentence in DM Serif Display (panel ink), the key phrase wiped in with the iridescent gradient + glow
//          (italic), the source on a dark liquid-glass pill in Hanken 600 caps with a gradient dot.
//   AGI:   Newsreader, a yellow marker sweep under ink italics, the typed mono source stamp.
const HUMBL = THEME === "humbl";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EASE = Easing.bezier(0.22, 1, 0.36, 1);
const ramp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...CL, easing: EASE });

// layout + motion (frames at 30 fps)
export const LIFTOUT = {
	column: 0.72, maxLines: 5, size: HUMBL ? 64 : 66, minSize: 40, lineHeight: HUMBL ? 1.16 : 1.18,
	markerPad: { x: 0.08, top: 0.06, bottom: 0.1 }, markerSpace: 0.26,
	dimTo: 0.26, blurTo: 16, pageHold: 6, fall: 8, wordStep: 2, wordFade: 5, sweep: 5, chipIn: 6,
};

const norm = (s: string) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”"]/g, "").replace(/[^\w'$%.-]/g, "");
const phraseRange = (words: string[], phrase: string): [number, number] | null => {
	const q = phrase.split(/\s+/).map(norm).filter(Boolean);
	const w = words.map(norm);
	for (let i = 0; i + q.length <= w.length; i++) if (q.every((t, j) => w[i + j] === t || w[i + j].startsWith(t))) return [i, i + q.length - 1];
	return null;
};
const fmtDate = (iso?: string) => {
	if (!iso) return "";
	const d = new Date(iso);
	return isNaN(+d) ? iso.slice(0, 10) : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).toUpperCase();
};
type Box = { x: number; y: number; w: number; h: number };
type Source = { site?: string; published?: string; author?: string; title?: string };

/** Source: OUTLET · DATE (· AUTHOR). HUMBL: dark glass pill, Hanken 600 caps .13em, gradient dot, typed in. */
export const SourceChip = ({ source, at, showAuthor = false }: { source: Source; at: number; showAuthor?: boolean }) => {
	const f = useCurrentFrame();
	const parts = [source.site?.toUpperCase(), fmtDate(source.published), showAuthor ? source.author?.toUpperCase() : ""].filter(Boolean);
	if (!parts.length) return null;
	const text = parts.join("  ·  ");
	const n = Math.floor((f - at) * 3);
	if (!HUMBL) return (
		<div name="Source stamp" style={{ display: "inline-block", padding: "6px 16px", background: "rgba(244,243,239,0.94)", fontFamily: F.label, fontWeight: 500, fontSize: 26, letterSpacing: "0.08em", color: C.chipInk, whiteSpace: "nowrap", opacity: n > 0 ? 1 : 0 }}>
			{text.slice(0, Math.max(0, n))}
		</div>
	);
	const p = ramp(f, at - 1, at + 5);
	return (
		<div name="Source" style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 22px 10px 16px", borderRadius: R.pill, ...glass("dark"), ...labelStyle(22), color: C.panelInk, whiteSpace: "nowrap", opacity: p, transform: `translateY(${(1 - p) * 12}px)` }}>
			<span style={{ width: 10, height: 10, borderRadius: "50%", background: GRAD.dot, boxShadow: "0 0 10px rgba(110,139,255,0.6)" }} />
			<span style={{ minWidth: `${text.length * 0.66}em` }}>{text.slice(0, Math.max(0, n))}</span>
		</div>
	);
};

export const LiftOut = ({ src, sentence, phrase, source = {}, boxes = [], at, highlightAt, showAuthor = false, mono = LOOK === "mono" }: {
	src: string; sentence: string; phrase: string; source?: Source; boxes?: Box[]; at?: number; highlightAt?: number; showAuthor?: boolean; mono?: boolean;
}) => {
	const f = useCurrentFrame();
	const { durationInFrames, width, height } = useVideoConfig();
	const L = LIFTOUT;
	const hold = L.pageHold, fallEnd = L.pageHold + L.fall;
	const b = boxes[0];
	const cx = b ? b.x + b.w / 2 : width / 2, cy = b ? b.y + b.h / 2 : height / 2;
	const z = f < fallEnd ? ramp(f, 0, fallEnd, 1, 1.06) : interpolate(f, [fallEnd, Math.max(fallEnd + 1, durationInFrames)], [1.06, 1.1], CL);
	const words = sentence.split(/\s+/).filter(Boolean);
	const pr = phraseRange(words, phrase);
	const start = at ?? fallEnd - 2;
	const appear = (i: number) => start + i * L.wordStep;
	const hl = highlightAt ?? (pr ? appear(pr[1]) + 6 : appear(words.length - 1) + 6);
	const colPx = width * L.column;
	const em = measureText({ text: sentence, fontFamily: F.quote, fontSize: 100, fontWeight: "400" }).width / 100;
	const size = Math.max(L.minSize, Math.min(L.size, (L.maxLines * colPx) / (em * 1.08)));
	const pad = L.markerPad;
	const base = { fontFamily: F.quote, fontWeight: 400, fontSize: size, letterSpacing: HUMBL ? "-0.01em" : "-0.012em", lineHeight: L.lineHeight, color: HUMBL ? C.panelInk : "#F2F2F2", textShadow: "0 2px 20px rgba(0,0,0,0.45)" } as const;
	const key = { fontFamily: F.quote, fontWeight: HUMBL ? 400 : 500, fontStyle: "italic", fontSize: size, letterSpacing: "-0.012em", lineHeight: L.lineHeight } as const;
	return (
		<AbsoluteFill name="Receipt · Lift-out" style={{ background: HUMBL ? C.panel : "#0b0b0b", overflow: "hidden" }}>
			<AbsoluteFill name="Page" style={{ transformOrigin: `${cx}px ${cy}px`, scale: String(z) }}>
				<Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover",
					filter: `${mono ? "grayscale(1) contrast(1.15) " : ""}blur(${ramp(f, hold, fallEnd, 0, L.blurTo)}px) brightness(${ramp(f, hold, fallEnd, 1, L.dimTo)})` }} />
			</AbsoluteFill>
			<AbsoluteFill name="Lift-out text" style={{ alignItems: "center", justifyContent: "center" }}>
				<div style={{ width: colPx, textAlign: "center", ...base, textWrap: "balance" }}>
					{words.map((w, i) => {
						const inKey = pr && i >= pr[0] && i <= pr[1];
						const a = appear(i);
						const st = { opacity: ramp(f, a, a + L.wordFade), translate: `0 ${ramp(f, a, a + L.wordFade, HUMBL ? 18 : 10, 0)}px`, display: "inline-block" } as const;
						const space = i < words.length - 1 ? " " : "";
						if (!inKey) return <span key={i}><span style={st}>{w}</span>{space}</span>;
						const k = i - pr![0];
						const p = interpolate(f, [hl + k * L.sweep, hl + (k + 1) * L.sweep], [0, 1], CL);
						const tail = i < pr![1] ? pad.x + L.markerSpace : pad.x;
						if (HUMBL) {
							// the key phrase is italic from the start (panel ink); the iridescent fill wipes across it on the VO
							return (
								<span key={i}>
									<span style={{ ...st, position: "relative" }}>
										<span style={{ ...key, color: C.panelInk, textShadow: base.textShadow, opacity: 1 - 0.85 * p }}>{w}</span>
										<span aria-hidden style={{ ...key, position: "absolute", left: 0, top: 0, padding: "0 0.06em", margin: "0 -0.06em", ...iriText(true), filter: iriGlow(true), clipPath: `inset(-20% ${(1 - p) * 100}% -20% 0)`, whiteSpace: "nowrap" }}>{w}</span>
									</span>
									{space}
								</span>
							);
						}
						return (
							<span key={i}>
								<span style={{ ...st, position: "relative" }}>
									<span style={{ ...key, color: base.color, textShadow: base.textShadow }}>{w}</span>
									<span aria-hidden style={{ ...key, color: "#111111", position: "absolute", left: `-${pad.x}em`, right: `-${tail}em`, top: `-${pad.top}em`, bottom: `-${pad.bottom}em`, padding: `${pad.top}em ${tail}em ${pad.bottom}em ${pad.x}em`, background: C.marker, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, whiteSpace: "nowrap" }}>{w}</span>
								</span>
								{space}
							</span>
						);
					})}
				</div>
				<div style={{ marginTop: Math.round(size * 0.75) }}>
					<SourceChip source={source} at={start + 6} showAuthor={showAuthor} />
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
