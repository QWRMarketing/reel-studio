import {createContext, useContext} from 'react';
import {Easing} from 'remotion';
import {FAMILY} from '../fonts';
import type {Storyboard} from '../types';

// Style packs: every graphic, card and caption reads its look from the active pack instead of hard-coding it, so one
// storyboard renders in the house look it names (`storyboard.style`). A pack is the measured design language of a
// reference body of work — palette sampled from frames, type from the files the user owns, motion from the cut.
// Add a pack by copying one below; tools/style-learn.py (frames → palette) gives the colours.

export type Pack = {
  id: string;
  /** Caption font preset that belongs to this pack — captions and graphics must share one type system. */
  captions: 'helvetica' | 'sf' | 'xr' | 'edo';
  /** Full-frame graphics background, its dark alternative, and the light page. */
  canvas: string;
  canvasDark: string;
  paper: string;
  /** Text and strokes on the canvas. */
  ink: string;
  inkDim: string;
  line: string;
  /** Text on paper / white cards. */
  inkOnPaper: string;
  /** Semantic accents: up (gains, winner), down (losses, the "before" number), hot (the one word), mark (place / focus), cool. */
  up: string;
  down: string;
  hot: string;
  mark: string;
  cool: string;
  /** Rotation for colour-emphasis words (one per phrase). */
  emphasis: string[];
  map: {water: string; land: string; border: string; borderWidth: number; highlight: string; pin: string};
  card: {bg: string; ink: string; inkDim: string; radius: number; shadow: string};
  /** Headline / receipt bar (white text on black in the XR reel). */
  bar: {bg: string; ink: string; family: string; weight: number};
  type: {
    display: {family: string; weight: number; tracking: number; upper: boolean; lineHeight: number; widthPerChar: number};
    label: {family: string; weight: number; tracking: number; upper: boolean; size: number};
    number: {family: string; weight: number; tracking: number};
  };
  motion: {
    /** Frames for an element to land; stagger between siblings. */
    enter: number;
    stagger: number;
    /** 'pop' = scale overshoot, 'slide' = offset + settle, 'cut' = hard on (the XR reel mostly cuts). */
    entrance: 'pop' | 'slide' | 'cut';
  };
  /** Easing by role, never one curve for everything (study/research/motion-stack_2026-10-22.md §6 rule 1). */
  ease: Ease;
  /** Defaults under `storyboard.captionEase` / `storyboard.finish` (the storyboard's own values win). */
  captionEase?: NonNullable<Storyboard['captionEase']>;
  finish?: NonNullable<Storyboard['finish']>;
  /** Frame the reference is cut in (tools/concept.mjs writes it into the draft storyboard). */
  format?: {width: number; height: number; fps: number};
};

type Ease = {
  /** Things landing. */
  arrive: (x: number) => number;
  /** Things leaving / zooming through: accelerate. */
  exit: (x: number) => number;
  /** Camera moves, colour floods, a split shifting. */
  move: (x: number) => number;
  /** Strokes, arrows, routes, borders drawing on. */
  draw: (x: number) => number;
};
const ROLES: Ease = {
  arrive: Easing.bezier(0.16, 1, 0.3, 1),
  exit: Easing.bezier(0.5, 0, 0.75, 0),
  move: Easing.bezier(0.65, 0, 0.35, 1),
  draw: Easing.bezier(0.645, 0.045, 0.355, 1),
};

/**
 * Metromedia house (study/type boards, STYLE.md): ONE face — Helvetica Neue Bold (TeX Gyre Heros), sentence case,
 * tight tracking — for captions, graphic titles, years, numbers and labels alike ("billion dollars.", "autonomous
 * drones"). Serif italic only for reflective words in captions; condensed caps only for a film-title / punch callout
 * in captions, never on graphics. Paper canvas, charcoal ink, one red.
 */
const metromedia: Pack = {
  id: 'metromedia',
  captions: 'helvetica',
  canvas: '#ece8de',
  canvasDark: '#0d0d10',
  paper: '#f2f2f0',
  ink: '#151515',
  inkDim: 'rgba(21,21,21,0.55)',
  line: '#151515',
  inkOnPaper: '#151515',
  up: '#3ddc84',
  down: '#d8141c',
  hot: '#d8141c',
  mark: '#d8141c',
  cool: '#1f5fd1',
  emphasis: ['#d8141c'],
  map: {water: '#ece8de', land: '#d6d1c4', border: '#f3f1ea', borderWidth: 1.2, highlight: '#d8141c', pin: '#d8141c'},
  card: {bg: '#ffffff', ink: '#151515', inkDim: 'rgba(21,21,21,0.55)', radius: 22, shadow: '0 18px 40px rgba(0,0,0,0.22)'},
  bar: {bg: '#0b0b0c', ink: '#ffffff', family: FAMILY.heros, weight: 700},
  type: {
    display: {family: FAMILY.heros, weight: 700, tracking: -0.045, upper: false, lineHeight: 0.95, widthPerChar: 0.54},
    label: {family: FAMILY.heros, weight: 700, tracking: -0.025, upper: false, size: 40},
    number: {family: FAMILY.heros, weight: 700, tracking: -0.05},
  },
  motion: {enter: 6, stagger: 4, entrance: 'pop'},
  ease: ROLES,
};

/**
 * The user's XR reel (study/xr): cobalt canvas #0056B6, Akira Expanded caps for everything (giant knock-out words,
 * stacked left-aligned headlines, small tracked captions low-centre), flat green continents with the subject country
 * in orange, primary-colour emphasis words (yellow / neon green / red / electric blue), money counting red → green,
 * white rounded chart cards on footage, headline receipts as white text on a black bar. Mostly hard cuts.
 */
const xr: Pack = {
  id: 'xr',
  captions: 'xr',
  canvas: '#0056b6',
  canvasDark: '#05070c',
  paper: '#ffffff',
  ink: '#ffffff',
  inkDim: 'rgba(255,255,255,0.72)',
  line: '#ffffff',
  inkOnPaper: '#0b0b0c',
  up: '#3cfe06',
  down: '#e40002',
  hot: '#f8fb06',
  mark: '#e2661c',
  cool: '#0a7df7',
  emphasis: ['#f8fb06', '#3cfe06', '#e40002', '#0a7df7'],
  map: {water: '#0056b6', land: '#3ab231', border: '#3ab231', borderWidth: 0.6, highlight: '#e2661c', pin: '#f8fb06'},
  card: {bg: '#ffffff', ink: '#0b0b0c', inkDim: 'rgba(11,11,12,0.5)', radius: 28, shadow: '0 24px 60px rgba(0,0,0,0.35)'},
  bar: {bg: '#0b0b0c', ink: '#ffffff', family: FAMILY.heros, weight: 700},
  type: {
    display: {family: FAMILY.akira, weight: 900, tracking: 0, upper: true, lineHeight: 0.92, widthPerChar: 0.86},
    label: {family: FAMILY.akira, weight: 900, tracking: 0.04, upper: true, size: 30},
    number: {family: FAMILY.akira, weight: 900, tracking: -0.01},
  },
  motion: {enter: 4, stagger: 3, entrance: 'cut'},
  ease: ROLES,
};

/**
 * @edo.growth "case file" (study/edo, Oct 2026 4:3 reels, PayPal Mafia 627k): 1440×1080 at 30 fps, real footage and film
 * clips under a dark matte grade. Type is two faces only: small subtitle captions in SF Pro Text Medium (Inter 500),
 * centred mid-frame, words fading up in place, ONE key word per line in a white box with black ink; everything big —
 * money, years, titles, "said no" — in Helvetica Neue Regular (Heros 400) over a dimmed plate, numbers counting up with
 * a small italic unit. Black slates carry the small caption alone ("And this is where it gets crazy"). Receipts are
 * full-frame pages with a heavy vignette and black-box (inverted) highlights. No colour accents: white, black, grey.
 */
const edo: Pack = {
  id: 'edo',
  captions: 'edo',
  canvas: '#0a0a0b',
  canvasDark: '#0a0a0b',
  paper: '#d9d9d7',
  ink: '#ffffff',
  inkDim: 'rgba(255,255,255,0.6)',
  line: '#ffffff',
  inkOnPaper: '#0b0b0c',
  up: '#ffffff',
  down: '#ffffff',
  hot: '#ffffff',
  mark: '#0b0b0c',
  cool: '#ffffff',
  emphasis: ['#ffffff'],
  map: {water: '#0a0a0b', land: '#2a2a2c', border: '#3a3a3d', borderWidth: 0.8, highlight: '#ffffff', pin: '#ffffff'},
  card: {bg: '#ffffff', ink: '#0b0b0c', inkDim: 'rgba(11,11,12,0.55)', radius: 4, shadow: '0 24px 60px rgba(0,0,0,0.45)'},
  bar: {bg: '#0b0b0c', ink: '#ffffff', family: FAMILY.heros, weight: 700},
  type: {
    display: {family: FAMILY.heros, weight: 400, tracking: -0.02, upper: false, lineHeight: 1, widthPerChar: 0.55},
    label: {family: FAMILY.inter, weight: 500, tracking: -0.005, upper: false, size: 40},
    number: {family: FAMILY.heros, weight: 400, tracking: -0.02},
  },
  motion: {enter: 3, stagger: 3, entrance: 'cut'},
  ease: ROLES,
  captionEase: {enter: 3, exit: 0, drift: 0, blur: false, shadow: true, reflow: false},
  // Low-key: luma p10/p50/p90 ≈ 7–16 / 36–64 / 100–130 on the refs (Metromedia 19 / 82 / 180), chroma ≈ 7.4.
  finish: {grain: 0.06, vignette: 0.32, saturation: 0.7, lift: 6, ceiling: 222, gain: 0.82},
  format: {width: 1440, height: 1080, fps: 30},
};

export const PACKS: Record<string, Pack> = {metromedia, xr, edo};
export const packFor = (id?: string): Pack => PACKS[id ?? 'metromedia'] ?? metromedia;

export const PackContext = createContext<Pack>(metromedia);
export const usePack = () => useContext(PackContext);
