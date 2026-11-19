import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HalftonePrint} from '../fx/Print';
import {MediaView} from '../Media';
import type {PaperItem} from '../types';

export const easeOutBack = (x: number) => {
  // ≈1.5 % overshoot, a "premium" spring (damping ratio ≈ 0.8); 1.4 overshot 7 % and read as cartoon bounce.
  const c1 = 0.65;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

/** Pop-in used by every floating object: 6 frames, slight overshoot. */
export const usePop = (atSeconds = 0, frames = 6) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f - Math.round(atSeconds * fps);
  const k = interpolate(t, [0, frames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {visible: t >= 0, k, scale: 0.86 + 0.14 * easeOutBack(k), opacity: Math.min(1, k * 2)};
};

/** Off-white paper canvas: warm grey base, soft light falloff, faint fibre noise. */
const PAPER_TONES = {
  white: 'radial-gradient(ellipse at 50% 42%, #f6f5f2 0%, #ecebe7 60%, #d9d8d3 100%)',
  grey: 'radial-gradient(ellipse at 50% 42%, #e4e3df 0%, #cfcec9 70%, #b9b8b3 100%)',
  charcoal: 'radial-gradient(ellipse at 50% 42%, #3a3a3d 0%, #2a2a2d 65%, #1b1b1d 100%)',
  black: 'radial-gradient(ellipse at 50% 45%, #161618 0%, #0b0b0c 70%, #050506 100%)',
} as const;

export const PaperBg: React.FC<{tone?: keyof typeof PAPER_TONES}> = ({tone = 'white'}) => (
  <AbsoluteFill style={{background: PAPER_TONES[tone]}}>
    <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.07, mixBlendMode: 'multiply'}}>
      <filter id="paper">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed={3} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paper)" />
    </svg>
  </AbsoluteFill>
);

const OUTLINE = {
  thin: 'drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1px #fff)',
  sticker:
    'drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff) drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff) drop-shadow(0 14px 22px rgba(0,0,0,0.3))',
  glow: 'drop-shadow(0 0 3px #ff2a2a) drop-shadow(0 0 10px rgba(255,30,30,0.85))',
} as const;

export const outlineFilter = (o?: keyof typeof OUTLINE) => (o ? OUTLINE[o] : 'none');

/** One floating object on a canvas: framed photo, polaroid, pinned print, gold frame or sticker cut-out. */
export const FloatingItem: React.FC<{item: PaperItem; durationFrames: number}> = ({item, durationFrames}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const soft = usePop(item.at ?? 0);
  const ts = f - Math.round((item.at ?? 0) * fps);
  const ks = interpolate(ts, [0, 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const pop = item.enter === 'slam' ? {visible: ts >= 0, k: ks, scale: 1.3 - 0.3 * ks, opacity: 1} : soft;
  if (!pop.visible) return null;
  const grey = item.grey ? interpolate(f / fps, item.grey, [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const frame = item.frame ?? 'thin';
  const w = item.w * width;
  const swing = frame === 'pin' ? Math.sin((f / fps) * 3.2) * 3 * Math.exp(-f / (fps * 2)) : 0;
  const rot = (item.rot ?? 0) + swing;
  const box: React.CSSProperties = {
    position: 'absolute',
    left: item.x * width - w / 2,
    top: item.y * height,
    width: w,
    transform: `translateY(-50%) rotate(${rot}deg) scale(${pop.scale})`,
    transformOrigin: frame === 'pin' ? '50% -40px' : '50% 50%',
    opacity: pop.opacity,
    ...(grey > 0 ? {filter: `grayscale(${grey}) brightness(${1 - 0.25 * grey})`} : {}),
  };
  const media = (
    <div style={{position: 'relative', width: '100%', aspectRatio: String(item.aspect ?? 16 / 10), overflow: 'hidden'}}>
      <MediaView media={item.media} camera={item.camera} durationFrames={durationFrames} />
    </div>
  );
  if (frame === 'print') {
    // A page printed as a B&W halftone on creased paper, a white margin round it, lying flat on the canvas.
    return (
      <div style={{...box, padding: w * 0.03, background: '#efede7', boxShadow: '0 22px 50px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'relative', width: '100%', aspectRatio: String(item.aspect ?? 16 / 10), overflow: 'hidden'}}>
          <HalftonePrint media={item.media} camera={item.camera} durationFrames={durationFrames} />
        </div>
      </div>
    );
  }
  if (frame === 'sticker') {
    return (
      <div style={{...box, filter: [outlineFilter('sticker'), grey > 0 ? `grayscale(${grey})` : ''].join(' ')}}>
        <Img src={staticFile(item.media.src)} style={{width: '100%'}} />
      </div>
    );
  }
  if (frame === 'polaroid') {
    return (
      <div style={{...box, background: '#fbfbf8', padding: '14px 14px 54px', boxShadow: '0 22px 46px rgba(0,0,0,0.28)'}}>
        {media}
      </div>
    );
  }
  if (frame === 'card') {
    // Rounded inset card (radius 25, soft shadow): footage in a frame on black/paper.
    return (
      <div style={{...box, borderRadius: 25, overflow: 'hidden', boxShadow: '0 26px 60px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'relative', width: '100%', aspectRatio: '16 / 9'}}>
          <MediaView media={item.media} durationFrames={durationFrames} />
        </div>
      </div>
    );
  }
  if (frame === 'gold') {
    return (
      <div
        style={{
          ...box,
          padding: 22,
          background: 'linear-gradient(135deg,#7a5a12,#e9c766 22%,#9c7618 45%,#f3dc8a 70%,#7a5a12)',
          boxShadow: '0 26px 60px rgba(0,0,0,0.35), inset 0 0 0 4px rgba(60,40,5,0.5)',
        }}
      >
        <div style={{boxShadow: 'inset 0 0 0 3px rgba(40,25,0,0.6)'}}>{media}</div>
      </div>
    );
  }
  return (
    <div
      style={{
        ...box,
        border: frame === 'none' ? 'none' : '6px solid #fafafa',
        boxShadow: '0 18px 40px rgba(0,0,0,0.26)',
        background: '#fafafa',
      }}
    >
      {frame === 'pin' ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: -46,
              width: 26,
              height: 26,
              marginLeft: -13,
              borderRadius: 13,
              background: 'radial-gradient(circle at 35% 35%, #ff6b6b, #c40d0d 60%, #7a0000)',
              boxShadow: '0 4px 6px rgba(0,0,0,0.35)',
              zIndex: 2,
            }}
          />
          <svg style={{position: 'absolute', left: 0, top: -40, width: '100%', height: 44, overflow: 'visible'}}>
            <line x1="12%" y1="44" x2="50%" y2="6" stroke="#555" strokeWidth="1.5" />
            <line x1="88%" y1="44" x2="50%" y2="6" stroke="#555" strokeWidth="1.5" />
          </svg>
        </>
      ) : null}
      {media}
    </div>
  );
};
