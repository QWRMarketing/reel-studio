import React from 'react';
import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {MediaView} from '../Media';
import type {Camera, Look, Media} from '../types';

type Dur = {durationFrames: number};

export const FootageShot: React.FC<{media: Media; camera?: Camera; look?: Look} & Dur> = (p) => (
  <MediaView media={p.media} camera={p.camera} look={p.look} durationFrames={p.durationFrames} />
);

/** Montage burst: one asset per beat, split evenly across the shot (≥2 frames each). */
export const BurstShot: React.FC<{items: Media[]; look?: Look} & Dur> = ({items, look, durationFrames}) => {
  const {fps} = useVideoConfig();
  const n = Math.max(1, Math.min(items.length, Math.floor(durationFrames / 2)));
  const each = durationFrames / n;
  return (
    <>
      {items.slice(0, n).map((m, i) => {
        const from = Math.round(i * each);
        const to = Math.round((i + 1) * each);
        return (
          <Sequence key={i} from={from} durationInFrames={to - from} layout="none">
            {/* Settle-in sized to the sub-shot: ≈0.22/s zoom rate (a fixed ×1.06 over 3 frames read as a punch). */}
            <MediaView media={m} look={look} durationFrames={to - from} camera={{scale: [1 + Math.min(0.06, (0.22 * (to - from)) / fps), 1.0]}} />
          </Sequence>
        );
      })}
    </>
  );
};

/** Text-only breather. White pages get a soft grey vignette; captions carry the words (use charcoal). */
export const SlateShot: React.FC<{bg: 'white' | 'black'}> = ({bg}) => (
  <AbsoluteFill
    style={{
      background:
        bg === 'white'
          ? 'radial-gradient(ellipse at 50% 50%, #ffffff 30%, #e3e3e1 80%, #c9c9c6 100%)'
          : 'radial-gradient(ellipse at 50% 50%, #141416 20%, #050506 90%)',
    }}
  />
);

/** Glowing logo on black (or white), slow settle. */
export const LogoShot: React.FC<{logo: string; bg?: 'black' | 'white'} & Dur> = ({logo, bg = 'black', durationFrames}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, durationFrames], [1.12, 1.0]);
  return (
    <AbsoluteFill style={{background: bg === 'black' ? '#050506' : '#f2f2f0', alignItems: 'center', justifyContent: 'center'}}>
      <Img
        src={staticFile(logo)}
        style={{
          width: '34%',
          transform: `scale(${s})`,
          filter: bg === 'black' ? 'drop-shadow(0 0 18px rgba(255,255,255,0.55))' : 'none',
        }}
      />
    </AbsoluteFill>
  );
};

/** End card: two bars slash in as an X, collapse, and the logo resolves. Background matches the last scene's tone. */
export const EndCardShot: React.FC<{logo?: string; bg?: 'white' | 'black'}> = ({logo, bg = 'white'}) => {
  const f = useCurrentFrame();
  const ink = bg === 'white' ? '#111' : '#f4f4f4';
  const slash = interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const collapse = interpolate(f, [6, 12], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const logoK = interpolate(f, [9, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bar = (angle: number) => (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: `${140 * slash * collapse + 4}%`,
        height: 18,
        background: ink,
        transform: `translate(-50%,-50%) rotate(${angle}deg)`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{background: bg === 'white' ? '#f2f2f0' : '#050505'}}>
      {collapse > 0.02 ? (
        <>
          {bar(32)}
          {bar(-32)}
        </>
      ) : null}
      {/* No logo yet (animatic, unbranded test): the bars collapse to a clean card. */}
      {logo ? (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: logoK}}>
          <Img src={staticFile(logo)} style={{width: '11%', transform: `scale(${0.9 + 0.1 * logoK})`}} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
