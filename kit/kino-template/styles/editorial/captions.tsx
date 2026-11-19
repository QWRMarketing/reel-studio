import { Sequence, useCurrentFrame } from "remotion";
import { CAPTION } from "./style.ts";
import { FilmLine } from "./kit.tsx";

// Motion pack "editorial", the voice-over captions. Reads the same Kino caption JSON as /captions/MinimalCaptions.tsx
// (07-captions/captions.kino.json from edo-captions/phrases.py), so Kino's caption editor keeps working:
//   segment.words[i] = {text, from (relative to the segment)}; segment.key = [a, b] (boxed words in the edo look);
//   segment.serif = indexes set in the italic serif (names, numbers, the key noun); segment.red = the section's one
//   red word; segment.style.top = "50%" | "82%" (moves under a count or a face) | display "none" (hidden).
// paper = [from, to) frame ranges where the picture is an off-white page: the line turns ink and sits low.

type Seg = { id: string; from: number; durationInFrames: number; words: { text: string; from: number }[]; key?: [number, number]; serif?: number[]; red?: number[]; style?: Record<string, string | boolean>; jumps?: [number, Record<string, string>][] };

const pct = (v: unknown, d: number) => (typeof v === "string" && v.endsWith("%") ? parseFloat(v) / 100 : d);

const Line = ({ seg, paper }: { seg: Seg; paper: boolean }) => {
	const frame = useCurrentFrame();
	const jump = (seg.jumps ?? []).filter(([at]) => frame >= at).pop();
	const style = { ...(seg.style ?? {}), ...(jump ? jump[1] : {}) };
	const set = pct(style.top, CAPTION.y);
	const y = paper && set === CAPTION.y ? CAPTION.yPaper : set;
	const serif = seg.serif ?? (seg.key ? Array.from({ length: seg.key[1] - seg.key[0] + 1 }, (_, k) => seg.key![0] + k) : []);
	return (
		<FilmLine from={seg.from} theme={paper ? "paper" : "film"} y={y} serif={serif} red={seg.red ?? []}
			words={seg.words.map((w) => [w.text, seg.from + w.from] as [string, number])} />
	);
};

export const EditorialCaptions = ({ transcript, paper = [] }: { transcript: { segments: Seg[] }; paper?: [number, number][] }) => (
	<>
		{transcript.segments.filter((s) => s.style?.display !== "none").map((s) => (
			<Sequence key={s.id} name={s.words.map((w) => w.text).join(" ")} from={s.from} durationInFrames={s.durationInFrames} layout="none">
				<Line seg={s} paper={paper.some(([a, b]) => s.from >= a && s.from < b)} />
			</Sequence>
		))}
	</>
);
