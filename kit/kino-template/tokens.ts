// THE type tokens for the whole Fei-Fei Li cut: every face, weight, tracking, colour and base size used by the
// captions (/captions/MinimalCaptions.tsx), the edo kit (/edo/kit.tsx) and the FX scenes (/fx/*.tsx).
// Components read only from here and fit big type to its box (fitSize), so a restyle (e.g. Metromedia) is a swap
// of this one file: a wider or bolder face shrinks into the same box instead of overflowing the frame or her.
// Caption positions are not type: they live per phrase in the captions JSON (segment.style / segment.jumps).
import React, { useLayoutEffect, useRef, useState } from "react";
import { useDelayRender } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadSerif } from "@remotion/google-fonts/Newsreader";

// ---- Faces --------------------------------------------------------------------------------------------------
// Swap a face here. A webfont must also be pushed into FONT_LOADS so nothing measures text before it arrives.
const inter = loadFont("normal", { weights: ["400", "500"], subsets: ["latin"] });
const interItalic = loadFont("italic", { weights: ["400"], subsets: ["latin"] });
// Editorial serif for receipts re-set as text (the Lift-out look): reads as "this is from a publication", not from us.
const serif = loadSerif("normal", { weights: ["400", "500"], subsets: ["latin"] });
const serifItalic = loadSerif("italic", { weights: ["400", "500"], subsets: ["latin"] });
const DISPLAY_FACE = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const TEXT_FACE = inter.fontFamily;
const SERIF_FACE = serif.fontFamily;
const FONT_LOADS: (() => Promise<unknown>)[] = [() => inter.waitUntilDone(), () => interItalic.waitUntilDone(),
  () => serif.waitUntilDone(), () => serifItalic.waitUntilDone()];

// ---- Roles --------------------------------------------------------------------------------------------------
export type TextRole = {
  fontFamily: string;
  fontWeight: number;
  size: number; // base size in px at 1440x1080; fitted text never grows past it
  letterSpacing: number; // tracking, em
  lineHeight: number;
  color: string;
  stroke?: number; // hairline outline in em; thickens a regular cut (edo's Helvetica Neue Medium look, never bold)
  fontStyle?: "normal" | "italic";
  caps?: boolean; // set the text in capitals
  textShadow?: string;
  numeric?: "tabular-nums" | "normal"; // figure style for counts and years
  trackFrom?: number; // tracking the word starts at before it settles, em (name reveal only)
};

// FX-scene big type: the Helvetica Neue Medium look.
const display: Omit<TextRole, "size"> = {
  fontFamily: DISPLAY_FACE,
  fontWeight: 400,
  letterSpacing: -0.02,
  lineHeight: 0.9,
  color: "#FFFFFF",
  stroke: 0.011,
  caps: true,
};
// Small type: white Inter Medium.
const text: Omit<TextRole, "size"> = {
  fontFamily: TEXT_FACE,
  fontWeight: 500,
  letterSpacing: 0,
  lineHeight: 1.22,
  color: "#FFFFFF",
};
// edo kit big type over dimmed footage: white Inter Medium, tight.
const big: Omit<TextRole, "size"> = {
  ...text,
  lineHeight: 1,
  textShadow: "0 3px 24px rgba(0,0,0,0.35)",
};

type Roles =
  | "subtitle" | "name" | "title" | "count" | "countUnit" | "label"
  | "stat" | "statUnit" | "year" | "coined" | "wordmark"
  | "liftout" | "liftoutKey" | "chip";
export const TYPE: Record<Roles, TextRole> = {
  // Captions over the whole cut (and any FX-scene subtitle)
  subtitle: { ...text, size: 52, letterSpacing: -0.005, textShadow: "0 1px 3px rgba(0,0,0,0.75), 0 0 12px rgba(0,0,0,0.4)" },
  // FeiFeiReveal: "FEI-FEI LI" behind her head
  name: { ...display, size: 300, color: "rgba(242,242,242,0.94)", trackFrom: 0.1, letterSpacing: 0.01 },
  // ExamTitle: "SHE" "BUILT" / "THE" "EXAM" split around her
  title: { ...display, size: 196, color: "rgba(242,242,242,0.95)" },
  // TenPoints: "+10"
  count: { ...display, size: 156, caps: false },
  // TenPoints: "points" after the count
  countUnit: { ...display, size: 42, fontStyle: "italic", stroke: 0.02, letterSpacing: 0, caps: false },
  // TenPoints: "AlexNet" chart label
  label: { ...text, size: 25, lineHeight: 1 },
  // Kit Stat: "$8.2" money count
  stat: { ...big, size: 160, letterSpacing: -0.035, textShadow: "0 2px 18px rgba(0,0,0,0.35)", numeric: "tabular-nums" },
  // Kit Stat: "billion" after the count
  statUnit: { ...big, size: 67, fontWeight: 400, fontStyle: "italic", letterSpacing: -0.01, textShadow: "0 2px 18px rgba(0,0,0,0.35)" },
  // Kit YearStamp: "2007", "2009", "2012"
  year: { ...big, size: 250, letterSpacing: -0.04, numeric: "tabular-nums" },
  // Kit CoinedTitle: caps titles over an anchor
  coined: { ...big, size: 150, lineHeight: 0.98, letterSpacing: 0.005, textShadow: "0 3px 24px rgba(0,0,0,0.4)", caps: true },
  // Kit WhiteMark: company names as type ("AMD", "World Labs")
  wordmark: { ...big, size: 170, letterSpacing: -0.03 },
  // Receipt Lift-out: the article's sentence re-set big (fitted to LIFTOUT.maxLines; never above this size)
  liftout: { fontFamily: SERIF_FACE, fontWeight: 400, size: 66, letterSpacing: -0.012, lineHeight: 1.18, color: "#F2F2F2",
    textShadow: "0 2px 20px rgba(0,0,0,0.45)" },
  // Receipt Lift-out: the key phrase (italic, dark ink on the marker)
  liftoutKey: { fontFamily: SERIF_FACE, fontWeight: 500, fontStyle: "italic", size: 66, letterSpacing: -0.012, lineHeight: 1.18,
    color: "#111111" },
  // Source chip under receipts: outlet · date
  chip: { fontFamily: TEXT_FACE, fontWeight: 500, size: 30, letterSpacing: 0.005, lineHeight: 1, color: "#EDEDED" },
};

// Receipt Lift-out layout + motion (frames at 30 fps). MARKER is the highlighter colour behind the key phrase.
export const LIFTOUT = {
  column: 0.72, // text column, share of frame width
  maxLines: 5, // the sentence shrinks to fit this many lines before it gets smaller than minSize
  minSize: 40,
  marker: "#FFD21F",
  markerPad: { x: 0.08, top: 0.06, bottom: 0.1 }, // em of the text size
  markerSpace: 0.26, // em: the marker also covers the space between key words (one continuous stroke)
  dimTo: 0.26, // page brightness after it falls back
  blurTo: 16, // px of blur on the page
  pageHold: 6, // frames the real page is shown sharp before it falls back
  fall: 8, // frames for blur + darken
  wordStep: 2, // frames between words appearing
  wordFade: 5,
  sweep: 5, // frames for the marker to cross one word
  chipIn: 6,
};
export const CHIP = { fill: "rgba(14,14,14,0.92)", padX: 22, padY: 12, radius: 6, border: "1px solid rgba(255,255,255,0.08)" };

// Caption column: phrases wrap inside this share of the frame width.
export const CAPTION_COLUMN = 0.42;
// Subtitle key phrase: square #F2F2F2 box, black ink. Pads in em of the subtitle size.
export const KEY = { ink: "#000000", fill: "#F2F2F2", padX: 0.15, padTop: 0.04, padBottom: 0.04, radius: 1 };
// Dark pill behind subtitles on bright plates. Captions lay it word by word as `solid` at `alpha` so overlaps stay even.
const PILL_RGB = "10,10,10";
const PILL_ALPHA = 0.72;
export const PILL = { fill: `rgba(${PILL_RGB},${PILL_ALPHA})`, solid: `rgb(${PILL_RGB})`, alpha: PILL_ALPHA, padX: 26, padTop: 10, padBottom: 14, radius: 18, maxWidth: 0.5 }; // maxWidth: of the frame
// "AlexNet" label box on the chart.
export const LABEL_BOX = { fill: "#000000", padX: 0.2 };
// Subtitles wrap to at most this many lines before they shrink.
export const SUBTITLE_MAX_LINES = 2;
// Gap between a count and its unit, em of the count.
export const COUNT_GAP = 0.1;
// Share of the frame width big kit type may fill (Stat, YearStamp, CoinedTitle, WhiteMark).
export const BIG_MAX_WIDTH = 0.84;

// ---- Helpers ------------------------------------------------------------------------------------------------
export const cased = (role: TextRole, s: string) => (role.caps ? s.toUpperCase() : s);

export const typeStyle = (role: TextRole, fontSize: number, letterSpacing = role.letterSpacing): React.CSSProperties => ({
  fontFamily: role.fontFamily,
  fontWeight: role.fontWeight,
  fontStyle: role.fontStyle ?? "normal",
  fontSize,
  letterSpacing: `${letterSpacing}em`,
  lineHeight: role.lineHeight,
  color: role.color,
  WebkitTextStroke: role.stroke ? `${role.stroke}em currentColor` : undefined,
  textShadow: role.textShadow,
  fontVariantNumeric: role.numeric,
});

// Width of one em of `s` set in `role`, including tracking (after every character) and the stroke overhang.
// Only call after useTypeReady() is true: measureText caches, so a fallback-font measurement would stick.
export const emWidth = (role: TextRole, s: string, letterSpacing = role.letterSpacing) => {
  const t = cased(role, s);
  const { width } = measureText({
    text: t,
    fontFamily: role.fontFamily,
    fontSize: 100,
    fontWeight: String(role.fontWeight),
    ...(role.numeric ? { fontVariantNumeric: role.numeric } : {}),
  });
  return width / 100 + letterSpacing * [...t].length + (role.stroke ?? 0);
};

// Largest size (never above role.size, or `max`) at which `s` fits within `withinWidth` px.
export const fitSize = (role: TextRole, s: string, withinWidth: number, max = role.size) =>
  Math.min(max, withinWidth / emWidth(role, s));

// ---- Font readiness -----------------------------------------------------------------------------------------
let loaded = false;
let loading: Promise<void> | null = null;
const loadAll = () => {
  if (!loading) loading = Promise.all(FONT_LOADS.map((load) => load())).then(() => void (loaded = true));
  return loading;
};

// Holds the frame until every face in FONT_LOADS is ready; text that is measured renders only once this is true.
export const useTypeReady = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const pending = useRef<number | null>(null);
  const [ready, setReady] = useState(loaded);

  useLayoutEffect(() => {
    if (loaded) {
      setReady(true);
      return;
    }
    const handle = delayRender("Loading type");
    pending.current = handle;
    let cancelled = false;
    loadAll()
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((error) => {
        if (!cancelled) cancelRender(error);
      });
    return () => {
      cancelled = true;
      if (pending.current === handle) {
        continueRender(handle);
        pending.current = null;
      }
    };
  }, [delayRender, continueRender, cancelRender]);

  // Release only after React has committed the fitted text.
  useLayoutEffect(() => {
    if (ready && pending.current !== null) {
      continueRender(pending.current);
      pending.current = null;
    }
  }, [ready, continueRender]);

  return ready;
};
