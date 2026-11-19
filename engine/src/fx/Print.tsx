import React from 'react';
import {AbsoluteFill, interpolate, useVideoConfig} from 'remotion';
import {useKit} from '../kit';
import {MediaView} from '../Media';
import {usePack} from '../style/packs';
import type {Camera, Media, Tag} from '../types';

// print-halftone-labels (templates/motion_styles.json): a real page or photo printed as a B&W halftone on creased paper,
// and typewriter-tape (Dymo) labels that type out and press onto it. Both are code-made; the paper is the kit's CC0 scan
// (kit paper-creased → textures/paper003.jpg; node tools/motion-kit.mjs use <slug> --style print-halftone-labels).
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * Amplitude-modulated halftone: half the picture's grey plus half a 45° dot field (black at each cell centre, mid-grey
 * at its corners), thresholded at 0.5 by a hard contrast. Dark areas print big dots, light areas small ones, so the
 * screen is real, not a dot texture laid over the photo. Ink is multiplied onto the paper scan.
 */
export const HalftonePrint: React.FC<{media: Media; camera?: Camera; durationFrames: number; cell?: number}> = ({media, camera, durationFrames, cell = 7}) => {
  const kit = useKit();
  const r = cell * Math.SQRT1_2;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f1efe9', backgroundImage: `url(${kit('textures/paper003.jpg')})`, backgroundSize: 'cover'}}>
      <AbsoluteFill style={{mixBlendMode: 'multiply', opacity: 0.9}}>
        <AbsoluteFill style={{filter: 'contrast(30)', background: '#000', overflow: 'hidden'}}>
          <AbsoluteFill style={{filter: 'grayscale(1) contrast(1.2) brightness(0.5) blur(0.6px)'}}>
            <MediaView media={media} camera={camera ?? {scale: [1, 1]}} durationFrames={durationFrames} />
          </AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              left: '-50%',
              top: '-50%',
              width: '200%',
              height: '200%',
              transform: 'rotate(45deg)',
              backgroundImage: `radial-gradient(circle at 50% 50%, rgb(0,0,0) 0px, rgb(128,128,128) ${r}px)`,
              backgroundSize: `${cell}px ${cell}px`,
              mixBlendMode: 'plus-lighter',
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TAPE = {black: ['#141414', '#f2f0ea'], white: ['#ecebe5', '#1b1b1b'], hot: ['', '#fbf7f0']} as const;

/**
 * Typewriter-tape label (Tag style 'tape'): the tape extrudes as its embossed caps type out over `dur` s (default
 * 0.035 s a character), lifted off the page; when the last character lands it presses down (scale 1.06 → 1, shadow
 * tightens) and stays put. `t` = frames since the tag's `at`.
 */
export const TapeLabel: React.FC<{g: Tag; t: number}> = ({g, t}) => {
  const p = usePack();
  const {fps, width, height} = useVideoConfig();
  const text = g.text.toUpperCase();
  const typeF = Math.max(1, Math.round((g.dur ?? text.length * 0.035) * fps));
  const n = Math.min(text.length, Math.ceil(((t + 1) / typeF) * text.length));
  const press = interpolate(t, [typeF, typeF + 3], [0, 1], clamp);
  const [bg, ink] = TAPE[g.tape ?? 'black'];
  const size = g.size ?? 40;
  const shift = g.align === 'center' ? '-50%' : g.align === 'right' ? '-100%' : '0%';
  const lift = 1 - press;
  return (
    <div
      style={{
        position: 'absolute',
        left: g.x * width,
        top: g.y * height,
        transform: `translate(${shift}, -50%) rotate(${g.rot ?? -2}deg) scale(${1 + 0.06 * Math.sin(press * Math.PI) + 0.02 * lift})`,
        transformOrigin: '0% 50%',
        display: 'flex',
        alignItems: 'center',
        height: size * 1.55,
        padding: `0 ${size * 0.5}px`,
        borderRadius: size * 0.12,
        backgroundColor: g.tape === 'hot' ? p.hot : bg,
        backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0.22) 0, rgba(0,0,0,0) 9%, rgba(255,255,255,0.06) 50%, rgba(0,0,0,0) 91%, rgba(0,0,0,0.22) 100%)',
        boxShadow: `0 ${3 + 12 * lift}px ${5 + 18 * lift}px rgba(0,0,0,${0.35 + 0.15 * lift})`,
        fontFamily: p.type.label.family,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: '0.14em',
        color: ink,
        // Embossed: a light lip under each letter, a dark one over it.
        textShadow: g.tape === 'white' ? '0 1px 0 rgba(255,255,255,0.7), 0 -1px 0 rgba(0,0,0,0.35)' : '0 1px 0 rgba(255,255,255,0.28), 0 -1px 0 rgba(0,0,0,0.55)',
        whiteSpace: 'pre',
      }}
    >
      {text.slice(0, n)}
    </div>
  );
};
