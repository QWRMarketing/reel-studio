// Theme "humbl" (DEFAULT) for the editorial pack: the HUMBL "Liquid Chrome" design system
// (%USERPROFILE%/Downloads/humbl-design-system.html + the qwr-humbl-design skill, HUMBL part only; never QWR).
// The pack keeps the AGI money reel's LAYOUT grammar, spacing rhythm and kinetic timing; every colour, gradient,
// radius, shadow, easing and font comes from here.
//   Surfaces: pure white #FFFFFF (raised #F4F7FB) or pure black / slab #06070B. Never cream, never warm grey.
//   Accent: ONE blue-family accent. Current = Azure #2E86FF (dark/footage #3D9BFF); Electric #3D5AFF (#6E8BFF) is the
//     alternative. Teal is reserved for the Challenge register: never used here.
//   Type: three families only. DM Serif Display 400 (titles; the accent word italic + iridescent gradient, ONE word a
//     screen), Archivo 800 (big punch words, −.03em, lh .96), Hanken Grotesk (body 300/400; labels 600 CAPS .13em).
//     Mono is retired. No outline text.
//   Materials: liquid glass behind words (translucent fill, blur 16–18, saturate 160–170 %, 1px light rim, inset top
//     highlight, soft shadow); hairline grids r22 with 1px gaps; the pivot is a dark slab with a radial blue glow.
//   Motion: reveals cubic-bezier(.22,1,.36,1) with a 30px rise, snaps cubic-bezier(.7,0,.2,1). Hard cuts.
//   Banned: cream, outline text, mono micro-kickers, tickers, counting-stat strips (one count on its beat is fine), emoji.
import type React from "react";
import { Easing } from "remotion";

export const THEME = "humbl" as const;

// Captions (humbl_preview.jpg, variant A, the user's pick pending): body in panel ink on a dark liquid-glass strip; the
// key word(s) are THE HUMBL signature: DM Serif Display italic filled with the iridescent gradient + the blue glow.
const CAPTION_INK = "#F2F5FA";

export const C = {
	bg: "#FFFFFF", bg2: "#F4F7FB", ink: "#0A0C12", mut: "#565E6E", dim: "#9AA2B2", line: "#E8ECF3", line2: "#C5CDDA",
	accent: "#2E86FF", // Azure on light surfaces
	accentDark: "#3D9BFF", // Azure on dark surfaces / footage
	accentInk: "#FFFFFF",
	panel: "#06070B", panelInk: "#F2F5FA", panelMut: "#9AA1B0",
	caption: CAPTION_INK, // body text over footage (captions, quotes, name-tag detail, units)
	captionSerif: "#8FA6FF", // a serif word's solid fallback where a gradient can't be used (iridescent mid-tone)
	inkSoft: "#9AA2B2", // a word's colour before it settles (dim)
	paper: "#FFFFFF", // the page
	punch: "#2E86FF", // the punch word on a page
	punchDark: "#3D9BFF", // the punch word over footage / on the slab
	strike: "#2E86FF",
	film: "#F2F5FA", // panel ink, for text on the slab
	shadow: "rgba(10,12,18,0.14)",
	marker: "#2E86FF",
	chipInk: "#F2F5FA",
} as const;

export const GRAD = {
	iri: "linear-gradient(100deg,#8FA6C4,#6E8BFF,#9B8CFF)", // the ONE word a screen (text only, never a fill)
	iriDark: "linear-gradient(100deg,#AEB9C8,#8FA6FF,#9B8CFF)",
	// the solid accent glass (.btn.solid with --acc = Azure): accent → #6E8BFF
	solid: "linear-gradient(135deg, rgba(46,134,255,0.92), rgba(110,139,255,0.86))",
	solidDark: "linear-gradient(135deg, rgba(61,155,255,0.88), rgba(143,166,255,0.8))",
	glow: "0 0 44px rgba(110,139,255,0.35)",
	glowDark: "0 0 54px rgba(110,139,255,0.4)",
	slabGlow: "radial-gradient(circle at 50% 50%, rgba(110,139,255,0.22), rgba(155,140,255,0.08) 45%, transparent 70%)",
	dot: "linear-gradient(135deg,#2E86FF,#6E8BFF)", // facts-strip dots
} as const;

// Font families by role. Captions over footage have their own pair (CAPTION_FONTS): "humbl" = Hanken Grotesk + DM Serif
// Display italic (HUMBL-compliant, the default); "agi" = Inter Tight + Instrument Serif italic (the AGI reel's own).
export const CAPTION_FONTS: "humbl" | "agi" = "humbl";
export const ROLE = {
	sans: "HankenGrotesk", sansWeight: 400, // narration / body
	serif: "DMSerifDisplay", // titles, emphasis (italic), counts, years
	display: "Archivo", displayWeight: 800, displayTrack: "-0.03em", displayLine: 0.96, // punch words
	label: "HankenGrotesk", labelWeight: 600, labelTrack: "0.13em", labelCaps: true, // stamps, tags, chart labels
	quote: "DMSerifDisplay", // Lift-out sentence
} as const;

export const EASE = {
	reveal: Easing.bezier(0.22, 1, 0.36, 1),
	snap: Easing.bezier(0.7, 0, 0.2, 1),
} as const;

// Timings in frames (the AGI reel's kinetic rhythm, HUMBL curves): a word enters in 6 frames rising 30 px; a punch
// snaps in 4 frames; words appear one frame before the syllable.
export const T = { wordIn: 6, captionIn: 5, punchIn: 4, lead: 1, rise: 30, captionRise: 24, blur: 6 } as const;
export const R = { card: 22, pill: 999, chip: 12 } as const;

// Accent treatment for the ONE accent word of a beat: "pill" = white on the solid accent glass pill (HUMBL .btn.solid);
// on paper it is the iridescent italic serif. "color" = AGI's red word.
export const ACCENT: "pill" | "color" | "iri" = "iri";
// Key words (serif indexes and the beat's accent) in captions, counts, years and punch words: "iri" = DM Serif Display
// italic + iridescent gradient + glow (the HUMBL signature); "solid" = flat colour (AGI).
export const KEYWORD: "iri" | "solid" = "iri";
// The punch word on pages / the slab: "serif" = DM Serif Display italic iridescent + glow (default, humbl_preview.jpg
// PUNCH 1); "archivo" = Archivo 800 −.03em in Azure on a liquid-glass block (PUNCH 2).
export const PUNCH_STYLE: "serif" | "archivo" = "serif";
// How captions stay readable over footage: "strip" = the dark liquid-glass strip (variant A); "scrim" = the soft dark
// ellipse only (variant C; fails on bright plates); "lightstrip" = white glass + ink body (variant B).
export const CAPTION_STYLE: "strip" | "lightstrip" | "scrim" = "strip";
/** The caption strip: dark liquid glass (#06070B 62 %, blur 17, saturate 165 %, rim, top highlight, soft shadow). */
export const strip = (mode: "dark" | "light"): React.CSSProperties => mode === "dark"
	? {
		background: "linear-gradient(180deg, rgba(6,7,11,0.62), rgba(6,7,11,0.52))",
		backdropFilter: "blur(17px) saturate(165%)", WebkitBackdropFilter: "blur(17px) saturate(165%)",
		border: "1px solid rgba(255,255,255,0.22)",
		boxShadow: "inset 0 1px 0 rgba(255,255,255,0.30), 0 10px 30px rgba(0,0,0,0.40)",
	}
	: glass("light");
/** drop-shadow filter for gradient text (text-shadow would bleed through a transparent fill): glow + AGI shadow */
export const iriGlow = (dark = true) => dark
	? "drop-shadow(0 0 27px rgba(110,139,255,0.42)) drop-shadow(0 2px 9px rgba(0,0,0,0.45))"
	: "drop-shadow(0 0 22px rgba(110,139,255,0.35))";

/** Liquid glass. light = on a white page; dark = over footage or the slab. */
export const glass = (mode: "light" | "dark"): React.CSSProperties => mode === "light"
	? {
		background: "linear-gradient(135deg, rgba(255,255,255,0.78), rgba(244,247,251,0.52))",
		backdropFilter: "blur(17px) saturate(165%)", WebkitBackdropFilter: "blur(17px) saturate(165%)",
		border: "1px solid rgba(197,205,218,0.75)",
		boxShadow: "inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 1px rgba(10,12,18,0.04), 0 10px 28px rgba(10,12,18,0.10)",
	}
	: {
		background: "linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))",
		backdropFilter: "blur(17px) saturate(165%)", WebkitBackdropFilter: "blur(17px) saturate(165%)",
		border: "1px solid rgba(255,255,255,0.22)",
		boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 1px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.4)",
	};
/** The solid accent glass (one per view): white text on it. */
export const solidGlass = (dark = false): React.CSSProperties => ({
	background: dark ? GRAD.solidDark : GRAD.solid,
	border: `1px solid ${dark ? "rgba(255,255,255,0.25)" : "rgba(46,134,255,0.55)"}`,
	boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -2px 6px rgba(20,30,80,0.25), 0 10px 30px rgba(46,134,255,0.35)",
	backdropFilter: "blur(16px) saturate(170%)", WebkitBackdropFilter: "blur(16px) saturate(170%)",
});
/** Hairline grid frame (r22, 1px gaps in --line) and its cells. */
export const hairline = (dark = false): React.CSSProperties => ({
	border: `1px solid ${dark ? "#191C23" : "#E8ECF3"}`, background: dark ? "#191C23" : "#E8ECF3", borderRadius: 22, overflow: "hidden",
});
export const cell = (dark = false): React.CSSProperties => ({ background: dark ? "#000000" : "#FFFFFF" });
/** Iridescent text (background-clip): the ONE accent word of a screen, italic serif. */
export const iriText = (dark = false): React.CSSProperties => ({
	backgroundImage: dark ? GRAD.iriDark : GRAD.iri, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent",
});

// Footage looks (colour, never B&W by default): named colorCorrection grades. "mono" stays an opt-in for B&W.
export const GRADES = {
	color: { exposure: -0.06, contrast: 1.07, highlights: -0.12, saturation: 0.9 },
	lowkey: { exposure: -0.29, contrast: 1.08, highlights: -0.15, saturation: 0.7 },
} as const;
export type Look = keyof typeof GRADES | "mono" | "none";
export const LOOK: Look = "color";
export const MONO = { lo: 0.06, hi: 0.92, g: 1.05 } as const;
export const MONO_TILES = false;

// Captions: the AGI FilmLine layout (96 px at 1080, one line ≤ 86 % wide, else two balanced lines), the AGI text
// shadows, and the soft dark scrim behind lines on footage.
export const CAPTION = { size: 96, quoteSize: 92, maxWidth: 0.86, maxLines: 2, y: 0.5, yLow: 0.82, yPaper: 0.88, scrim: 0.42 } as const;
export const LIGHT = false; // true skips the dot screen, grain and halftone (fast drafts)
