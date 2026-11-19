import React, {useEffect, useId, useState} from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  Img,
  interpolate,
  interpolateColors,
  random,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {fontsReady} from '../fonts';
import {gradeFilter, Vignette} from '../fx/Finish';
import {SubframeBlur} from '../fx/Transition';
import {useKit} from '../kit';
import {MediaView} from '../Media';
import {usePack} from '../style/packs';
import type {Card, Media} from '../types';

// Motion-style shots: the first engine components for the styles in templates/motion_styles.json (archival-crt-film,
// street-poster-slam, inside-the-period, desktop-camera-glide, axis-timeline; print-halftone-labels lives in
// fx/Print.tsx). Every move is a function of the frame (interpolate / spring / random(seed)) and takes its type, colour
// and ease roles from the active style pack. Kit textures come from the project's kit copy (src/kit.ts).
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Dur = {durationFrames: number};

// ---------- measured type ----------
let fontsDone = false;
fontsReady.then(() => {
  fontsDone = true;
});
/** Layouts that place things by measured text (the period, the strike) wait for the pack faces, then re-render. */
const useFontsReady = () => {
  const [ready, setReady] = useState(fontsDone);
  const [handle] = useState(() => (fontsDone ? null : delayRender('Measuring pack type')));
  useEffect(() => {
    if (handle === null) return;
    fontsReady.then(() => {
      setReady(true);
      continueRender(handle);
    });
  }, [handle]);
  return ready;
};
let ctx: CanvasRenderingContext2D | null = null;
/** Advance width of `text` in px, CSS letter-spacing included (it follows every character). */
const textWidth = (text: string, px: number, family: string, weight: number, trackingEm: number) => {
  ctx ??= document.createElement('canvas').getContext('2d');
  if (!ctx) return text.length * px * 0.55;
  ctx.font = `${weight} ${px}px ${family}`;
  return ctx.measureText(text).width + trackingEm * px * text.length;
};
const useDisplayType = () => {
  useFontsReady();
  const d = usePack().type.display;
  const up = (s: string) => (d.upper ? s.toUpperCase() : s);
  const width = (s: string, px: number) => textWidth(s, px, d.family, d.weight, d.tracking);
  const svgText = (px: number): React.SVGProps<SVGTextElement> => ({
    fontFamily: d.family,
    fontWeight: d.weight,
    fontSize: px,
    style: {letterSpacing: `${d.tracking * px}px`, whiteSpace: 'pre'},
  });
  return {d, up, width, svgText};
};

const isLight = (hex: string) => {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16);
  return 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 150;
};
const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

// ---------- archival-crt-film ----------
/**
 * Archival film on a glowing CRT in a dark room. The tube powers on (a bright line opens into the picture), the camera
 * pushes in, the film cuts hard between reels. B&W with warm lifted blacks, halation on bright edges, a per-frame
 * flicker, scan lines and the kit's rounded tube mask. Grain is the finish's, added once over everything.
 */
export const CrtShot: React.FC<{reels: {media: Media; at: number}[]; push?: [number, number]; powerOn?: number; color?: boolean; warm?: number} & Dur> = ({
  reels,
  push = [0.84, 0.95],
  powerOn,
  color,
  warm = 0.75,
  durationFrames,
}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const p = usePack();
  const kit = useKit();
  const s = push[0] + (push[1] - push[0]) * p.ease.move(interpolate(f, [0, Math.max(1, durationFrames - 1)], [0, 1], clamp));
  const tw = W * s;
  const th = H * s;
  const cy = H * 0.44;
  const onF = powerOn === undefined ? -1 : Math.round(powerOn * fps);
  const lit = f >= onF;
  const on = powerOn === undefined ? 1 : interpolate(f, [onF, onF + 4], [0, 1], clamp);
  const flicker = 1 + (random(`crt-flicker-${f}`) - 0.5) * 0.07;
  const sorted = [...reels].sort((a, b) => a.at - b.at);
  // Channel change: for 3 frames after each hard cut the picture rolls down and flares, then locks.
  const since = Math.min(Infinity, ...sorted.slice(1).map((r) => f - Math.round(r.at * fps)).filter((d) => d >= 0));
  const roll = since < 3 ? [0.1, 0.035, 0.01][since] : 0;
  const film = (filter: string, key: string) =>
    sorted.map((r, i) => {
      const from = Math.round(r.at * fps);
      const to = i + 1 < sorted.length ? Math.round(sorted[i + 1].at * fps) : durationFrames;
      return (
        <Sequence key={`${key}${i}`} from={from} durationInFrames={Math.max(1, to - from)} layout="none">
          <AbsoluteFill style={{filter}}>
            <MediaView media={r.media} camera={{scale: [1.03, 1.0]}} durationFrames={Math.max(1, to - from)} />
          </AbsoluteFill>
        </Sequence>
      );
    });
  const bright = (1 + roll * 3) * flicker;
  const tone = color ? `contrast(1.05) brightness(${bright})` : `grayscale(1) sepia(${0.75 * warm}) contrast(1.12) brightness(${1.04 * bright})`;
  const lift = `rgb(${Math.round(84 * warm)},${Math.round(46 * warm)},${Math.round(18 * warm)})`;
  const bandY = ((f * 2.4) % 140) - 20;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, #1e1712 0%, #0e0b09 55%, #060505 100%)'}}>
      {/* The tube's light spilling into the room. */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse ${tw * 0.75}px ${th * 0.8}px at 50% ${(cy / H) * 100}%, rgba(255,176,110,${0.12 * on * flicker}) 0%, rgba(255,176,110,0) 100%)`}} />
      <div
        style={{
          position: 'absolute',
          left: W / 2 - tw / 2,
          top: cy - th / 2,
          width: tw,
          height: th,
          borderRadius: tw * 0.035,
          overflow: 'hidden',
          background: '#070706',
          boxShadow: `0 0 0 ${tw * 0.012}px #0b0908, 0 ${th * 0.04}px ${th * 0.12}px rgba(0,0,0,0.65)`,
        }}
      >
        {lit ? (
          <AbsoluteFill style={{transform: `scaleY(${Math.max(0.008, on ** 1.6)}) translateY(${roll * 100}%)`, filter: on < 1 ? `brightness(${1 + 2.5 * (1 - on)})` : undefined}}>
            {film(tone, 'f')}
            <AbsoluteFill style={{background: lift, mixBlendMode: 'screen'}} />
            {/* Halation: only the bright edges bloom, warm. */}
            <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.34}}>
              {film(`grayscale(1) sepia(1) saturate(2.2) contrast(1.7) brightness(1.15) blur(${tw * 0.006}px)`, 'h')}
            </AbsoluteFill>
          </AbsoluteFill>
        ) : null}
        <AbsoluteFill style={{backgroundImage: `url(${kit('textures/scanlines.png')})`, backgroundSize: '144px 144px', opacity: 0.85}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: `${bandY}%`, height: '14%', background: 'linear-gradient(180deg, rgba(255,240,220,0) 0%, rgba(255,240,220,0.05) 50%, rgba(255,240,220,0) 100%)'}} />
        <AbsoluteFill style={{background: 'linear-gradient(160deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 38%)'}} />
        <Img src={kit('overlays/crt-mask.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- street-poster-slam ----------
const GLYPHS = 'ABCDEFGHJKLMNOPRSTUVWXYZ0123456789';
const scramble = (text: string, seed: string) =>
  [...text]
    .map((ch, i) => {
      if (ch === ' ') return ch;
      const g = GLYPHS[Math.floor(random(`${seed}-${i}`) * GLYPHS.length)];
      return ch === ch.toLowerCase() ? g.toLowerCase() : g;
    })
    .join('');

/**
 * Street-poster bumper. The line slams in on black (spring overshoot, a smear of three ghosts, glyphs scrambling until
 * the hit on frame 4), a pack.hot strike draws across `strike.word` with a 1.00 → 1.06 punch-in, the answer is revealed
 * through the line's own letters (they open as windows, fatten and zoom through), and the strike slides down to
 * underline the answer's hot word. Misregistration (pack.hot + white offsets) only on the impact frames.
 */
export const SlamShot: React.FC<
  {line: string; at?: number; strike?: {at: number; word?: string}; answer?: {text: string; at: number; hot?: string; bg?: 'canvas' | 'hot' | 'black'}} & Dur
> = ({line, at = 0, strike, answer}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const p = usePack();
  const {up, width, svgText} = useDisplayType();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tr = p.type.display.tracking;
  const L = up(line);
  const px = Math.min(220, (W * 0.86) / Math.max(1, width(L, 1)));
  const x0 = (W - width(L, px) + tr * px) / 2;
  const base = H * 0.5 + px * 0.34;
  // Strike geometry (the word's ink box, trailing tracking removed).
  const sw = strike?.word ? up(strike.word) : L;
  const si = Math.max(0, L.indexOf(sw));
  const sx = x0 + width(L.slice(0, si), px);
  const sW = width(sw, px) - tr * px;
  const sy = base - px * 0.36;
  const sh = px * 0.1;
  // Entry at `at`: spring scale 1.55 → 1 (overshoots below 1), glyphs scramble until the hit.
  const la = Math.round(at * fps);
  const lf = f - la;
  const HIT = 4;
  const scaleAt = (fr: number) => (fr < 0 ? 1.55 : 1.55 - 0.55 * spring({frame: fr, fps, config: {damping: 14, stiffness: 320, mass: 0.6}}));
  const shown = lf < HIT ? scramble(L, `slam-${uid}-${f}`) : L;
  const sa = strike ? Math.round(strike.at * fps) : Infinity;
  const drawK = p.ease.draw(interpolate(f, [sa, sa + 4], [0, 1], clamp));
  const punch = 1 + 0.06 * p.ease.move(interpolate(f, [sa, sa + 4], [0, 1], clamp));
  const aa = answer ? Math.round(answer.at * fps) : Infinity;
  const WINDOW = 6;
  const OPEN = aa + WINDOW + 5;
  const impact = lf === HIT || lf === HIT + 1 || f === sa + 3 || f === sa + 4 || f === OPEN;
  const cx = W / 2;
  const cy = H / 2;
  const around = (s: number, ox = cx, oy = cy) => `translate(${ox} ${oy}) scale(${s}) translate(${-ox} ${-oy})`;
  // Answer layout.
  const A = answer ? up(answer.text) : '';
  const apx = answer ? Math.min(170, (W * 0.8) / Math.max(1, width(A, 1))) : 0;
  const ax0 = (W - width(A, apx) + tr * apx) / 2;
  const abase = H * 0.5 + apx * 0.34;
  const hot = answer?.hot ? up(answer.hot) : '';
  const hi = hot ? A.indexOf(hot) : -1;
  const ux = hi >= 0 ? ax0 + width(A.slice(0, hi), apx) : ax0;
  const uW = hi >= 0 ? width(hot, apx) - tr * apx : width(A, apx) - tr * apx;
  const uy = abase + apx * 0.15;
  const uh = apx * 0.08;
  const bgKind = answer?.bg ?? 'canvas';
  const aBg = bgKind === 'hot' ? p.hot : bgKind === 'black' ? '#000' : p.canvas;
  const aInk = bgKind === 'canvas' ? p.ink : '#ffffff';
  const aHot = bgKind === 'hot' ? p.canvasDark : p.hot;
  // Mask: the line's letters open as windows (1 → 1.2), then fatten and zoom through (→ ×9) around the strike.
  const win = interpolate(f, [aa, aa + WINDOW], [1, 1.2], clamp);
  const zk = interpolate(f, [aa + WINDOW, OPEN], [0, 1], clamp) ** 2;
  const mScale = win + (9 - win) * zk;
  const mStroke = px * 0.5 * zk;
  const zx = sx + sW / 2;
  const zy = sy;
  // The strike becomes the answer's underline.
  const m = p.ease.move(interpolate(f, [OPEN, OPEN + Math.round(0.32 * fps)], [0, 1], clamp));
  const bar = {x: sx + (ux - sx) * m, y: sy - sh / 2 + (uy - (sy - sh / 2)) * m, w: sW * drawK + (uW - sW * drawK) * m, h: sh + (uh - sh) * m};
  const barFill = bgKind === 'hot' ? interpolateColors(m, [0, 1], [p.hot, p.canvasDark]) : p.hot;
  const lineText = (fill: string, s: number, dx = 0, opacity = 1, key = 'l') => (
    <text key={key} x={x0 + dx} y={base} fill={fill} opacity={opacity} transform={around(s)} {...svgText(px)}>
      {shown}
    </text>
  );
  const answerLayer = answer ? (
    <g>
      <rect width={W} height={H} fill={aBg} />
      <text x={ax0} y={abase} fill={aInk} {...svgText(apx)}>
        {hi >= 0 ? (
          <>
            <tspan>{A.slice(0, hi)}</tspan>
            <tspan fill={aHot}>{hot}</tspan>
            <tspan>{A.slice(hi + hot.length)}</tspan>
          </>
        ) : (
          A
        )}
      </text>
    </g>
  ) : null;
  return (
    <AbsoluteFill style={{background: p.canvasDark}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <mask id={`slam-m-${uid}`} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect width={W} height={H} fill="#000" />
            <text x={x0} y={base} fill="#fff" stroke="#fff" strokeWidth={mStroke} strokeLinejoin="round" transform={around(mScale, zx, zy)} {...svgText(px)}>
              {L}
            </text>
          </mask>
        </defs>
        <g transform={around(punch)}>
          {/* Once the reveal starts the letters are windows: only their mask is left of the line. */}
          {lf >= 0 && f < aa ? (
            <g>
              {lf < HIT + 2 ? [1, 2, 3].map((g) => lineText('#ffffff', scaleAt(lf - g), 0, [0, 0.32, 0.18, 0.08][g], `ghost${g}`)) : null}
              {impact ? lineText(p.hot, scaleAt(lf), -5, 0.9, 'mr') : null}
              {impact ? lineText('#ffffff', scaleAt(lf), 4, 0.55, 'mw') : null}
              {lineText('#ffffff', scaleAt(lf))}
            </g>
          ) : null}
          {answerLayer && f >= aa ? f < OPEN ? <g mask={`url(#slam-m-${uid})`}>{answerLayer}</g> : answerLayer : null}
          {f >= sa ? <rect x={bar.x} y={bar.y} width={Math.max(0, bar.w)} height={bar.h} fill={barFill} /> : null}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------- inside-the-period ----------
const IRIS = Easing.bezier(0.45, 0, 0.15, 1);

/**
 * The film inside the period. Side A fills the frame with its line in the pack face; the period is a drawn dot that
 * opens like an iris (radius eased by area, centre gliding off the text) onto side B, aligned to the frame. B's line
 * rolls up through one mask line inside the iris and grows with it; at `floodAt` the iris takes the whole frame.
 */
export const PeriodShot: React.FC<
  {a: Media; b: Media; line: string; words?: number[]; bLine?: string; openAt: number; openTo?: number; floodAt?: number; glide?: number; y?: number} & Dur
> = ({a, b, line, words, bLine, openAt, openTo = 0.3, floodAt, glide = 0.8, y = 0.5, durationFrames}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const p = usePack();
  const {up, width, svgText} = useDisplayType();
  const tr = p.type.display.tracking;
  const parts = up(line.replace(/\.\s*$/, '')).split(/\s+/);
  const text = parts.join(' ');
  const px = Math.min(130, (W * 0.6) / Math.max(1, width(text, 1)));
  const R = openTo * H;
  const dot = px * 0.2;
  const tW = width(text, px) - tr * px;
  const gap = px * 0.07;
  const x0 = (W - (tW + gap + 2 * R)) / 2;
  const base = y * H + px * 0.34;
  const dotX = x0 + tW + gap + dot / 2;
  const dotY = base - dot / 2;
  const onset = (i: number) => Math.round((words?.[i] ?? 0) * fps);
  const g = Math.max(1, Math.round(glide * fps));
  const oa = Math.round(openAt * fps);
  const kOpen = IRIS(interpolate(f, [oa, oa + g], [0, 1], clamp));
  const r0 = dot / 2;
  const rOpen = Math.sqrt(r0 * r0 + (R * R - r0 * r0) * kOpen);
  // The iris grows out of the period: its left edge stays on the dot's, so it never covers the words.
  const ocx = dotX - r0 + rOpen;
  const ocy = dotY + (base - px * 0.36 - dotY) * kOpen;
  const fa = floodAt === undefined ? Infinity : Math.round(floodAt * fps);
  const kFlood = IRIS(interpolate(f, [fa, fa + g], [0, 1], clamp));
  const rMax = Math.hypot(W, H);
  const r = Math.sqrt(rOpen * rOpen + (rMax * rMax - rOpen * rOpen) * kFlood);
  const cx = ocx + (W / 2 - ocx) * kFlood;
  const cy = ocy + (H * y - ocy) * kFlood;
  const dotIn = interpolate(f, [onset(parts.length - 1), onset(parts.length - 1) + 3], [0, 1], clamp);
  const dotFill = 1 - interpolate(f, [oa, oa + 4], [0, 1], clamp);
  const roll = p.ease.arrive(interpolate(f, [oa + Math.round(g * 0.55), oa + Math.round(g * 0.55) + 8], [0, 1], clamp));
  const bpx = Math.min(px, Math.max(24, r * 0.28));
  const shadow = 'drop-shadow(0 2px 10px rgba(0,0,0,0.55))';
  return (
    <AbsoluteFill>
      <MediaView media={a} camera={{scale: [1.06, 1.0]}} durationFrames={durationFrames} />
      <svg width={W} height={H} style={{position: 'absolute', filter: shadow}}>
        <text x={x0} y={base} fill="#ffffff" {...svgText(px)}>
          {parts.map((w, i) => (
            <tspan key={i} opacity={interpolate(f, [onset(i), onset(i) + 3], [0, 1], clamp)}>
              {i ? ` ${w}` : w}
            </tspan>
          ))}
        </text>
        {f < oa + 4 ? <circle cx={dotX} cy={dotY} r={r0} fill="#ffffff" opacity={dotIn * dotFill} /> : null}
      </svg>
      {f >= oa ? (
        <AbsoluteFill style={{clipPath: `circle(${r}px at ${cx}px ${cy}px)`}}>
          {/* The world inside starts when the period opens. */}
          <Sequence from={oa} layout="none">
            <MediaView media={b} camera={{scale: [1.06, 1.0]}} durationFrames={Math.max(1, durationFrames - oa)} />
          </Sequence>
        </AbsoluteFill>
      ) : null}
      {f >= oa && kFlood < 1 ? (
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.9 * (1 - kFlood)} />
        </svg>
      ) : null}
      {bLine && f >= oa ? (
        <div style={{position: 'absolute', left: cx, top: cy, transform: 'translate(-50%, -50%)', height: bpx * 1.2, overflow: 'hidden', filter: shadow}}>
          <svg width={width(up(bLine), bpx) + bpx * 0.2} height={bpx * 1.2} style={{display: 'block', transform: `translateY(${(1 - roll) * 110}%)`}}>
            <text x={bpx * 0.1} y={bpx * 0.92} fill="#ffffff" {...svgText(bpx)}>
              {up(bLine)}
            </text>
          </svg>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- desktop-camera-glide ----------
type Screenshot = Extract<Card, {type: 'screenshot'}>;

const GlidePage: React.FC<{c: Screenshot; keys: NonNullable<Screenshot['glide']>}> = ({c, keys}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const p = usePack();
  const t = f / fps;
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1].at) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b === a ? 0 : p.ease.move(interpolate(t, [a.at, b.at], [0, 1], clamp));
  const x = a.x + (b.x - a.x) * k;
  const y = a.y + (b.y - a.y) * k;
  const s = Math.exp(Math.log(a.scale) + (Math.log(b.scale) - Math.log(a.scale)) * k);
  const h = c.highlight;
  const ha = Math.round((c.highlightAt ?? 0.5) * fps);
  const hk = interpolate(f, [ha, ha + 6], [0, 1], clamp);
  const marker = c.highlightColor === 'hot' ? rgba(p.hot, 0.42) : 'rgba(247,229,90,0.88)';
  // A filmed screen, not a flat page: the house grade, screen brightness 0.8 and the vignette, like footage.
  return (
    <AbsoluteFill style={{background: '#ffffff', filter: `brightness(0.8) ${gradeFilter()}`}}>
      <div style={{position: 'absolute', left: W / 2, top: H / 2, width: W, transformOrigin: '0 0', transform: `scale(${s}) translate(${-x}%, ${-y}%)`}}>
        <Img src={staticFile(c.image)} style={{width: '100%', display: 'block'}} />
        {h && hk > 0 ? (
          <div style={{position: 'absolute', left: `${h[0]}%`, top: `${h[1]}%`, width: `${h[2] * hk}%`, height: `${h[3]}%`, background: marker, mixBlendMode: 'multiply'}} />
        ) : null}
      </div>
      <Vignette />
    </AbsoluteFill>
  );
};

/**
 * One continuous camera over a real page (no cuts): ease-in-out glides between keys, sub-frame motion blur on the
 * fast middle of each move, then the highlight wipes across the line that matters (the card's cursor arrives on it).
 */
export const DesktopGlide: React.FC<{c: Screenshot}> = ({c}) => {
  const {fps} = useVideoConfig();
  const keys = [...(c.glide ?? [])].sort((a, b) => a.at - b.at);
  const windows: [number, number][] = [];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i].at * fps;
    const len = keys[i + 1].at * fps - a;
    if (len > 2) windows.push([Math.round(a + len * 0.2), Math.round(a + len * 0.8)]);
  }
  return (
    <SubframeBlur windows={windows} samples={8}>
      <GlidePage c={c} keys={keys.length ? keys : [{at: 0, x: 50, y: 0, scale: 1}]} />
    </SubframeBlur>
  );
};

// ---------- axis-timeline ----------
const DigitRoll: React.FC<{from: string; to: string; k: number}> = ({from, to, k}) => {
  const a = from.padStart(to.length, ' ');
  return (
    <>
      {[...to].map((ch, i) => {
        // Every character sits in the same 1em window so rolling and still digits share one baseline.
        const da = Number(a[i]);
        const db = Number(ch);
        const rolls = !Number.isNaN(da) && !Number.isNaN(db) && da !== db;
        const lo = rolls ? Math.min(da, db) : 0;
        const strip = rolls ? Array.from({length: Math.abs(db - da) + 1}, (_, j) => String(lo + j)) : [ch];
        const v = rolls ? da + (db - da) * k - lo : 0;
        return (
          <span key={i} style={{display: 'inline-block', height: '1em', lineHeight: 1, overflow: 'hidden', verticalAlign: 'top'}}>
            <span style={{display: 'block', transform: `translateY(${-v}em)`}}>
              {strip.map((d, j) => (
                <span key={j} style={{display: 'block', height: '1em'}}>
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </>
  );
};

/**
 * Horizontal time axis the camera travels along: nodes scale up and light in pack.hot as they are reached (a ring
 * bursts), the big year rolls per digit column and settles sharply, one line lands under the axis, the era picture
 * sits behind at 30 %, and the gap ("12 years later") rides the axis during the travel.
 */
export const AxisTimeline: React.FC<{c: Extract<Card, {type: 'timeline'}>; dur: number; dark: boolean}> = ({c, dur, dark}) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const light = !dark && isLight(p.canvas);
  const ink = light ? p.ink : '#f4f3ef';
  const dim = light ? p.inkDim : 'rgba(244,243,239,0.55)';
  const n = c.items.length;
  const ats = c.items.map((it, i) => it.at ?? (i * (dur / fps) * 0.8) / Math.max(1, n));
  const TRAVEL = 0.28;
  const raw = ats.map((at, i) => (i === 0 ? 1 : interpolate(t, [at - TRAVEL, at], [0, 1], clamp)));
  const pos = raw.slice(1).reduce((s, r) => s + p.ease.move(r), 0);
  const seg = Math.min(n - 1, Math.floor(pos + 1e-6));
  const next = Math.min(n - 1, seg + 1);
  const moving = raw[next] > 0 && raw[next] < 1 ? raw[next] : 0;
  const cur = raw[next] >= 1 ? next : seg;
  const PITCH = W * 0.46;
  const axisY = H * 0.64;
  const yFrom = String(c.items[seg].year);
  const yTo = String(c.items[next].year);
  const label = c.items[cur].label;
  // The reached item's line lands; the previous one clears as the camera leaves it.
  const lk = p.ease.arrive(interpolate(t, [ats[cur], ats[cur] + 0.3], [0, 1], clamp)) * (moving ? interpolate(moving, [0, 0.4], [1, 0], clamp) : 1);
  const labelFace = {fontFamily: p.type.label.family, fontWeight: p.type.label.weight, letterSpacing: `${p.type.label.tracking}em`, textTransform: p.type.label.upper ? 'uppercase' : 'none'} as const;
  const ticks = [];
  for (let j = -14; j <= 14 + n * 12; j++) {
    const x = W / 2 + (j / 12 - pos) * PITCH;
    if (x < -20 || x > W + 20) continue;
    ticks.push(<div key={j} style={{position: 'absolute', left: x - 1, top: axisY - (j % 6 === 0 ? 14 : 7), width: 2, height: j % 6 === 0 ? 28 : 14, background: dim, opacity: 0.6}} />);
  }
  return (
    <AbsoluteFill>
      {c.items.map((it, i) =>
        it.image ? (
          <Img
            key={`img${i}`}
            src={staticFile(it.image)}
            style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.4) brightness(0.75) blur(3px)', opacity: 0.3 * Math.max(0, 1 - Math.abs(i - pos))}}
          />
        ) : null,
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: axisY - 1.5, height: 3, background: dim}} />
      {ticks}
      {c.gap && moving > 0 ? (
        <div style={{position: 'absolute', left: W / 2 + (seg + 0.5 - pos) * PITCH, top: axisY - 64, transform: 'translateX(-50%)', color: dim, fontSize: 30, whiteSpace: 'nowrap', opacity: Math.sin(Math.PI * moving), ...labelFace}}>
          {c.gap}
        </div>
      ) : null}
      {c.items.map((it, i) => {
        const x = W / 2 + (i - pos) * PITCH;
        if (x < -200 || x > W + 200) return null;
        const k = p.ease.arrive(interpolate(t, [ats[i] - 0.06, ats[i] + 0.2], [0, 1], clamp));
        const ring = interpolate(t, [ats[i], ats[i] + 0.35], [0, 1], clamp);
        const r = 10 + 10 * k;
        return (
          <React.Fragment key={i}>
            {ring > 0 && ring < 1 && i > 0 ? (
              <div style={{position: 'absolute', left: x, top: axisY, width: 2 * (r + 46 * ring), height: 2 * (r + 46 * ring), transform: 'translate(-50%, -50%)', borderRadius: '50%', border: `3px solid ${p.hot}`, opacity: 1 - ring}} />
            ) : null}
            <div style={{position: 'absolute', left: x, top: axisY, width: 2 * r, height: 2 * r, transform: 'translate(-50%, -50%)', borderRadius: '50%', background: interpolateColors(k, [0, 1], [light ? '#9a978f' : '#77746e', p.hot])}} />
            <div style={{position: 'absolute', left: x, top: axisY + 34, transform: 'translateX(-50%)', color: k > 0.5 ? ink : dim, fontSize: 28, whiteSpace: 'nowrap', ...labelFace}}>{it.year}</div>
          </React.Fragment>
        );
      })}
      <div
        style={{
          position: 'absolute',
          top: H * 0.17,
          width: '100%',
          textAlign: 'center',
          color: ink,
          fontFamily: p.type.number.family,
          fontWeight: p.type.number.weight,
          letterSpacing: `${p.type.number.tracking}em`,
          fontSize: 250,
          lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <DigitRoll from={yFrom} to={yTo} k={moving ? p.ease.arrive(moving) : raw[next] >= 1 ? 1 : 0} />
      </div>
      {label ? (
        <div style={{position: 'absolute', top: axisY + 96, left: W * 0.1, width: W * 0.8, textAlign: 'center', color: ink, fontSize: 52, lineHeight: 1.15, opacity: lk, transform: `translateY(${(1 - lk) * 14}px)`, ...labelFace}}>
          {label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
