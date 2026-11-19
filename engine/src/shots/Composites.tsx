import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Halftone, MediaView} from '../Media';
import {GridLines} from '../fx/Transition';
import {usePack} from '../style/packs';
import type {Media, PaperItem} from '../types';
import {easeOutBack, FloatingItem, outlineFilter, PaperBg} from './common';

type Dur = {durationFrames: number};

/**
 * Hook move: the subject stays frozen as a cut-out while the world behind swaps on keywords.
 * Each swap "boots up" through white cells of a thin 3x3 grid.
 */
export const CutoutSwapShot: React.FC<
  {cutout: string; outline?: 'thin' | 'sticker' | 'glow'; backgrounds: {src: string; at: number}[]; grid?: boolean; fadeOutAt?: number} & Dur
> = ({cutout, outline = 'thin', backgrounds, grid = true, fadeOutAt, durationFrames}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  // Bridge move: the cut-out fades off its last plate (often the film's own location) before the film clip.
  const cutOpacity =
    fadeOutAt === undefined ? 1 : interpolate(f, [fadeOutAt * fps, fadeOutAt * fps + 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bgs = [...backgrounds].sort((a, b) => a.at - b.at);
  const current = [...bgs].reverse().find((b) => t >= b.at) ?? bgs[0];
  const swapF = Math.round(current.at * fps);
  const since = f - swapF;
  const cells = since >= 0 && since < 3 ? Array.from({length: 9}, (_, i) => i).filter((i) => random(`cs-${swapF}-${since}-${i}`) > 0.5) : [];
  return (
    <AbsoluteFill>
      <MediaView media={{src: current.src}} camera={{scale: [1.08, 1.0]}} look={{halftone: true}} durationFrames={durationFrames} />
      {cells.map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${(i % 3) * 33.333}%`,
            top: `${Math.floor(i / 3) * 33.333}%`,
            width: '33.4%',
            height: '33.4%',
            background: '#f3f3f1',
          }}
        />
      ))}
      {grid ? <GridLines /> : null}
      <AbsoluteFill style={{filter: outlineFilter(outline), opacity: cutOpacity}}>
        <Img src={staticFile(cutout)} style={{width: '100%', height: '100%', objectFit: 'contain', objectPosition: '50% 100%'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Inset card / PIP / card staircase: footage in a rounded card over a plain field, snapping between
 * positions and sizes (4-frame ease) at the given steps.
 */
export const InsetShot: React.FC<{media: Media; bg?: string; steps: {at: number; x: number; y: number; w: number}[]; radius?: number} & Dur> = ({
  media,
  bg = 'black',
  steps,
  radius = 25,
  durationFrames,
}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const sorted = [...steps].sort((a, b) => a.at - b.at);
  let i = 0;
  sorted.forEach((s, j) => {
    if (f >= Math.round(s.at * fps)) i = j;
  });
  const cur = sorted[i];
  const prev = sorted[Math.max(0, i - 1)];
  const k = i === 0 ? 1 : easeOutBack(interpolate(f, [cur.at * fps, cur.at * fps + 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const lerp = (a: number, b: number) => a + (b - a) * k;
  const x = lerp(prev.x, cur.x);
  const y = lerp(prev.y, cur.y);
  const w = lerp(prev.w, cur.w) * W;
  const h = (w * 9) / 16;
  const pack = usePack();
  // 'canvas' = the style pack's canvas (XR cobalt); 'paper' under a pack with its own canvas means the same.
  const canvas = bg === 'canvas' || (bg === 'paper' && pack.id !== 'metromedia');
  const field = canvas ? (
    <AbsoluteFill style={{background: pack.canvas}} />
  ) : bg === 'paper' ? (
    <PaperBg />
  ) : bg === 'black' || bg === 'charcoal' ? (
    <PaperBg tone={bg} />
  ) : (
    <AbsoluteFill style={{background: bg}} />
  );
  return (
    <AbsoluteFill>
      {field}
      <div
        style={{
          position: 'absolute',
          left: x * W - w / 2,
          top: y * H - h / 2,
          width: w,
          height: h,
          borderRadius: radius,
          overflow: 'hidden',
          boxShadow: '0 30px 70px rgba(0,0,0,0.5)',
        }}
      >
        <MediaView media={media} durationFrames={durationFrames} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Off-white canvas with framed / pinned / polaroid / gold-framed objects. Captions go charcoal here. Packs with their
 * own canvas (XR cobalt) put the objects on that canvas instead (their captions stay in the pack's ink).
 */
export const PaperShot: React.FC<{items: PaperItem[]; tone?: 'white' | 'grey' | 'black' | 'charcoal'} & Dur> = ({items, tone, durationFrames}) => {
  const pack = usePack();
  return (
    <AbsoluteFill>
      {pack.id !== 'metromedia' && (tone === undefined || tone === 'white') ? <AbsoluteFill style={{background: pack.canvas}} /> : <PaperBg tone={tone} />}
      {items.map((it, i) => (
        <FloatingItem key={i} item={it} durationFrames={durationFrames} />
      ))}
    </AbsoluteFill>
  );
};

/** Flat saturated colour block with a cut-out or logo and optional floating photos. */
export const ColorBlockShot: React.FC<{color: string; cutout?: string; logo?: string; floaters?: PaperItem[]} & Dur> = ({
  color,
  cutout,
  logo,
  floaters = [],
  durationFrames,
}) => (
  <AbsoluteFill style={{background: color}}>
    <Halftone opacity={0.12} />
    {floaters.map((it, i) => (
      <FloatingItem key={i} item={it} durationFrames={durationFrames} />
    ))}
    {cutout ? (
      <AbsoluteFill style={{filter: outlineFilter('thin')}}>
        <Img src={staticFile(cutout)} style={{width: '100%', height: '100%', objectFit: 'contain', objectPosition: '50% 100%'}} />
      </AbsoluteFill>
    ) : null}
    {logo && !cutout ? (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile(logo)} style={{width: '40%'}} />
      </AbsoluteFill>
    ) : null}
    {/* Brand + founder: with a cut-out, the logo sits in the top band above the person. */}
    {logo && cutout ? (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: '14%'}}>
        <Img src={staticFile(logo)} style={{width: '46%'}} />
      </AbsoluteFill>
    ) : null}
  </AbsoluteFill>
);

/** The main clip shrinks from full frame into the centre while a wall of related tiles packs in around it. */
export const MosaicShot: React.FC<{tiles: Media[]; center: Media; cols?: number; rows?: number} & Dur> = ({
  tiles,
  center,
  cols = 5,
  rows = 4,
  durationFrames,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const e = easeOutBack(k);
  const cw = 100 / cols;
  const ch = 100 / rows;
  const centerW = cw * 2;
  const centerH = ch * 2;
  const cx = 50 - centerW / 2;
  const cy = 50 - centerH / 2;
  const cells: {x: number; y: number}[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const y = r * ch;
      const inCenter = x >= cx - 0.01 && x < cx + centerW - 0.01 && y >= cy - 0.01 && y < cy + centerH - 0.01;
      if (!inCenter) cells.push({x, y});
    }
  return (
    <AbsoluteFill style={{background: '#0b0b0c'}}>
      {cells.map((c, i) => {
        const delay = (i % 7) * 0.6;
        const kk = interpolate(f, [delay, delay + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const m = tiles[i % Math.max(1, tiles.length)];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${c.x}%`,
              top: `${c.y}%`,
              width: `${cw}%`,
              height: `${ch}%`,
              padding: 3,
              opacity: kk,
              transform: `scale(${0.8 + 0.2 * easeOutBack(kk)})`,
            }}
          >
            {m ? <MediaView media={m} durationFrames={durationFrames} /> : null}
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: `${interpolate(e, [0, 1], [0, cx])}%`,
          top: `${interpolate(e, [0, 1], [0, cy])}%`,
          width: `${interpolate(e, [0, 1], [100, centerW])}%`,
          height: `${interpolate(e, [0, 1], [100, centerH])}%`,
          padding: 3,
        }}
      >
        <MediaView media={center} durationFrames={durationFrames} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 1x2 / 2x2 split screens with dark gutters, or a diagonal three-way split. Optional logo badge in the centre.
 * `gap` (1x2, fraction of the width) opens a black gutter between the panes over 6 frames — "that gap" made literal,
 * and a dark pocket for the caption between a bright and a dark pane.
 */
export const SplitShot: React.FC<{layout: '1x2' | '2x2' | 'diag3'; panes: Media[]; badge?: string; gap?: number} & Dur> = ({
  layout,
  panes,
  badge,
  gap,
  durationFrames,
}) => {
  const pack = usePack();
  const f = useCurrentFrame();
  const own = pack.id !== 'metromedia' && layout !== 'diag3';
  const pane = (m: Media | undefined, style: React.CSSProperties, key: number) =>
    m ? (
      <div key={key} style={{position: 'absolute', overflow: 'hidden', ...style}}>
        <MediaView media={m} durationFrames={durationFrames} />
      </div>
    ) : null;
  let content: React.ReactNode;
  if (layout === 'diag3') {
    content = [
      pane(panes[0], {inset: 0, clipPath: 'polygon(0 0, 58% 0, 42% 100%, 0 100%)'}, 0),
      pane(panes[1], {inset: 0, clipPath: 'polygon(58.6% 0, 100% 0, 100% 69%, 50.6% 49.4%)'}, 1),
      pane(panes[2], {inset: 0, clipPath: 'polygon(50% 50.8%, 100% 70.4%, 100% 100%, 42.6% 100%)'}, 2),
    ];
  } else if (own) {
    // Packs with their own canvas (XR): rounded panes floating on the canvas with a visible gutter.
    const g = 1.1;
    const cols = 2;
    const rows = layout === '1x2' ? 1 : 2;
    const pw = (100 - g * (cols + 1)) / cols;
    const ph = (100 - g * 1.78 * (rows + 1)) / rows;
    content = Array.from({length: cols * rows}, (_, i) =>
      pane(panes[i], {left: `${g + (i % cols) * (pw + g)}%`, top: `${g * 1.78 + Math.floor(i / cols) * (ph + g * 1.78)}%`, width: `${pw}%`, height: `${ph}%`, borderRadius: 14}, i),
    );
  } else if (layout === '1x2') {
    const half = 49.85 - (gap ? gap * 50 * pack.ease.arrive(interpolate(f, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) : 0);
    content = [pane(panes[0], {left: 0, top: 0, width: `${half}%`, height: '100%'}, 0), pane(panes[1], {right: 0, top: 0, width: `${half}%`, height: '100%'}, 1)];
  } else {
    content = [0, 1, 2, 3].map((i) =>
      pane(panes[i], {left: i % 2 ? '50.15%' : 0, top: i > 1 ? '50.25%' : 0, width: '49.85%', height: '49.75%'}, i),
    );
  }
  return (
    <AbsoluteFill style={{background: own ? pack.canvas : '#0a0a0a'}}>
      {content}
      {badge ? (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{background: '#0b0b0c', borderRadius: 14, padding: '18px 30px', boxShadow: '0 0 0 2px rgba(255,255,255,0.08)'}}>
            <Img src={staticFile(badge)} style={{height: 54, filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.5))'}} />
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/** A tilted 3D plane of tiles; the camera glides across it, then flies into one tile until it fills the frame. */
export const TiltWallShot: React.FC<{tiles: Media[]; landOn: number} & Dur> = ({tiles, landOn, durationFrames}) => {
  const f = useCurrentFrame();
  const cols = 6;
  const rows = 4;
  const tw = 480;
  const th = 270;
  const gap = 26;
  const planeW = cols * (tw + gap);
  const planeH = rows * (th + gap);
  const target = Math.max(0, Math.min(cols * rows - 1, landOn));
  const tx = (target % cols) * (tw + gap) + tw / 2;
  const ty = Math.floor(target / cols) * (th + gap) + th / 2;
  const glideEnd = durationFrames * 0.62;
  const p = interpolate(f, [0, glideEnd], [0, 1], {extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 2)});
  const fly = interpolate(f, [glideEnd, durationFrames - 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => x * x});
  const cx = interpolate(p, [0, 1], [planeW * 0.15, tx]);
  const cy = interpolate(p, [0, 1], [planeH * 0.85, ty]);
  const rx = interpolate(fly, [0, 1], [50, 0]);
  const rz = interpolate(fly, [0, 1], [-12, 0]);
  const scale = interpolate(fly, [0, 1], [0.9, 1920 / tw]);
  return (
    <AbsoluteFill style={{background: '#050506', perspective: 1500, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: planeW,
          height: planeH,
          transformOrigin: '0 0',
          transform: `rotateX(${rx}deg) rotateZ(${rz}deg) scale(${scale}) translate(${-cx}px, ${-cy}px)`,
        }}
      >
        {Array.from({length: cols * rows}, (_, i) => {
          const m = tiles[i % Math.max(1, tiles.length)];
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: (i % cols) * (tw + gap),
                top: Math.floor(i / cols) * (th + gap),
                width: tw,
                height: th,
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                filter: i === target ? 'none' : `brightness(${0.55 + 0.45 * (1 - fly)})`,
              }}
            >
              {m ? <MediaView media={i === target ? tiles[target % tiles.length] : m} durationFrames={durationFrames} /> : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
