import React from 'react';
import {AbsoluteFill, Freeze, interpolate, random, useCurrentFrame} from 'remotion';
import {pixelateFilter} from './Finish';
import type {Transition} from '../types';

// Entry treatments applied to the first frames of a shot. Metromedia cuts hard almost everywhere;
// these are the accents measured in the reference reels (1–6 frames each).
// push-through and shrink need the neighbouring shot, so Reel.tsx builds those.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Horizontal-only blur for whips (CSS blur() is isotropic, which reads as defocus, not motion).
const H_BLUR_STEPS = [4, 8, 12, 16, 20, 24];
export const hBlur = (px: number) => {
  if (px < 2) return 'none';
  const s = H_BLUR_STEPS.reduce((a, b) => (Math.abs(b - px) < Math.abs(a - px) ? b : a));
  return `url(#hblur-${s})`;
};
export const MotionDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {H_BLUR_STEPS.map((s) => (
        <filter key={s} id={`hblur-${s}`} x="-20%" y="0%" width="140%" height="100%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${s} 0`} edgeMode="duplicate" />
        </filter>
      ))}
    </defs>
  </svg>
);

/**
 * Film-camera motion blur: the subtree rendered at `samples` sub-frame times across a shutter centred on the current
 * frame (shutter 0.5 = 180°), averaged with plus-lighter. Unlike @remotion/motion-blur's CameraMotionBlur it keeps all
 * samples on a shot's first frames (where an incoming whip is fastest). Only switched on inside `window`
 * ([from, to) in the shot's frames), since every sample re-renders the shot, video included.
 */
export const SubframeBlur: React.FC<{windows: [number, number][]; samples?: number; shutter?: number; children: React.ReactNode}> = ({
  windows,
  samples = 6,
  shutter = 0.5,
  children,
}) => {
  const f = useCurrentFrame();
  if (!windows.some(([a, b]) => f >= a && f < b)) return <>{children}</>;
  return (
    <AbsoluteFill style={{isolation: 'isolate'}}>
      {Array.from({length: samples}, (_, i) => {
        const t = Math.max(0, f + shutter * (i / (samples - 1) - 0.5));
        return (
          <AbsoluteFill key={i} style={{mixBlendMode: 'plus-lighter', filter: `opacity(${1 / samples})`}}>
            <Freeze frame={t}>{children}</Freeze>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * The outgoing half of a moving transition, so motion runs through the seam instead of starting on the far side of
 * it. Applied to a shot when the NEXT shot enters with whip / zoom-blur / dip. Exits are shorter than entrances
 * (2–3 frames vs 5), mirroring ease-in out / ease-out in.
 */
export const TransitionOut: React.FC<{kind?: Transition; durationFrames: number; children: React.ReactNode}> = ({kind, durationFrames, children}) => {
  const f = useCurrentFrame();
  const left = durationFrames - f; // frames until the cut (1 = last frame)
  if (kind === 'whip') {
    // Smear in place: shift ≤ 8 % with zoom ≥ 1 + 2·shift so no frame edge (black) ever shows.
    const k = interpolate(left, [1, 3], [1, 0], clamp) ** 3;
    return <AbsoluteFill style={{transform: `translateX(${-k * 8}%) scale(${1 + k * 0.17})`, filter: hBlur(k * 22)}}>{children}</AbsoluteFill>;
  }
  if (kind === 'zoom-blur') {
    const k = interpolate(left, [1, 3], [1, 0], clamp) ** 2;
    return <AbsoluteFill style={{transform: `scale(${1 + k * 0.12})`, filter: k > 0 ? `blur(${k * 8}px)` : 'none'}}>{children}</AbsoluteFill>;
  }
  if (kind === 'dip') {
    const k = interpolate(left, [1, 4], [1, 0], clamp);
    return <AbsoluteFill style={{filter: k > 0 ? `brightness(${1 - 0.42 * k})` : 'none'}}>{children}</AbsoluteFill>;
  }
  return <>{children}</>;
};

export const TransitionIn: React.FC<{kind?: Transition; seed: string; overlap?: number; children: React.ReactNode}> = ({
  kind = 'cut',
  seed,
  overlap = 8,
  children,
}) => {
  const f = useCurrentFrame();
  if (kind === 'cut' || kind === 'push-through' || kind === 'shrink') return <>{children}</>;

  if (kind === 'dissolve') {
    // The shot's Sequence starts `overlap` frames early (Reel.tsx), so this fades over the previous shot's tail.
    const o = interpolate(f, [0, overlap], [0, 1], clamp);
    return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
  }
  if (kind === 'light-leak') {
    const k = interpolate(f, [0, 6], [0, 1], clamp);
    const o = Math.sin(k * Math.PI);
    return (
      <>
        {children}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at ${20 + k * 70}% 40%, rgba(255,190,120,0.95) 0%, rgba(255,120,60,0.55) 30%, transparent 65%)`,
            mixBlendMode: 'screen',
            opacity: o,
          }}
        />
        <AbsoluteFill style={{background: '#fff8ee', opacity: o * 0.35}} />
      </>
    );
  }
  if (kind === 'pixelate') {
    const blocks = [60, 40, 26, 12, 4];
    return <AbsoluteFill style={{filter: f < blocks.length ? pixelateFilter(blocks[f]) : 'none'}}>{children}</AbsoluteFill>;
  }
  if (kind === 'scanline') {
    const active = f < 5;
    const lines = active
      ? Array.from({length: 12}, (_, i) => ({
          top: random(`${seed}-sl${f}-${i}`) * 100,
          h: 0.4 + random(`${seed}-sh${f}-${i}`) * 1.6,
          dx: (random(`${seed}-sx${f}-${i}`) - 0.5) * 160,
        }))
      : [];
    return (
      <>
        <AbsoluteFill style={{transform: active ? `translateX(${(random(`${seed}-sj${f}`) - 0.5) * 24}px)` : undefined}}>
          {children}
        </AbsoluteFill>
        {active ? (
          <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0 1px, transparent 1px 3px)'}} />
        ) : null}
        {lines.map((l, i) => (
          <div
            key={i}
            style={{position: 'absolute', left: 0, right: 0, top: `${l.top}%`, height: `${l.h}%`, background: 'rgba(255,255,255,0.5)', mixBlendMode: 'overlay', transform: `translateX(${l.dx}px)`}}
          />
        ))}
      </>
    );
  }

  if (kind === 'zoom-blur') {
    const k = interpolate(f, [0, 5], [1, 0], clamp);
    return <AbsoluteFill style={{transform: `scale(${1 + k * 0.28})`, filter: `blur(${k * 14}px)`}}>{children}</AbsoluteFill>;
  }
  if (kind === 'whip') {
    // Continues the outgoing smear's direction; same no-edge rule (sliding 35 % in used to show a black strip).
    const k = interpolate(f, [0, 5], [1, 0], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
    return <AbsoluteFill style={{transform: `translateX(${k * 8}%) scale(${1 + k * 0.17})`, filter: hBlur(k * 24)}}>{children}</AbsoluteFill>;
  }
  if (kind === 'dip') {
    // Lands slightly dim and comes up over 2 frames, so the cut sits inside a brief dip rather than a slam.
    const k = interpolate(f, [0, 2], [1, 0], clamp);
    return <AbsoluteFill style={{filter: k > 0 ? `brightness(${1 - 0.25 * k})` : 'none'}}>{children}</AbsoluteFill>;
  }
  if (kind === 'blur-in') {
    const k = interpolate(f, [0, 6], [1, 0], clamp);
    return <AbsoluteFill style={{opacity: 1 - k * 0.7, filter: `blur(${k * 20}px)`}}>{children}</AbsoluteFill>;
  }
  if (kind === 'diagonal-wipe') {
    const k = interpolate(f, [0, 6], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)});
    const p = -40 + k * 180;
    return (
      <AbsoluteFill style={{clipPath: `polygon(0 0, ${p}% 0, ${p - 40}% 100%, 0 100%)`}}>{children}</AbsoluteFill>
    );
  }
  if (kind === 'invert') {
    return <AbsoluteFill style={{filter: f < 2 ? 'invert(1)' : 'none'}}>{children}</AbsoluteFill>;
  }
  if (kind === 'flash') {
    const o = interpolate(f, [0, 2], [1, 0], clamp);
    return (
      <>
        {children}
        <AbsoluteFill style={{background: '#fff', opacity: o}} />
      </>
    );
  }
  if (kind === 'glitch') {
    // 1 inverted frame, then 3 frames of slice displacement + RGB fringe bars.
    const active = f < 4;
    const shift = active ? (random(`${seed}-g${f}`) - 0.5) * 60 : 0;
    const bars = active
      ? Array.from({length: 7}, (_, i) => ({
          top: random(`${seed}-t${f}-${i}`) * 100,
          h: 2 + random(`${seed}-h${f}-${i}`) * 9,
          dx: (random(`${seed}-x${f}-${i}`) - 0.5) * 120,
          c: i % 2 ? 'rgba(255,0,60,0.45)' : 'rgba(0,240,255,0.45)',
        }))
      : [];
    return (
      <>
        <AbsoluteFill style={{transform: `translateX(${shift}px)`, filter: f === 0 ? 'invert(1)' : 'none'}}>{children}</AbsoluteFill>
        {bars.map((b, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${b.top}%`,
              height: `${b.h}%`,
              background: b.c,
              mixBlendMode: 'screen',
              transform: `translateX(${b.dx}px)`,
            }}
          />
        ))}
      </>
    );
  }
  if (kind === 'grid-blocks') {
    // Thin 3x3 grid; random cells flash white for 1–2 frames as the new picture "boots up".
    const cells = f < 4 ? Array.from({length: 9}, (_, i) => i).filter((i) => random(`${seed}-c${f}-${i}`) > 0.55) : [];
    return (
      <>
        {children}
        {cells.map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${(i % 3) * 33.333}%`,
              top: `${Math.floor(i / 3) * 33.333}%`,
              width: '33.4%',
              height: '33.4%',
              background: '#f4f4f2',
              opacity: 0.92,
            }}
          />
        ))}
      </>
    );
  }
  return <>{children}</>;
};

/** Thin dark mullions of a 3x3 video-wall grid (used with grid-blocks and cutout hooks). */
export const GridLines: React.FC<{opacity?: number}> = ({opacity = 0.55}) => (
  <AbsoluteFill style={{opacity}}>
    {[1, 2].map((i) => (
      <React.Fragment key={i}>
        <div style={{position: 'absolute', left: `${i * 33.333}%`, top: 0, bottom: 0, width: 2, background: 'rgba(20,20,20,0.8)'}} />
        <div style={{position: 'absolute', top: `${i * 33.333}%`, left: 0, right: 0, height: 2, background: 'rgba(20,20,20,0.8)'}} />
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
