import React from 'react';
import {AbsoluteFill, Img, interpolate, OffthreadVideo, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {pixelateFilter, Texture} from './fx/Finish';
import type {Camera, Look, Media as MediaSpec} from './types';

const VIDEO_EXT = /\.(mp4|mov|webm|mkv|m4v)$/i;
export const isVideo = (src: string) => VIDEO_EXT.test(src);

// Camera ease: 'snap' is a crash zoom (most of the move in the first frames), 'inOut' a smooth dolly.
const EASES: Record<NonNullable<Camera['ease']>, (x: number) => number> = {
  linear: (x) => x,
  out: (x) => 1 - Math.pow(1 - x, 3),
  in: (x) => x * x * x,
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  snap: (x) => 1 - Math.pow(1 - x, 6),
};

/** Camera shake on hits: a decaying, seeded jitter in px, added after the move. */
const shakeOffset = (cam: Camera, frame: number, fps: number) => {
  let dx = 0;
  let dy = 0;
  (cam.shake ?? []).forEach((s, i) => {
    const t = frame / fps - s.at;
    const dur = s.dur ?? 0.24;
    if (t < 0 || t > dur) return;
    const a = (s.amp ?? 18) * Math.exp((-4 * t) / dur);
    dx += a * (random(`shk-${i}-${frame}-x`) * 2 - 1);
    dy += a * (random(`shk-${i}-${frame}-y`) * 2 - 1);
  });
  return dx || dy ? ` translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)` : '';
};

/** Shot-relative camera transform: push/pull + pan (eased), or a step-zoom on cut points; plus shakes on hits. */
export const cameraTransform = (cam: Camera | undefined, frame: number, durationFrames: number, fps: number) => {
  if (!cam) return 'scale(1.02)';
  if (cam.steps?.length) {
    const t = frame / fps;
    const step = [...cam.steps].reverse().find((s) => t >= s.at) ?? cam.steps[0];
    return `scale(${step.scale}) translate(${step.x ?? 0}%, ${step.y ?? 0}%)${shakeOffset(cam, frame, fps)}`;
  }
  const p = EASES[cam.ease ?? 'linear'](durationFrames > 1 ? Math.min(1, frame / Math.max(1, (cam.over ?? durationFrames / fps) * fps - 1)) : 0);
  const lerp = (r?: [number, number], d = 0) => (r ? interpolate(p, [0, 1], r) : d);
  return `scale(${lerp(cam.scale, 1.02)}) translate(${lerp(cam.x)}%, ${lerp(cam.y)}%)${shakeOffset(cam, frame, fps)}`;
};

/**
 * `camera.pan`: slide the crop window across a picture wider than the frame (a 16:9 clip in a 9:16 reel) — object-position
 * x from → to (0–100 %) over the shot, eased (default inOut). The picture keeps its full height; nothing is upscaled more.
 */
const panFocus = (media: MediaSpec, cam: Camera | undefined, frame: number, durationFrames: number, fps: number): MediaSpec => {
  if (!cam?.pan) return media;
  const p = EASES[cam.ease ?? 'inOut'](Math.min(1, frame / Math.max(1, (cam.over ?? durationFrames / fps) * fps - 1)));
  return {...media, focus: [interpolate(p, [0, 1], cam.pan), media.focus?.[1] ?? 50]};
};

/** CSS filter for a look at this frame (rack focus animates `blur: [from, to]` across the shot). */
export const lookFilter = (look: Look | undefined, frame = 0, durationFrames = 1) => {
  const f: string[] = [];
  if (look?.bw) f.push('grayscale(1) contrast(1.12)');
  if (look?.blur !== undefined) {
    const b = Array.isArray(look.blur)
      ? interpolate(frame, [0, Math.max(1, Math.min(durationFrames - 1, 6))], look.blur, {extrapolateRight: 'clamp'})
      : look.blur;
    if (b > 0.05) f.push(`blur(${b}px)`);
  }
  if (look?.pixelate) f.push(pixelateFilter(look.pixelate));
  if (look?.bright !== undefined) f.push(`brightness(${look.bright})`);
  return f.join(' ');
};

export const Halftone: React.FC<{opacity?: number}> = ({opacity = 0.32}) => (
  <AbsoluteFill
    style={{
      backgroundImage: 'radial-gradient(rgba(0,0,0,0.9) 28%, transparent 30%)',
      backgroundSize: '6px 6px',
      mixBlendMode: 'multiply',
      opacity,
    }}
  />
);

/** Raw clip or still element (no camera), for places that position media themselves. */
export const MediaElement: React.FC<{media: MediaSpec; style?: React.CSSProperties}> = ({media, style}) => {
  const {fps} = useVideoConfig();
  const fit = media.fit ?? 'cover';
  const pos = media.focus ? `${media.focus[0]}% ${media.focus[1]}%` : '50% 50%';
  const inner: React.CSSProperties = {width: '100%', height: '100%', objectFit: fit, objectPosition: pos, ...style};
  return isVideo(media.src) ? (
    <OffthreadVideo
      src={staticFile(media.src)}
      trimBefore={Math.round((media.trim ?? 0) * fps)}
      volume={media.volume ?? 0}
      muted={!media.volume}
      playbackRate={media.rate ?? 1}
      transparent={media.alpha}
      style={inner}
    />
  ) : (
    <Img src={staticFile(media.src)} style={inner} />
  );
};

/** A single clip or still, filling its box, with optional camera move and look. */
export const MediaView: React.FC<{
  media: MediaSpec;
  camera?: Camera;
  look?: Look;
  durationFrames: number;
  style?: React.CSSProperties;
}> = ({media, camera, look, durationFrames, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{overflow: 'hidden', ...style}}>
      <AbsoluteFill
        style={{transform: cameraTransform(camera, frame, durationFrames, fps), filter: lookFilter(look, frame, durationFrames)}}
      >
        <MediaElement media={panFocus(media, camera, frame, durationFrames, fps)} />
      </AbsoluteFill>
      {look?.halftone ? <Halftone /> : null}
      {look?.texture ? <Texture kind={look.texture} /> : null}
    </AbsoluteFill>
  );
};
