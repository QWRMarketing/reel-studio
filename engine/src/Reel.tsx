import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Freeze, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {Grain, GradeDefs, gradeFilter, ScreenGrid, Vignette} from './fx/Finish';
import {Annotations, Overlays, Tags} from './fx/Layers';
import {MotionDefs, SubframeBlur, TransitionIn, TransitionOut} from './fx/Transition';
import {cameraTransform, MediaView} from './Media';
import {BurstShot, EndCardShot, FootageShot, LogoShot, SlateShot} from './shots/Basic';
import {CardShot} from './shots/Cards';
import {ColorBlockShot, CutoutSwapShot, InsetShot, MosaicShot, PaperShot, SplitShot, TiltWallShot} from './shots/Composites';
import {MographShot} from './shots/Mograph';
import {SpaceShot} from './shots/Space';
import {CrtShot, PeriodShot, SlamShot} from './shots/Motion';
import {KitContext} from './kit';
import {PackContext, packFor} from './style/packs';
import type {MusicCue, Rect, Shot, Storyboard} from './types';
import './fonts';

const dbToGain = (db: number) => Math.pow(10, db / 20);
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const ShotView: React.FC<{shot: Shot; durationFrames: number}> = ({shot, durationFrames}) => {
  const d = {durationFrames};
  switch (shot.kind) {
    case 'footage':
    case 'still':
      return <FootageShot media={shot.media} camera={shot.camera} look={shot.look} {...d} />;
    case 'cutout-swap':
      return <CutoutSwapShot cutout={shot.cutout} outline={shot.outline} backgrounds={shot.backgrounds} grid={shot.grid} fadeOutAt={shot.fadeOutAt} {...d} />;
    case 'paper':
      return <PaperShot items={shot.items} tone={shot.tone} {...d} />;
    case 'mosaic':
      return <MosaicShot tiles={shot.tiles} center={shot.center} cols={shot.cols} rows={shot.rows} {...d} />;
    case 'split':
      return <SplitShot layout={shot.layout} panes={shot.panes} badge={shot.badge} gap={shot.gap} {...d} />;
    case 'tilt-wall':
      return <TiltWallShot tiles={shot.tiles} landOn={shot.landOn} {...d} />;
    case 'card':
      return <CardShot card={shot.card} bg={shot.bg} media={shot.media} cursor={shot.cursor} {...d} />;
    case 'color-block':
      return <ColorBlockShot color={shot.color} cutout={shot.cutout} logo={shot.logo} floaters={shot.floaters} {...d} />;
    case 'burst':
      return <BurstShot items={shot.items} look={shot.look} {...d} />;
    case 'slate':
      return <SlateShot bg={shot.bg} />;
    case 'logo':
      return <LogoShot logo={shot.logo} bg={shot.bg} {...d} />;
    case 'mograph':
      return <MographShot layers={shot.layers} bg={shot.bg} bgCamera={shot.bgCamera} bgLook={shot.bgLook} color={shot.color} {...d} />;
    case 'end-card':
      return <EndCardShot logo={shot.logo} bg={shot.bg} />;
    case 'inset':
      return <InsetShot media={shot.media} bg={shot.bg} steps={shot.steps} radius={shot.radius} {...d} />;
    case 'space':
      return <SpaceShot items={shot.items} keys={shot.keys} bg={shot.bg} {...d} />;
    case 'crt':
      return <CrtShot reels={shot.reels} push={shot.push} powerOn={shot.powerOn} color={shot.color} warm={shot.warm} {...d} />;
    case 'slam':
      return <SlamShot line={shot.line} at={shot.at} strike={shot.strike} answer={shot.answer} {...d} />;
    case 'period':
      return (
        <PeriodShot a={shot.a} b={shot.b} line={shot.line} words={shot.words} bLine={shot.bLine} openAt={shot.openAt} openTo={shot.openTo}
          floodAt={shot.floodAt} glide={shot.glide} y={shot.y} {...d} />
      );
  }
};

// Shots that are graphic pages, not pictures: no grade or grain on them.
const UNGRADED = new Set<Shot['kind']>(['slate', 'end-card', 'paper', 'card', 'space', 'slam']);

// Head start (frames) for shots whose own animation builds from empty, so frame 1 already has picture.
const PREROLL: Partial<Record<Shot['kind'], number>> = {paper: 4, mosaic: 4, split: 3, card: 3, 'tilt-wall': 3, inset: 3};

/** Picture + grade + finish + overlays + annotations for one shot (no transition). */
const ShotLayer: React.FC<{shot: Shot; index: number; durationFrames: number; grain?: number; vignette?: number; grainPages?: number}> = ({
  shot,
  index,
  durationFrames,
  grain,
  vignette,
  grainPages,
}) => {
  const graded = !UNGRADED.has(shot.kind);
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Footage applies its own camera; any other shot (cards, graphics, pages) can still step-zoom like a cut-in.
  const c = shot.camera;
  const steps = shot.kind !== 'footage' && shot.kind !== 'still' && c && (c.steps?.length || c.ease || c.shake?.length) ? c : undefined;
  const cam = steps ? cameraTransform(steps, f, durationFrames, fps) : undefined;
  const layers = (
    <>
      {shot.overlays?.length ? <Overlays items={shot.overlays} /> : null}
      {shot.annotations?.length ? <Annotations items={shot.annotations} seed={`ann-${index}`} /> : null}
      {shot.tags?.length ? <Tags items={shot.tags} /> : null}
    </>
  );
  return (
    <AbsoluteFill style={{isolation: 'isolate'}}>
      <AbsoluteFill style={{filter: graded ? gradeFilter() : 'none', transform: cam}}>
        <ShotView shot={shot} durationFrames={durationFrames} />
      </AbsoluteFill>
      {graded ? (
        <>
          <Vignette strength={vignette} />
          <Grain amount={(grain ?? 0.1) + (shot.look?.grain ?? 0)} />
        </>
      ) : grainPages ? (
        <Grain amount={grainPages} />
      ) : null}
      {/* stick: labels and marks pressed onto a page ride its step-zoom with it. */}
      {shot.stick && cam ? <AbsoluteFill style={{transform: cam}}>{layers}</AbsoluteFill> : layers}
    </AbsoluteFill>
  );
};

const rectH = (r: Rect) => r.h ?? r.w;

/** Outgoing half of a push-through: during the last N frames the shot flies into the next shot's rect. */
const ExitPush: React.FC<{rect: Rect; n: number; durationFrames: number; children: React.ReactNode}> = ({rect, n, durationFrames, children}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const p = easeInOut(interpolate(f, [durationFrames - n, durationFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  if (p <= 0) return <>{children}</>;
  const sIn = rect.w + (1 - rect.w) * p;
  const k = sIn / rect.w;
  const cx = rect.x + (0.5 - rect.x) * p;
  const cy = rect.y + (0.5 - rect.y) * p;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: '0 0',
        transform: `translate(${cx * W - k * rect.x * W}px, ${cy * H - k * rect.y * H}px) scale(${k})`,
        filter: `blur(${p * 6}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Incoming half of a push-through: the shot grows out of `rect` to full frame over N frames. */
const EnterPush: React.FC<{rect: Rect; n: number; children: React.ReactNode}> = ({rect, n, children}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const p = easeInOut(interpolate(f, [0, n], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  if (p >= 1) return <>{children}</>;
  const s = rect.w + (1 - rect.w) * p;
  const sh = rectH(rect) + (1 - rectH(rect)) * p;
  const cx = rect.x + (0.5 - rect.x) * p;
  const cy = rect.y + (0.5 - rect.y) * p;
  // Scale uniformly by width, crop height if the rect isn't frame-shaped.
  const cropY = Math.max(0, (1 - sh / s) / 2) * 100;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: '0 0',
        transform: `translate(${cx * W - (s * W) / 2}px, ${cy * H - (s * H) / 2}px) scale(${s})`,
        clipPath: `inset(${cropY}% 0 ${cropY}% 0 round ${((rect.radius ?? 14) * (1 - p)) / s}px)`,
        filter: `blur(${(1 - p) * 3}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Pull-back / PIP: the previous shot (frozen on its last frame) shrinks into `rect` over this shot. */
const ShrinkCard: React.FC<{rect: Rect; n: number; children: React.ReactNode}> = ({rect, n, children}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const p = easeInOut(interpolate(f, [0, n], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const fade = rect.hold ? 1 : interpolate(f, [n, n + 4], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (fade <= 0) return null;
  const k = 1 - (1 - rect.w) * p;
  const cx = 0.5 + (rect.x - 0.5) * p;
  const cy = 0.5 + (rect.y - 0.5) * p;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: '0 0',
        transform: `translate(${cx * W - (k * W) / 2}px, ${cy * H - (k * H) / 2}px) scale(${k})`,
        opacity: fade,
      }}
    >
      <AbsoluteFill
        style={{
          overflow: 'hidden',
          borderRadius: ((rect.radius ?? 14) * p) / Math.max(k, 0.05),
          boxShadow: p > 0 ? `0 ${30 / k}px ${70 / k}px rgba(0,0,0,${0.45 * p})` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * 0..1 per frame: how far the bed is ducked under the voice. Rises over `attack` before each word, holds while words
 * play, and releases over `release` after the last word of a run (gaps shorter than the release stay ducked).
 */
const voiceEnvelope = (words: Storyboard['words'], fps: number, frames: number, attack: number, release: number) => {
  const env = new Float32Array(frames + 1);
  const a = Math.max(1, Math.round(attack * fps));
  const r = Math.max(1, Math.round(release * fps));
  for (const w of words) {
    const s = Math.round(w.start * fps);
    const e = Math.round(w.end * fps);
    for (let f = Math.max(0, s - a); f <= Math.min(frames, e + r); f++) {
      const k = f < s ? 1 - (s - f) / a : f <= e ? 1 : 1 - (f - e) / r;
      if (k > env[f]) env[f] = k;
    }
  }
  return env;
};

const musicGain = (m: MusicCue, t: number, fps: number, voiceEnv?: Float32Array) => {
  const start = m.start ?? 0;
  if (t < start) return 0;
  // Drops ramp out over 2 frames into the silence and back in over 1 frame (a 0-gain step clicks).
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const drop = Math.min(1, ...(m.drops ?? []).map((d) => Math.max(interpolate(t, [d.from - 2 / fps, d.from], [1, 0], clamp), interpolate(t, [d.to, d.to + 1 / fps], [0, 1], clamp))));
  if (drop <= 0) return 0;
  const ramp = 3 / fps;
  let db = m.db;
  for (const d of m.ducks ?? []) {
    const k = Math.min(
      interpolate(t, [d.from - ramp, d.from], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      interpolate(t, [d.to, d.to + ramp], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    );
    db += d.db * k;
  }
  if (m.voiceDuck && voiceEnv) db += m.voiceDuck.db * (voiceEnv[Math.min(voiceEnv.length - 1, Math.max(0, Math.round(t * fps)))] ?? 0);
  let g = dbToGain(db) * drop;
  if (m.fadeIn) g *= Math.min(1, (t - start) / m.fadeIn);
  if (m.fadeOut) g *= interpolate(t, [m.fadeOut.from, m.fadeOut.to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return g;
};

export const Reel: React.FC<{storyboard: Storyboard; slug?: string}> = ({storyboard: sb, slug}) => {
  const {fps} = useVideoConfig();
  const fr = (s: number) => Math.round(s * fps);
  const pack = packFor(sb.style);
  // The pack's measured finish and caption timing are defaults; the storyboard's own values win.
  const finish = {...pack.finish, ...sb.finish};
  const captionEase = pack.captionEase || sb.captionEase ? {...pack.captionEase, ...sb.captionEase} : undefined;
  // One type system per video: captions take the pack's preset (Metromedia → Helvetica, XR → Akira caps). An explicit
  // fontPreset that belongs to another pack is ignored (plan-kit lint warns about it).
  const preset = sb.fontPreset === 'sf' && pack.id === 'metromedia' ? 'sf' : pack.captions;
  const lastShot = sb.shots[sb.shots.length - 1];
  const captionEnd = lastShot?.kind === 'end-card' ? lastShot.start : sb.duration;
  const cuts = sb.shots.map((s) => s.start);
  const overlapOf = (s: Shot) =>
    s.transition === 'dissolve' ? (s.overlap ?? 8) : s.transition === 'push-through' ? (s.overlap ?? 10) : 0;
  const duck = sb.music?.voiceDuck;
  const voiceEnv = useMemo(
    () => (duck ? voiceEnvelope(sb.words, fps, Math.ceil(sb.duration * fps), duck.attack ?? 0.04, duck.release ?? 0.35) : undefined),
    [duck, sb.words, sb.duration, fps],
  );

  const shots = sb.shots.map((shot, i) => {
    const lead = overlapOf(shot);
    const from = fr(shot.start) - lead;
    const dur = Math.max(1, fr(shot.end) - fr(shot.start) + lead);
    const next = sb.shots[i + 1];
    const prev = sb.shots[i - 1];
    const common = {index: i, grain: finish.grain, vignette: finish.vignette, grainPages: finish.grainPages};
    const pre = shot.preroll ?? PREROLL[shot.kind] ?? 0;
    let layer = pre ? (
      // The shot's own clock starts `pre` frames before the cut.
      <Sequence from={-pre} durationInFrames={dur + pre} layout="none">
        <ShotLayer shot={shot} durationFrames={dur + pre} {...common} />
      </Sequence>
    ) : (
      <ShotLayer shot={shot} durationFrames={dur} {...common} />
    );
    if (next && (next.transition === 'whip' || next.transition === 'zoom-blur' || next.transition === 'dip')) {
      layer = (
        <TransitionOut kind={next.transition} durationFrames={dur}>
          {layer}
        </TransitionOut>
      );
    }
    if (next?.transition === 'push-through' && next.rect) {
      layer = (
        <ExitPush rect={next.rect} n={next.overlap ?? 10} durationFrames={dur}>
          {layer}
        </ExitPush>
      );
    }
    let entered: React.ReactNode = (
      <TransitionIn kind={shot.transition} seed={`shot-${i}`} overlap={shot.overlap}>
        {layer}
      </TransitionIn>
    );
    if (shot.transition === 'push-through' && shot.rect) {
      entered = (
        <EnterPush rect={shot.rect} n={shot.overlap ?? 10}>
          {layer}
        </EnterPush>
      );
    }
    if (shot.transition === 'shrink' && shot.rect && prev) {
      const prevDur = Math.max(1, fr(prev.end) - fr(prev.start));
      entered = (
        <>
          {layer}
          <ShrinkCard rect={shot.rect} n={shot.overlap ?? 10}>
            <Freeze frame={prevDur - 1}>
              <ShotLayer shot={prev} durationFrames={prevDur} {...common} index={i - 1} />
            </Freeze>
          </ShrinkCard>
        </>
      );
    }
    // Sub-frame motion blur only where the frame moves fast: an incoming whip/zoom-blur/push/shrink, and the outgoing
    // frames that lead into the next shot's whip/zoom-blur/push.
    const windows: [number, number][] = [];
    if (shot.motionBlur !== false) {
      if (shot.transition === 'whip' || shot.transition === 'zoom-blur') windows.push([0, 5]);
      if (shot.transition === 'push-through' || shot.transition === 'shrink') windows.push([0, shot.overlap ?? 10]);
      if (next?.transition === 'whip' || next?.transition === 'zoom-blur') windows.push([dur - 3, dur]);
      if (next?.transition === 'push-through' && next.rect) windows.push([dur - (next.overlap ?? 10), dur]);
    }
    return (
      <Sequence key={i} from={from} durationInFrames={dur} name={`${i} ${shot.kind}`}>
        {windows.length ? <SubframeBlur windows={windows}>{entered}</SubframeBlur> : entered}
      </Sequence>
    );
  });

  // Subject mattes sit between the "behind" captions and the normal captions.
  const mattes = sb.shots.map((shot, i) => {
    if ((shot.kind !== 'footage' && shot.kind !== 'still') || !shot.media.matte) return null;
    const lead = overlapOf(shot);
    const from = fr(shot.start) - lead;
    const dur = Math.max(1, fr(shot.end) - fr(shot.start) + lead);
    const look = shot.look ? {...shot.look, halftone: false, texture: undefined} : undefined;
    return (
      <Sequence key={`matte-${i}`} from={from} durationInFrames={dur} name={`${i} matte`}>
        <TransitionIn kind={shot.transition} seed={`shot-${i}`} overlap={shot.overlap}>
          <AbsoluteFill style={{filter: gradeFilter()}}>
            <MediaView media={{...shot.media, src: shot.media.matte, alpha: true, volume: 0}} camera={shot.camera} look={look} durationFrames={dur} />
          </AbsoluteFill>
        </TransitionIn>
      </Sequence>
    );
  });

  return (
    <PackContext.Provider value={pack}>
    <KitContext.Provider value={slug ? `projects/${slug}/kit` : 'kit'}>
    <AbsoluteFill style={{background: '#000'}}>
      <GradeDefs saturation={finish.saturation} lift={finish.lift} ceiling={finish.ceiling} gain={finish.gain} />
      <MotionDefs />
      {shots}
      <Captions words={sb.words} phrases={sb.phrases} preset={preset} endAt={captionEnd} layer="behind" cuts={cuts} ease={captionEase} />
      {mattes}
      <ScreenGrid amount={finish.screen ?? 0} />
      <Captions words={sb.words} phrases={sb.phrases} preset={preset} endAt={captionEnd} layer="front" cuts={cuts} ease={captionEase} />

      <Audio src={staticFile(sb.voice)} />
      {sb.music ? (
        <Sequence from={fr(sb.music.start ?? 0)} layout="none">
          <Audio
            src={staticFile(sb.music.src)}
            trimBefore={fr(sb.music.trim ?? 0)}
            volume={(f) => musicGain(sb.music as MusicCue, (f + fr(sb.music?.start ?? 0)) / fps, fps, voiceEnv)}
          />
        </Sequence>
      ) : null}
      {(sb.inserts ?? []).map((ins, i) => {
        // J-cut: the clip's sound starts `pre` early under the VO tail, rising from preDb; L-cut: tails out over `post`.
        const pre = fr(Math.min(ins.pre ?? 0, ins.trim));
        const post = fr(ins.post ?? 0);
        const main = Math.max(1, fr(ins.duration));
        const total = pre + main + post;
        const preDb = ins.preDb ?? -12;
        const level = (f: number) => {
          const edge = Math.min(1, (f + 0.5) / 1.5, (total - f - 0.5) / 1.5); // 1-frame ramps: no pops
          if (f < pre) return dbToGain(preDb * (1 - f / pre)) * edge;
          if (f >= pre + main) return (1 - (f - pre - main) / Math.max(1, post)) * edge;
          return edge;
        };
        return (
          <Sequence key={`ins-${i}`} from={fr(ins.at) - pre} durationInFrames={total} layout="none">
            <Audio src={staticFile(ins.src)} trimBefore={fr(ins.trim) - pre} volume={(f) => dbToGain(ins.db ?? 0) * level(f)} />
          </Sequence>
        );
      })}
      {(sb.sfx ?? []).map((s, i) => {
        const len = s.dur !== undefined ? Math.max(1, fr(s.dur)) : undefined;
        const g = dbToGain(s.db ?? -6);
        return (
          <Sequence key={`sfx-${i}`} from={fr(s.at)} durationInFrames={len} layout="none">
            <Audio
              src={staticFile(s.src)}
              trimBefore={s.trim ? fr(s.trim) : undefined}
              volume={len ? (f) => g * Math.min(1, Math.max(0, (len - f) / 3)) : g}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
    </KitContext.Provider>
    </PackContext.Provider>
  );
};
