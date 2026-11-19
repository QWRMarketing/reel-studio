import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { LOOK, MARK, PAGE, PAL, TYPE } from "./style.ts";
import { F } from "./kit.tsx";

// Motion pack "metro", receipts: the chosen B · Lift-out (spec: edo-receipts/references/receipt-looks.md) in the metro
// type. Same move and data as the other packs (headline.py's page PNG, phrase boxes, sentence, source): the real page
// shows sharp for a beat (colour), falls back into a dark blur while the camera drifts to the phrase, the sentence is
// re-set word by word in Heros Bold (white, tight), and a yellow highlighter stroke sweeps the key phrase (ink #111 on
// it) in sync with the voice. The source sits on a black bar (OUTLET · DATE), Metromedia's receipt bar.
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const ramp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...CL, easing: EASE });

export const LIFTOUT = { column: 0.74, maxLines: 5, size: 62, minSize: 40, lineHeight: 1.06, dimTo: 0.26, blurTo: 16, pageHold: 6, fall: 8, wordStep: 2, wordFade: 3, sweep: 4 };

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
	return isNaN(+d) ? iso.slice(0, 10) : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
};
type Box = { x: number; y: number; w: number; h: number };
type Source = { site?: string; published?: string; author?: string; title?: string };

/** The receipt bar: OUTLET · DATE (· AUTHOR), white Heros Bold on black. */
export const SourceChip = ({ source, at, showAuthor = false }: { source: Source; at: number; showAuthor?: boolean }) => {
	const f = useCurrentFrame();
	const parts = [source.site, fmtDate(source.published), showAuthor ? source.author : ""].filter(Boolean);
	if (!parts.length) return null;
	const p = ramp(f, at, at + 4);
	return (
		<div name="Source bar" style={{ display: "inline-block", padding: "8px 16px 10px", background: PAGE.bar.bg, color: PAGE.bar.ink, fontFamily: F.sans, fontWeight: 700, fontSize: 26, letterSpacing: `${TYPE.tracking}em`, whiteSpace: "nowrap", borderRadius: 4, opacity: p, transform: `translateY(${(1 - p) * 7}px)` }}>
			{parts.join("  ·  ")}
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
	const em = measureText({ text: sentence, fontFamily: F.sans, fontSize: 100, fontWeight: "700" }).width / 100;
	const size = Math.max(L.minSize, Math.min(L.size * (height / 1080), (L.maxLines * colPx) / (em * 1.08)));
	return (
		<AbsoluteFill name="Receipt · Lift-out" style={{ background: "#0b0b0c", overflow: "hidden" }}>
			<AbsoluteFill name="Page" style={{ transformOrigin: `${cx}px ${cy}px`, scale: String(z) }}>
				<Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `${mono ? "grayscale(1) contrast(1.15) " : ""}blur(${ramp(f, hold, fallEnd, 0, L.blurTo)}px) brightness(${ramp(f, hold, fallEnd, 1, L.dimTo)})` }} />
			</AbsoluteFill>
			<AbsoluteFill name="Lift-out text" style={{ alignItems: "center", justifyContent: "center" }}>
				<div style={{ width: colPx, textAlign: "center", fontFamily: F.sans, fontWeight: 700, fontSize: size, letterSpacing: `${TYPE.tracking}em`, lineHeight: L.lineHeight, color: PAL.body, textShadow: PAL.shadowBody, textWrap: "balance" }}>
					{words.map((w, i) => {
						const a = appear(i);
						const e = ramp(f, a, a + L.wordFade);
						const st = { display: "inline-block", opacity: e, filter: `blur(${(1 - e) * 8}px)`, translate: `0 ${(1 - e) * 7}px` } as const;
						const space = i < words.length - 1 ? " " : "";
						const inKey = pr && i >= pr[0] && i <= pr[1];
						if (!inKey) return <span key={i}><span style={st}>{w}</span>{space}</span>;
						const k = i - pr![0];
						const m = interpolate(f, [hl + k * L.sweep, hl + (k + 1) * L.sweep], [0, 100], CL);
						return (
							<span key={i}>
								<span style={{ ...st, backgroundImage: `linear-gradient(${MARK.yellow}, ${MARK.yellow})`, backgroundRepeat: "no-repeat", backgroundSize: PAL.markInk === "#111111" ? `${m}% 78%` : `${m}% 100%`, backgroundPosition: PAL.markInk === "#111111" ? "0 70%" : "0 50%", color: m > 55 ? PAL.markInk : PAL.body, textShadow: m > 55 ? "none" : PAL.shadowBody, padding: "0 0.06em" }}>{w}</span>
								{space}
							</span>
						);
					})}
				</div>
				<div style={{ marginTop: Math.round(size * 0.8) }}>
					<SourceChip source={source} at={start + 6} showAuthor={showAuthor} />
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
