import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

// The house grade, measured on the reference reels: saturation ~¼–½ of a typical edit, blacks lifted
// (10th-percentile luma 36–68 instead of 16), highlights rolled off before clipping (90th pct 120–163).
// One SVG filter so the picture and its subject matte (text-behind-subject) get identical pixels.
// Applied to picture layers only, so captions stay crisp white.
export const GRADE_ID = 'house-grade';

export const GradeDefs: React.FC<{saturation?: number; lift?: number; ceiling?: number; gain?: number}> = ({
  saturation = 0.62,
  lift = 22,
  ceiling = 238,
  gain = 1.02,
}) => {
  // contrast 0.93 around mid-grey and brightness `gain` (1.02 house; edo's low-key grade ≈ 0.8), then clamp to [lift, ceiling].
  const slope = 0.93 * gain;
  const intercept = (0.5 - 0.93 * 0.5) * gain;
  const table = Array.from({length: 33}, (_, i) => {
    const v = slope * (i / 32) + intercept;
    return Math.min(ceiling / 255, Math.max(lift / 255, v)).toFixed(4);
  }).join(' ');
  return (
    <svg width="0" height="0" style={{position: 'absolute'}}>
      <defs>
        <filter id={GRADE_ID} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values={String(saturation)} />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={table} />
            <feFuncG type="table" tableValues={table} />
            <feFuncB type="table" tableValues={table} />
          </feComponentTransfer>
        </filter>
        {/* Pixelate filters at a few block sizes (used by look.pixelate and the pixelate transition). */}
        {[4, 8, 12, 18, 26, 40, 60].map((b) => (
          <filter key={b} id={`pixelate-${b}`} x="0" y="0" width="100%" height="100%">
            <feFlood x={b / 2} y={b / 2} height="1" width="1" />
            <feComposite width={b} height={b} />
            <feTile result="a" />
            <feComposite in="SourceGraphic" in2="a" operator="in" />
            <feMorphology operator="dilate" radius={b / 2} />
          </filter>
        ))}
      </defs>
    </svg>
  );
};

export const gradeFilter = () => `url(#${GRADE_ID})`;
export const pixelateFilter = (block: number) => {
  const sizes = [4, 8, 12, 18, 26, 40, 60];
  const b = sizes.reduce((best, s) => (Math.abs(s - block) < Math.abs(best - block) ? s : best), sizes[0]);
  return `url(#pixelate-${b})`;
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.38}) => (
  <AbsoluteFill
    style={{background: `radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,${strength}) 100%)`}}
  />
);

/** Animated film grain: fresh turbulence seed every frame. */
export const Grain: React.FC<{amount?: number}> = ({amount = 0.1}) => {
  const frame = useCurrentFrame();
  if (amount <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: amount, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width="100%" height="100%">
        <filter id={`grain-${frame}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 97} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${frame})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Full-frame screen-door grid over the picture, under the front captions so text stays clean (measured on the Frame.io reference
 *  'semmiconductor': a 6 px square grid, ~6% multiplicative dip so it shows most in bright areas, blacks
 *  floored ~14, whites capped ~246). amount 1 = the reference strength. */
export const ScreenGrid: React.FC<{amount?: number; cell?: number}> = ({amount = 1, cell = 6}) => {
  if (amount <= 0) return null;
  const a = (0.13 * amount).toFixed(3);
  // soft 1 px line with a half-pixel falloff: reads as fine texture, not a hard mesh
  const line = `rgba(0,0,0,${a}) 0 1px, rgba(0,0,0,${(0.13 * amount * 0.4).toFixed(3)}) 1.5px, transparent 2px ${cell}px`;
  return (
    <>
      <AbsoluteFill style={{background: 'rgb(14,14,17)', mixBlendMode: 'screen', pointerEvents: 'none'}} />
      <AbsoluteFill
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, ${line}), repeating-linear-gradient(90deg, ${line})`,
          backgroundColor: 'rgb(246,246,249)',
          mixBlendMode: 'multiply',
          pointerEvents: 'none',
        }}
      />
    </>
  );
};

/** Era textures over a picture: VHS bloom + tracking line, CRT scanlines + RGB mask + curvature shade, 1950s interlace. */
export const Texture: React.FC<{kind: 'vhs' | 'crt' | 'interlace'}> = ({kind}) => {
  const f = useCurrentFrame();
  if (kind === 'crt') {
    return (
      <>
        <AbsoluteFill
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 1px, transparent 2px, transparent 4px), repeating-linear-gradient(90deg, rgba(255,0,0,0.06) 0 1px, rgba(0,255,0,0.06) 1px 2px, rgba(0,0,255,0.06) 2px 3px)',
            mixBlendMode: 'multiply',
          }}
        />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0,0,0,0.55) 100%)'}} />
      </>
    );
  }
  if (kind === 'interlace') {
    return (
      <AbsoluteFill
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,${f % 2 ? 0.22 : 0.12}) 0 1px, transparent 1px 3px)`,
          mixBlendMode: 'multiply',
        }}
      />
    );
  }
  const bandY = (f * 7) % 120 - 10;
  return (
    <>
      <AbsoluteFill style={{background: 'rgba(255,170,120,0.07)', mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 3px)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: `${bandY}%`, height: '3%', background: 'rgba(255,255,255,0.09)', filter: 'blur(3px)'}} />
    </>
  );
};
