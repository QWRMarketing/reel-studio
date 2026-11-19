import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { colorCorrection } from "@remotion/effects/color-correction";
import { levels } from "@remotion/effects/levels";
import { radialProgressiveBlur } from "@remotion/effects/radial-progressive-blur";
import { useMediaDimensions } from "kino";
import { GRADES, LOOK, MONO, type Look } from "./style.ts";

// Motion pack "metro", the footage layer (same as editorial's; metro's default grade "color" is the muted matte look) (from the AGI money reel's /picture/Shot.tsx, generalised to any frame).
//
// look "color" (pack default) or any other named grade in style.ts GRADES ("lowkey" = edo's low-key): a colour grade;
//   `grade` overrides single fields for one shot, e.g. {exposure: 0}.
// look "mono" (opt-in only): the AGI reel's black and white; lo / hi / g are the shot's levels (style.ts MONO).
// look "none": untouched (UI recordings, screen captures, anything whose colour is the point).
//
// Framing: zoom / fx / fy crop in on a point of the source (0–1) that stays on screen; the box keeps the source's own
// aspect ratio (4:3 archive film is never stretched). A slow push 1.00 → 1.06 (push -1 reverses it).
// Speakers: focus = [x, y] (source 0–1) turns on a shallow-focus look: fw × fh is an ellipse around that point; inside
// `inner` of its radius the picture is untouched, from there it softens to `soft` px of blur and falls `dark` to black.
// t0 must equal the trimBefore of the Sequence that holds the shot (inside a trimmed Sequence the clock starts there).

type Frame = { mw?: number; mh?: number; zoom?: number; fx?: number; fy?: number; push?: 1 | -1 | 0; look?: Look; lo?: number; hi?: number; g?: number; grade?: Record<string, number> };

const useBox = (src: string, zoom: number, fx: number, fy: number, scale: number, mw?: number, mh?: number) => {
	const { width: CW, height: CH } = useVideoConfig();
	const dims = useMediaDimensions(src); // the build also passes mw/mh (kino.json media sizes), which win
	const sw = mw ?? (dims && dims.width > 0 ? dims.width : 0), sh = mh ?? (dims && dims.height > 0 ? dims.height : 0);
	const ar = sw > 0 && sh > 0 ? sw / sh : 16 / 9;
	const srcW = sw > 0 ? sw : 1920;
	const Z = zoom * scale;
	const cover = ar >= CW / CH ? { w: CH * ar, h: CH } : { w: CW, h: CW / ar };
	const w = cover.w * Z, h = cover.h * Z;
	const left = Math.min(0, Math.max(CW - w, CW / 2 - fx * w));
	const top = Math.min(0, Math.max(CH - h, CH * 0.463 - fy * h));
	return { w, h, left, top, srcW };
};

const tone = (look: Look, lo: number, hi: number, g: number, grade?: Record<string, number>) =>
	look === "mono" ? [colorCorrection({ saturation: 0 }), levels({ blackPoint: lo, whitePoint: hi, gamma: g })]
		: look === "none" ? []
			: [colorCorrection({ ...(GRADES[look as keyof typeof GRADES] ?? GRADES.color), ...(grade ?? {}) })];

export function Shot({ src, mw, mh, t0 = 0, dur, zoom = 1, fx = 0.5, fy = 0.5, push = 1, look = LOOK, lo = MONO.lo, hi = MONO.hi, g = MONO.g, grade,
	focus, fw = 0.5, fh = 1, inner = 0.5, soft = 12, dark = 0.5, muted = true, dim = 0 }: Frame & {
	src: string; t0?: number; dur: number; focus?: [number, number]; fw?: number; fh?: number; inner?: number; soft?: number; dark?: number; muted?: boolean; dim?: number;
}) {
	const f = useCurrentFrame() - t0;
	const s = push === 0 ? 1 : interpolate(f, [0, dur], push > 0 ? [1, 1.06] : [1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
	const { w, h, left, top, srcW } = useBox(src, zoom, fx, fy, s, mw, mh);
	const [cx, cy] = focus ?? [0.5, 0.5];
	return (
		<AbsoluteFill name="Footage" style={{ overflow: "hidden", background: "#000" }}>
			<Video src={src} muted={muted} objectFit="cover" style={{ position: "absolute", left, top, width: w, height: h }}
				effects={[
					...tone(look, lo, hi, g, grade),
					radialProgressiveBlur({ center: [cx, cy], width: fw, height: fh, start: inner, startBlur: 0, endBlur: (soft * srcW) / w, disabled: !focus }),
				]} />
			{focus ? (
				<AbsoluteFill name="Background falloff" style={{
					background: `radial-gradient(ellipse ${(fw / 2) * w}px ${(fh / 2) * h}px at ${left + cx * w}px ${top + cy * h}px, rgba(0,0,0,0) ${inner * 100}%, rgba(0,0,0,${dark * 0.45}) ${((inner + 1) / 2) * 100}%, rgba(0,0,0,${dark}) 100%)`,
				}} />
			) : null}
			{dim ? <AbsoluteFill name="Dim" style={{ background: "#000", opacity: dim }} /> : null}
		</AbsoluteFill>
	);
}

/** A still (photo, logo plate) in the same treatment, with the same push. dur in frames of its own Sequence. */
export function Still({ src, mw, mh, dur, zoom = 1, fx = 0.5, fy = 0.5, push = 1, look = LOOK, lo = MONO.lo, hi = MONO.hi, g = MONO.g, grade, fit = "cover", bg = "#000", dim = 0 }: Frame & {
	src: string; dur: number; fit?: "cover" | "contain"; bg?: string; dim?: number;
}) {
	const f = useCurrentFrame();
	const s = push === 0 ? 1 : interpolate(f, [0, dur], push > 0 ? [1, 1.06] : [1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
	const { w, h, left, top } = useBox(src, zoom, fx, fy, s, mw, mh);
	const style = fit === "contain"
		? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", scale: String(s * zoom) } as const
		: { position: "absolute", left, top, width: w, height: h } as const;
	return (
		<AbsoluteFill name="Still" style={{ overflow: "hidden", background: bg }}>
			<Img src={src} style={style} effects={tone(look, lo, hi, g, grade)} />
			{dim ? <AbsoluteFill name="Dim" style={{ background: "#000", opacity: dim }} /> : null}
		</AbsoluteFill>
	);
}
