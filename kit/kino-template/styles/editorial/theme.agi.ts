// Theme "agi" for the editorial pack: the AGI money reel's own look (Kino t_w4l968bN), kept as an opt-in reference
// (kino.json "theme": "agi"). Same exports as theme.humbl.ts. Footage still defaults to colour (the user's call).
import type React from "react";
import { Easing } from "remotion";

export const THEME = "agi" as const;
const CAPTION_INK = "#F2F2F0";

export const C = {
	bg: "#F4F3EF", bg2: "#E6E5E1", ink: "#161616", mut: "#5C5C5C", dim: "#8E8E8E", line: "#E4E4E2", line2: "#BDBDBD",
	accent: "#E3161D", accentDark: "#E3161D", accentInk: "#FFFFFF",
	panel: "#050505", panelInk: "#F2F2F0", panelMut: "#9A9A9A",
	caption: CAPTION_INK, captionSerif: CAPTION_INK,
	inkSoft: "#8E8E8E", paper: "#F4F3EF",
	punch: "#E3161D", punchDark: "#E3161D", strike: "#E3161D",
	film: "#F2F2F0", shadow: "rgba(0,0,0,0.24)", marker: "#FFD21F", chipInk: "#111111",
} as const;

export const GRAD = {
	iri: "linear-gradient(90deg,#161616,#161616)", iriDark: "linear-gradient(90deg,#F2F2F0,#F2F2F0)",
	solid: "linear-gradient(90deg, rgba(214,214,212,0.95), rgba(236,236,234,0.6) 70%, rgba(244,243,239,0))",
	solidDark: "linear-gradient(90deg, rgba(214,214,212,0.95), rgba(236,236,234,0.6) 70%, rgba(244,243,239,0))",
	glow: "0 0 30px rgba(255,255,255,0.55)", glowDark: "0 0 30px rgba(255,255,255,0.55)",
	slabGlow: "none", dot: "#161616",
} as const;

export const CAPTION_FONTS: "humbl" | "agi" = "agi";
export const ROLE = {
	sans: "InterTight", sansWeight: 400,
	serif: "InstrumentSerif",
	display: "InterTight", displayWeight: 500, displayTrack: "-0.035em", displayLine: 1.02,
	label: "IBMPlexMono", labelWeight: 500, labelTrack: "0.08em", labelCaps: true,
	quote: "Newsreader",
} as const;

const OUT = Easing.out(Easing.cubic);
export const EASE = { reveal: OUT, snap: OUT } as const;
export const T = { wordIn: 5, captionIn: 4, punchIn: 4, lead: 1, rise: 22, captionRise: 18, blur: 6 } as const;
export const R = { card: 0, pill: 0, chip: 0 } as const;
export const ACCENT: "pill" | "color" | "iri" = "color";
export const KEYWORD: "iri" | "solid" = "solid";
export const PUNCH_STYLE: "serif" | "archivo" = "archivo";
export const CAPTION_STYLE: "strip" | "lightstrip" | "scrim" = "scrim";
export const strip = (): React.CSSProperties => ({});
export const iriGlow = () => "none";

const greyBlock: React.CSSProperties = { background: "linear-gradient(90deg, rgba(190,190,188,0.72), rgba(222,222,220,0.3))" };
export const glass = (mode: "light" | "dark"): React.CSSProperties => mode === "light" ? greyBlock : { background: "rgba(244,243,239,0.92)" };
export const solidGlass = (): React.CSSProperties => greyBlock;
export const hairline = (): React.CSSProperties => ({ background: "transparent" });
export const cell = (): React.CSSProperties => ({ background: "#FFFFFF", boxShadow: "14px 18px 34px rgba(0,0,0,0.14)" });
export const iriText = (): React.CSSProperties => ({});

export const GRADES = {
	color: { exposure: -0.06, contrast: 1.07, highlights: -0.12, saturation: 0.9 },
	lowkey: { exposure: -0.29, contrast: 1.08, highlights: -0.15, saturation: 0.7 },
} as const;
export type Look = keyof typeof GRADES | "mono" | "none";
export const LOOK: Look = "color";
export const MONO = { lo: 0.06, hi: 0.92, g: 1.05 } as const;
export const MONO_TILES = false;
export const CAPTION = { size: 96, quoteSize: 92, maxWidth: 0.86, maxLines: 2, y: 0.5, yLow: 0.82, yPaper: 0.88, scrim: 0.42 } as const;
export const LIGHT = false;
