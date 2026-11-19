import { Sequence } from "remotion";
import { KICKER, KNOCKOUT, LABELS, MONEY_BOOST, SCRIM, UNDERLINE, type SizeClass, type TextColor } from "./style.ts";
import { type Font, type Layout, type MWord, MetroPhrase, isConnective, moneyIdx } from "./kit.tsx";

// Motion pack "metro", the voice-over captions: the Metromedia kinetic caption (one word on its onset, accumulating
// 2–5 words, re-centring, drifting), driven by the same Kino caption JSON as the other packs (07-captions/captions.kino.json
// from edo-captions/phrases.py), so Kino's caption editor keeps working.
// Per segment: words[i] = {text, from (relative)}; serif / red / key = the emphasis words (phrases.py); style.top
// "82%" = sit low (a count or a face); display "none" = hidden. Optional hand overrides per segment in `metro`:
// {sizes: {i: "S"|"M"|"L"|"XL"}, colors: {i: "white"|"red"|"green"|"yellow"}, fonts: {i: "sans"|"serif"|"condensed"},
//  layout: {mode: ...}, scrim: 0–1}.
// Reel-level (kino.json "metro", passed by the build): enemy = the ONE name in red with glow ("North Korea"); reflect =
// phrases set in serif italic (and every question); title = a pop-culture title in yellow Anton caps; logos = {"Binance":
// "kino:<id>"} replaces the company name with its logo inside the line.
//   Emphasis by SIZE (study §4): key nouns, names, numbers and money XL (L in a long phrase); connective words S; a
//   phrase with no key word is set M. Colour: white (charcoal on paper pages); acid green for money; red for the enemy.

type Seg = {
	id: string; from: number; durationInFrames: number; words: { text: string; from: number; durationInFrames?: number }[];
	key?: [number, number]; serif?: number[]; red?: number[]; style?: Record<string, string | boolean>;
	metro?: { sizes?: Record<string, SizeClass>; colors?: Record<string, TextColor>; fonts?: Record<string, Font>; layout?: Layout; scrim?: number;
		preset?: Preset; x?: number; y?: number; gap?: number; split?: number; slam?: boolean };
	layout?: Preset | Layout; // a layout per phrase, written by the build (or by hand): a preset name or a full Layout
};
// Layout presets (MENU.md "Layouts"): Metromedia mixes calm small type with big slams.
//   center       the default build: emphasis by size, re-centring (slam = the key word slams in)
//   row          small (S) words spread across the frame width, wide spacing: connective runs, roll calls
//   lower        a small sentence low in frame, letter-spacing +0.04em: the calm documentary line
//   stack-right / stack-left   one word a line in the negative space, small-medium (keys M)
//   flank        small words either side of a subject (x = the subject's centre, gap = its width)
//   split        the phrase split to the frame's left and right edges ("North … Korea")
//   label        the small words become a tiny tracked caps kicker over the XL key word (mixed scale)
//   space        a short phrase placed in the footage's negative space (x, y) with a slow drift
export type Preset = "center" | "row" | "lower" | "stack-right" | "stack-left" | "flank" | "split" | "label" | "space";
const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9$%.' -]/g, "").replace(/[.]+$/, "").trim();
const findRun = (texts: string[], phrase: string): number[] => {
	const q = phrase.split(/\s+/).map(norm).filter(Boolean);
	const w = texts.map(norm);
	for (let i = 0; i + q.length <= w.length; i++) if (q.every((t, j) => w[i + j] === t)) return q.map((_, j) => i + j);
	return [];
};
const numberish = (t: string) => /\d/.test(t);

const autoLayout = (n: number, len: number, emph: number[], top: unknown): Layout => {
	if (top === "82%") return { mode: "free", x: 0.5, y: 0.8, align: "center" };
	const pick = ["center", "stackR", "flank", "stackL", "center", "row"][n % 6];
	if ((pick === "stackR" || pick === "stackL") && len <= 5) return { mode: "stack", x: pick === "stackR" ? 0.93 : 0.07, y: 0.5, align: pick === "stackR" ? "right" : "left" };
	if (pick === "flank" && len >= 3) { const s = emph.find((i) => i >= 1) ?? Math.ceil(len / 2); return { mode: "flank", y: 0.5, split: s, gap: 0.16 }; }
	if (pick === "row" && !emph.length && len >= 3 && len <= 6) return { mode: "row", y: 0.5 };
	return { mode: "center", y: 0.5 };
};

const Phrase = ({ seg, n, paper, enemy, reflect, title, logos, labels }: { seg: Seg; n: number; paper: boolean; enemy: string[]; reflect: string[]; title: string[]; logos: Record<string, string>; labels: Record<string, string> }) => {
	const texts = seg.words.map((w) => w.text);
	const len = texts.length;
	const keyRange = seg.key ? Array.from({ length: seg.key[1] - seg.key[0] + 1 }, (_, k) => seg.key![0] + k) : [];
	const keys = new Set([...(seg.serif ?? []), ...(seg.red ?? []), ...keyRange].filter((i) => !isConnective(texts[i] ?? "")));
	const money = new Set(moneyIdx(texts));
	const red = new Set(enemy.flatMap((e) => findRun(texts, e)));
	const cond = new Set(title.flatMap((e) => findRun(texts, e)));
	const question = /\?["”']?$/.test(texts[len - 1] ?? "");
	const refl = new Set(reflect.flatMap((e) => findRun(texts, e)));
	if (question) for (const i of keys) refl.add(i);
	const emph = [...new Set([...keys, ...money, ...red, ...cond])].sort((a, b) => a - b);
	const words: MWord[] = seg.words.map((w, i) => {
		const o = seg.metro ?? {};
		let size: SizeClass = emph.length ? "S" : len <= 6 ? "M" : "S";
		if (emph.includes(i)) size = len <= 4 || numberish(texts[i]) || money.has(i) || red.has(i) ? "XL" : "L";
		if (money.has(i) && isConnective(texts[i])) size = "S";
		const color: TextColor = red.has(i) ? "red" : money.has(i) ? "green" : cond.has(i) ? "yellow" : "white";
		const font: Font = cond.has(i) ? "condensed" : refl.has(i) ? "serif" : "sans";
		const logo = logos[norm(texts[i]).replace(/[^a-z0-9 ]/g, "")];
		return {
			text: w.text, at: seg.from + w.from, end: seg.from + w.from + (w.durationInFrames ?? 6),
			size: (o.sizes?.[String(i)] ?? size) as SizeClass, color: (o.colors?.[String(i)] ?? color) as TextColor, font: (o.fonts?.[String(i)] ?? font) as Font,
			...(logo ? { logo } : {}),
			// white palette: the money number a touch bigger, counting up character by character as it is spoken
			...(money.has(i) && numberish(texts[i]) && MONEY_BOOST > 1 ? { boost: MONEY_BOOST, build: "chars" as const } : {}),
			...(UNDERLINE && (money.has(i) || red.has(i)) && !isConnective(texts[i]) ? { underline: true } : {}),
			...(KNOCKOUT && (money.has(i) || red.has(i)) && !isConnective(texts[i]) ? { knock: true } : {}),
		};
	});
	// accent "label": a kicker over the first word of an emphasised run (kino.json metro.labels, keyed by its text)
	const presetEarly = seg.metro?.preset ?? (typeof seg.layout === "string" ? seg.layout : undefined);
	if (LABELS && presetEarly !== "label") {
		for (const [k, v] of Object.entries(labels)) {
			const run = findRun(texts, k);
			if (run.length && words[run[0]]) words[run[0]] = { ...words[run[0]], label: v };
		}
	}
	const m = seg.metro ?? {};
	const preset: Preset | undefined = m.preset ?? (typeof seg.layout === "string" ? seg.layout : undefined);
	let layout: Layout = m.layout ?? (typeof seg.layout === "object" ? seg.layout : undefined) ?? (paper ? { mode: "free", x: 0.5, y: 0.86, align: "center" } as Layout : autoLayout(n, len, emph, seg.style?.top));
	let drift: number | undefined;
	let ws = words;
	const small = (w: MWord, keyM = false, i = 0): MWord => ({ ...w, size: keyM && emph.includes(i) ? "M" : "S", boost: undefined, build: undefined });
	if (preset === "row") { ws = words.map((w, i) => small(w, false, i)); layout = { mode: "row", y: m.y ?? 0.5 }; }
	else if (preset === "lower") { ws = words.map((w, i) => ({ ...small(w, false, i), track: 0.04 })); layout = { mode: "free", x: m.x ?? 0.5, y: m.y ?? 0.84, align: "center" }; }
	else if (preset === "stack-right" || preset === "stack-left") { ws = words.map((w, i) => ({ ...w, size: (emph.includes(i) ? "L" : "M") as SizeClass, boost: undefined, build: undefined })); const r = preset === "stack-right"; layout = { mode: "stack", x: m.x ?? (r ? 0.92 : 0.08), y: m.y ?? 0.5, align: r ? "right" : "left" }; }
	else if (preset === "flank") { ws = words.map((w, i) => small(w, true, i)); layout = { mode: "flank", x: m.x ?? 0.5, y: m.y ?? 0.5, gap: m.gap ?? 0.3, split: m.split ?? emph.find((i) => i >= 1) ?? Math.ceil(len / 2) }; }
	else if (preset === "split") { const cut = Math.max(1, emph.length >= 2 ? emph[emph.length - 1] : Math.ceil(len / 2)); ws = words.map((w, i) => ({ ...w, size: emph.includes(i) || len <= 2 ? "XL" : "S" })); layout = { mode: "flank", x: 0.5, y: m.y ?? 0.5, gap: m.gap ?? 0.62, split: cut }; }
	else if (preset === "label") { const key = emph.length ? emph : [len - 1]; ws = words.map((w, i) => key.includes(i) ? { ...w, size: "XL" as SizeClass } : { ...w, size: "S" as SizeClass, caps: true, track: KICKER.track, boost: KICKER.scale }); layout = { mode: "center", y: m.y ?? 0.5 }; }
	else if (preset === "space") { ws = words.map((w, i) => ({ ...w, size: emph.includes(i) ? "L" : "M" })); layout = { mode: "free", x: m.x ?? 0.08, y: m.y ?? 0.22, align: (m.x ?? 0.08) > 0.5 ? "right" : "left" }; drift = 1.6; }
	if (m.slam) { const k0 = emph[0] ?? len - 1; ws = ws.map((w, i) => (i === k0 ? { ...w, slam: true } : w)); }
	return <MetroPhrase from={seg.from} words={ws} layout={layout} paper={paper} scrim={paper ? 0 : m.scrim ?? (preset === "lower" || preset === "row" ? 0.28 : SCRIM)} drift={drift} />;
};

export const MetroCaptions = ({ transcript, paper = [], enemy = [], reflect = [], title = [], logos = {}, labels = {} }: {
	transcript: { segments: Seg[] }; paper?: [number, number][]; enemy?: string[]; reflect?: string[]; title?: string[]; logos?: Record<string, string>; labels?: Record<string, string>;
}) => {
	const segs = transcript.segments.filter((s) => s.style?.display !== "none");
	const logoMap = Object.fromEntries(Object.entries(logos).map(([k, v]) => [k.toLowerCase(), v]));
	return (
		<>
			{segs.map((s, n) => (
				<Sequence key={s.id} name={s.words.map((w) => w.text).join(" ")} from={s.from} durationInFrames={s.durationInFrames} layout="none">
					<Phrase seg={s} n={n} paper={paper.some(([a, b]) => s.from >= a && s.from < b)} enemy={enemy} reflect={reflect} title={title} logos={logoMap} labels={labels} />
				</Sequence>
			))}
		</>
	);
};
// the build's generic name for a pack's caption component
export const EditorialCaptions = MetroCaptions;
