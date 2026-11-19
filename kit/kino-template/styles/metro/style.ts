// Motion pack "metro" (DEFAULT since 2026-11-06): the Metromedia House caption system, ported from the docu-reel engine
// (engine/src/Captions.tsx, fonts.ts, style/packs.ts "metromedia") and its study (docu-reel/metromedia-study/REPORT.md §4,
// skills/docu-reel/STYLE.md "Captions"). The user: "that style and the font style works every time".
//   Type: ONE face, Helvetica Neue Bold look ("TeX Gyre Heros" when installed on the machine, else Arimo Bold from Google
//         Fonts; Kino refuses embedded font data), one weight at every size, tracking −0.025em,
//         stack leading 0.85–0.9. Emphasis by SIZE, not colour: key nouns / names / numbers XL, connective words tiny and
//         tucked above/below. Serif italic (Instrument Serif, soft white glow) only for reflective words / questions;
//         condensed caps (Anton, yellow) only for a pop-culture title.
//   Colour: WHITE with a soft dark shadow on footage; charcoal #3a3a3a on paper / white pages; red #d8141c with glow for
//         ONE enemy / icon name per reel; acid green for money. No blue text anywhere.
//   Motion: a word lands on its onset over 3 frames (opacity, blur 10→0 px, 7 px rise, 105→100 % scale); no exit; the
//         phrase accumulates 2–5 words and re-centres as it grows; the block drifts ~0.6 px/frame with the shot.
//   Footage: colour, muted matte grade, fine grain, vignette.
export const THEME = "metro" as const;

// Size classes, font-size px at 1080 tall (measured on 1080p Metromedia frames: cap ≈ 0.72 × size).
export const SIZE_PX = { S: 42, M: 72, L: 124, XL: 184, XXL: 420 } as const;
export type SizeClass = keyof typeof SIZE_PX;

export const COLOR = {
	white: "#ffffff",
	charcoal: "#3a3a3a",
	black: "#111111",
	red: "#d8141c",
	green: "#52ff3a", // acid green: money
	yellow: "#f5cf1d", // condensed pop-culture title
} as const;
export type TextColor = keyof typeof COLOR;

// ---- Palette switch -------------------------------------------------------------------------------------------------
// The user's three Pantone shades (sampled from their reference: Surf-the-Web type on a Super-Sonic field, a cream
// illustration). PALETTE picks the mapping; components read colours ONLY through PAL (and ink() / shadowFor()).
//   "white"    DEFAULT (the user, 2026-11-06: the Pantone and acid-green options "don't look good"). ALL text white with
//              the soft dark shadow, emphasis purely by SIZE (the Metromedia study's main mode: colour is rare), serif
//              italic glow only for questions; money and the enemy name stay white unless ACCENT_MODE says otherwise.
//              Fields, marker and light pages as "metro".
//   "metro"    the Metromedia study's colour words: white body, charcoal on light pages, acid-green money, red enemy.
//   "pantone1" cream body (soft dark shadow); money AND the enemy name in Super Sonic with a soft glow; Surf the Web as
//              colour-block fields (pivot, number / punch pages, headline-card highlight, Lift-out marker + source bar);
//              Surf the Web as body ink on light (cream) pages.
//   "pantone2" as pantone1, but the enemy name is a KNOCKOUT: cream bold on a tight Surf-the-Web block (slight shadow).
export const PANTONE = {
	superSonic: "#326EE7", // Super Sonic 18-4143 TCX, bright blue
	etherealGreen: "#FAF9E5", // Ethereal Green 11-0609 TCX, cream
	surfTheWeb: "#0C0E84", // Surf the Web 19-3952 TCX, deep ultramarine
} as const;
export type Palette = "white" | "metro" | "pantone1" | "pantone2";
export const PALETTE: Palette = "white";
// The money / enemy moment on the "white" palette (accent_preview.jpg compares them):
//   "none"       white, emphasis by size only; the money number a touch bigger and counting up as it is spoken
//   "yellow"     money in the warm Metromedia yellow #F5CF1D (the study's title yellow); the enemy stays white
//   "red"        the enemy name in muted red #D8141C with a soft glow; money stays white
//   "underline"  money and the enemy: white XL with a thin white bar wiping in under the word (no fill colour)
//   "knockout"   money and the enemy: black text on a tight white bar that slides in under it
//   "label"      a tiny tracked-out caps label above the XL word (kino.json metro.labels: {"6.3": "STOLEN",
//                "North Korea": "THE THIEF"}); the words stay white
export type AccentMode = "none" | "yellow" | "red" | "underline" | "knockout" | "label";
// one mode, or several joined by "+" ("red+label": the enemy in red AND the kickers). build_kino.mjs rewrites this line
// from kino.json "metro": {"accent": "red+label"} for one reel.
export const ACCENT_MODE: string = "none";
const ACC = new Set(ACCENT_MODE.split("+").map((x) => x.trim()) as AccentMode[]);
export const hasAccent = (m: AccentMode) => ACC.has(m);

type Pal = {
	body: string; onPage: string; money: string; enemy: string; enemyMode: "glow" | "knockout"; strike: string;
	field: string; fieldInk: string; page: string; mark: string; markInk: string; bar: string; barInk: string;
	card: string; cardInk: string; cardInkDim: string; shadowBody: string; shadowAccent: (hex: string) => string; shadowPage: string;
};
const rgba = (hex: string, a: number) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const SOFT_DARK = "0 2px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.35)";
const glowOf = (hex: string) => `0 0 22px ${rgba(hex, 0.65)}, 0 2px 8px rgba(0,0,0,0.5), 0 0 2px rgba(0,0,0,0.45)`;
const PALETTES: Record<Palette, Pal> = {
	white: {} as Pal,
	metro: {
		body: COLOR.white, onPage: COLOR.charcoal, money: COLOR.green, enemy: COLOR.red, enemyMode: "glow", strike: COLOR.red,
		field: "#0d0d10", fieldInk: COLOR.white, page: "#f2f2f0", mark: "rgba(247,229,90,0.9)", markInk: "#111111",
		bar: "#0b0b0c", barInk: COLOR.white, card: "#ffffff", cardInk: "#151515", cardInkDim: "rgba(21,21,21,0.55)",
		shadowBody: SOFT_DARK, shadowAccent: (h) => (h === COLOR.red ? "0 0 22px rgba(216,20,28,0.65), 0 2px 6px rgba(0,0,0,0.35)" : SOFT_DARK), shadowPage: "0 2px 6px rgba(0,0,0,0.14)",
	},
	pantone1: {
		body: PANTONE.etherealGreen, onPage: PANTONE.surfTheWeb, money: PANTONE.superSonic, enemy: PANTONE.superSonic, enemyMode: "glow", strike: PANTONE.superSonic,
		field: PANTONE.surfTheWeb, fieldInk: PANTONE.etherealGreen, page: PANTONE.etherealGreen, mark: PANTONE.surfTheWeb, markInk: PANTONE.etherealGreen,
		bar: PANTONE.surfTheWeb, barInk: PANTONE.etherealGreen, card: PANTONE.etherealGreen, cardInk: PANTONE.surfTheWeb, cardInkDim: rgba(PANTONE.surfTheWeb, 0.6),
		shadowBody: SOFT_DARK, shadowAccent: glowOf, shadowPage: "0 2px 6px rgba(12,14,132,0.12)",
	},
	pantone2: {} as Pal,
};
PALETTES.pantone2 = { ...PALETTES.pantone1, enemyMode: "knockout" };
PALETTES.white = {
	...PALETTES.metro,
	money: ACC.has("yellow") ? COLOR.yellow : COLOR.white,
	enemy: ACC.has("red") ? COLOR.red : COLOR.white,
	strike: COLOR.white,
	shadowAccent: (h) => (h === COLOR.red ? "0 0 18px rgba(216,20,28,0.5), 0 2px 8px rgba(0,0,0,0.5), 0 0 2px rgba(0,0,0,0.4)"
		: h === COLOR.yellow ? "0 0 20px rgba(245,207,29,0.35), 0 2px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.4)" : SOFT_DARK),
};
/** money and the enemy name get a thin wiping underline (ACCENT_MODE "underline", white palette only) */
export const UNDERLINE = PALETTE === "white" && ACC.has("underline");
export const KNOCKOUT = PALETTE === "white" && ACC.has("knockout");
export const LABELS = ACC.has("label");
/** the money number is set a touch bigger than the other XL words and counts up (white palette, no colour accent) */
export const MONEY_BOOST = PALETTE === "white" && !ACC.has("yellow") && !ACC.has("knockout") ? 1.12 : 1;
/** the tiny tracked caps (labels, the "label" preset's small words): share of the S size, tracking em */
export const KICKER = { scale: 0.62, track: 0.22 } as const;
export const PAL: Pal = PALETTES[PALETTE];
/** the ink of a semantic caption colour under the active palette (paper = a light page) */
export const ink = (c: TextColor, paper = false): string =>
	c === "white" ? (paper ? PAL.onPage : PAL.body) : c === "charcoal" ? PAL.onPage : c === "red" ? PAL.enemy : c === "green" ? PAL.money : COLOR[c];
/** its text shadow (serif keeps its soft white glow; accents glow in their own colour) */
export const shadowFor = (c: TextColor, paper = false, serif = false): string => {
	if (paper || c === "charcoal" || c === "black") return PAL.shadowPage;
	if (c === "red" || c === "green") return PAL.shadowAccent(ink(c));
	if (c === "yellow") return "0 0 24px rgba(245,207,29,0.45), 0 2px 8px rgba(0,0,0,0.45)";
	return serif ? "0 0 18px rgba(255,255,255,0.3), 0 2px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.35)" : PAL.shadowBody;
};
// the names the generic build uses for colours (C.ink on pages, C.caption / C.captionSerif over footage)
export const C = { ink: PAL.onPage, caption: PAL.body, captionSerif: PAL.body } as const;

export const SHADOW = {
	light: "0 2px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.35)", // white / green ink on footage
	red: "0 0 22px rgba(216,20,28,0.65), 0 2px 6px rgba(0,0,0,0.35)",
	serif: "0 0 18px rgba(255,255,255,0.3), 0 2px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.35)",
	yellow: "0 0 24px rgba(245,207,29,0.45), 0 2px 8px rgba(0,0,0,0.45)",
	dark: "0 2px 6px rgba(0,0,0,0.14)", // charcoal ink on paper
} as const;

export const MARK = { yellow: PAL.mark, tan: "rgba(217,196,154,0.9)" } as const; // yellow = the palette's marker

export const TYPE = {
	tracking: -0.025, // em, the sans at every size
	trackingBig: -0.045, // em, graphic titles / numbers (packs.ts metromedia display)
	leading: 0.88, // stack / multi-line leading
	serifTracking: -0.01,
	gap: 0.26, // em of the word's own size between words
} as const;

export const MOTION = {
	enter: 3, // frames a word takes to land
	blur: 10, // px at the start of the entrance
	rise: 7, // px
	scale: 0.05, // 105 % → 100 %
	drift: 0.6, // px / frame the block drifts with the shot
	slamIn: 4, // frames for a slam (punch) to land from 1.9×
} as const;

export const SAFE = 0.04; // keep text 4 % inside the frame edges
export const SCRIM = 0.35; // soft dark ellipse behind a phrase on footage (not a box)

// Paper / pages (graphics) and cards: the metromedia pack's canvas.
export const PAGE = {
	paper: PAL.page, canvas: PALETTE === "metro" ? "#ece8de" : PAL.page, dark: PAL.field, ink: PAL.onPage, inkDim: PAL.cardInkDim,
	card: { bg: PAL.card, ink: PAL.cardInk, inkDim: PAL.cardInkDim, radius: 22, shadow: "0 18px 40px rgba(0,0,0,0.22)" },
	bar: { bg: PAL.bar, ink: PAL.barInk },
} as const;

// Footage: colour, muted and matte (study §7: saturation ~¼–½ of a saturated reel, lifted blacks, early highlight
// roll-off). Named colorCorrection grades; "mono" (black and white) only on request; "none" for UI / screens.
export const GRADES = {
	color: { exposure: -0.04, contrast: 0.94, highlights: -0.2, saturation: 0.72 }, // the matte documentary look
	lowkey: { exposure: -0.29, contrast: 1.08, highlights: -0.15, saturation: 0.7 },
} as const;
export type Look = keyof typeof GRADES | "mono" | "none";
export const LOOK: Look = "color";
export const MONO = { lo: 0.06, hi: 0.92, g: 1.05 } as const;
export const LIGHT = false; // true skips grain (fast drafts)
