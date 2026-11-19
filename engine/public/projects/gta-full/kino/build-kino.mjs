// GTA full cut → Kino project "GTA" (ty-7MsuTvS). The edit as code, like a docu-reel build.mjs, but the output is Kino
// project source: App.tsx (one named root <Sequence> per clip, the shape Kino's timelineEdit writes, so every clip stays
// a draggable timeline item) and captions/vo_a.json + vo_b.json (Kino caption segments, timed from WhisperX words).
// Structure: locked hook (7.0 s) → new VO part A → "The Map" segment (14.6 s, own mix) → new VO part B → end title.
// Run: node public/projects/gta-full/kino/build-kino.mjs   (from the engine folder)
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const OUT = 'C:/Users/Asus/Documents/KinoProjects/ty-7MsuTvS';
const ID = JSON.parse(fs.readFileSync(path.join(here, 'ids.json'), 'utf8'));
const W = JSON.parse(fs.readFileSync(path.join(here, '..', 'words.json'), 'utf8'));

const FPS = 25;
const HOOK = 175; // locked hook, frames
const CUT = 34.95; // VO split between "perfectly." and "Yann": the map plays here
const CUTF = Math.round(CUT * FPS); // 874
const MAP0 = HOOK + CUTF; // 1049
const MAPLEN = 365;
const B0 = MAP0 + MAPLEN; // 1414
const VOLEN = Math.round(78.06 * FPS); // 1952
const END = B0 + (Math.round(77.85 * FPS) - CUTF) + 22; // last word + ~0.9 s on the end title
const f = (t) => (t < CUT ? HOOK + Math.round(t * FPS) : B0 + Math.round(t * FPS) - CUTF);
const w = (i) => W[i].start;
const k = (id) => `kino:${ID[id]}`;
const r3 = (x) => +x.toFixed(3);

// ---------- shots (V1). t = voice seconds where the shot starts; it runs to the next shot. ----------
// cam: [scaleFrom, scaleTo] eased push; step: [voiceT, scale] a step-zoom on a beat word (counts as a cut);
// origin: transform-origin of the push. trim = source seconds. comp = a built graphic instead of footage.
const A = [
  {id: 'a01', t: 0, m: 'R1', trim: 0.0, cam: [1.04, 1.12], label: 'Crash a car — R1 GTA VI Trailer 2'},
  {id: 'a02', t: w(5), m: 'R5', trim: 0.15, cam: [1.0, 1.06], label: 'whole city — R5 Weazel News aerial'},
  {id: 'a03', t: w(7), m: 'R3', trim: 0.85, cam: [1.1, 1.0], label: 'reacts — R3 in-game social feed'},
  {id: 'a04', t: w(8), m: 'R4', trim: 0.9, cam: [1.0, 1.1], label: 'Cops — R4 bodycam raid'},
  {id: 'a05', t: w(9), m: 'R19', trim: 1.3, cam: [1.1, 1.0], label: 'Crowds — R19 bar crowd'},
  {id: 'a06', t: w(10), m: 'R2', trim: 1.25, cam: [1.0, 1.14], label: 'Fire — R2 car burning by police'},
  {id: 'a07', t: w(11), m: 'R18', trim: 0.3, cam: [1.0, 1.16], label: 'Rockstar spent years — R18 the Keys aerial'},
  {id: 'a08', t: w(14), m: 'EUPH', trim: 55.7, rate: 2.0, cam: [1.0, 1.06], label: 'hand-building — Euphoria skeleton to virtual muscles'},
  {id: 'a09', t: w(15), m: 'R15f', img: true, cam: [1.0, 1.06], label: 'every one of those reactions — R15 beach still + boxes'},
  {id: 'a10', t: w(20), m: 'R6', trim: 0.4, cam: [1.0, 1.08], label: 'AI is now learning — R6 Genie 3'},
  {id: 'a10b', t: w(25), m: 'R6', trim: 2.4, cam: [1.06, 1.0], label: 'on its own — R6 Genie 3, a later stroke'},
  {id: 'a11', t: w(28), m: 'R9', trim: 0.3, cam: [1.0, 1.08], label: 'Just by watching — R9 NVIDIA Cosmos grid'},
  {id: 'a12', t: w(31), m: 'R15', trim: 0.6, cam: [1.12, 1.0], dim: 0.45, label: 'world model — R15 wetland, dimmed'},
  {id: 'a13', t: w(36), comp: 'droste', m: 'R10', trim: 0.3, label: 'A simulator inside the AI — R10 Cosmos, Droste dive'},
  {id: 'a14', t: w(41), m: 'A3', trim: 0.4, cam: [1.0, 1.08], label: 'You have one too — A3 boy, looking glass'},
  {id: 'a15', t: w(45), m: 'A4', trim: 2.78, cam: [1.0, 1.04], label: 'glass will shatter — A4 falling glass + prediction'},
  {id: 'a16', t: w(56), m: 'C2ui', trim: 0.0, cam: [1.0, 1.06], step: [w(60), 1.24], origin: '50% 26%', label: 'ChatGPT predicts the next word — C2 laptop'},
  {id: 'a17', t: w(61), comp: 'strip', label: 'next moment — film strip of R16 frames'},
  {id: 'a18', t: w(68), m: 'A27', trim: 1.0, cam: [1.0, 1.04], step: [w(69), 1.2], label: 'Why now — A27 flip clock'},
  {id: 'a19', t: w(70), m: 'R8', trim: 0.5, cam: [1.0, 1.22], origin: '30% 66%', label: 'out of internet — R8 Sutskever NeurIPS slide'},
  {id: 'a20', t: w(74), m: 'sutskever', img: true, cam: [2.0, 2.25], origin: '61% 64%', label: 'peak data — Ilya Sutskever on a 2015 panel (Commons)'},
  {id: 'a20b', t: w(77), m: 'R8', trim: 2.6, label: 'we hit peak data — R8 slide, Data is not growing'},
  {id: 'a21', t: w(81), m: 'A21', trim: 2.0, cam: [1.0, 1.08], label: 'a robot can\'t learn — A21 robot arm'},
  {id: 'a22', t: w(86), m: 'IIHS', trim: 5.62, cam: [1.0, 1.08], label: 'crashing — IIHS 1959 vs 2009 crash test'},
  {id: 'a23', t: w(88), m: 'A32', trim: 0.5, cam: [1.0, 1.12], label: 'a million real cars — A32 archive car field'},
  {id: 'a24', t: w(92), m: 'R9', trim: 2.3, cam: [1.0, 1.05], step: [w(98), 1.18], label: 'rehearse in its head — R9 Cosmos driving'},
  {id: 'a25', t: w(100), comp: 'split', label: 'This split the biggest names — four portraits'},
  {id: 'a26', t: w(107), m: 'R14', trim: 0.9, cam: [1.0, 1.08], label: 'And GTA — R14 Ocean Drive'},
  {id: 'a26b', t: w(109), m: 'R11', trim: 0.6, cam: [1.0, 1.22], label: 'explains it perfectly — R11 ocean aerial (into the map)'},
];
const B = [
  {id: 'b01', t: w(112), m: 'R13', trim: 0.1, cam: [1.0, 1.06], label: 'Yann LeCun — R13 Lex Fridman #416'},
  {id: 'b02', t: w(115), m: 'FR24', trim: 178.2, cam: [1.0, 1.05], label: 'chief AI scientist — France 24 interview'},
  {id: 'b03', t: w(118), m: 'FR24', trim: 63.5, cam: [1.0, 1.08], label: 'quit after twelve years — France 24 anchor + chyron'},
  {id: 'b03b', t: w(122), m: 'R13', trim: 1.35, cam: [1.08, 1.14], label: 'to prove it — R13 LeCun'},
  {id: 'b04', t: w(125), m: 'lecun', img: true, cam: [1.1, 1.0], dim: 0.6, blur: 6, comp: 'count103', label: '$1.03 billion — count over LeCun'},
  {id: 'b05', t: w(129), comp: 'headline', label: 'AMI Labs — TechCrunch headline'},
  {id: 'b06', t: w(138), m: 'feifei', img: true, pos: '55% 12%', cam: [1.0, 1.06], step: [w(146), 1.18], origin: '55% 24%', label: 'Fei-Fei Li (Commons)'},
  {id: 'b07', t: w(147), m: 'STAMP', trim: 1.0, cam: [1.0, 1.06], label: 'just agreed to sell — stamp (Artlist)'},
  {id: 'b08', t: w(153), m: 'amd', img: true, cam: [1.0, 1.32], origin: '46% 31%', label: 'World Labs to AMD — AMD newsroom'},
  {id: 'b09', t: w(157), m: 'R7', trim: 0.0, rate: 0.75, dim: 0.55, comp: 'count82', label: '$8.2 billion — count over R7 Marble'},
  {id: 'b10', t: w(160), m: 'A2', trim: 6.0, cam: [1.0, 1.06], label: 'to build AI — A2 wireframe city'},
  {id: 'b10b', t: w(164), m: 'R7', trim: 2.2, rate: 0.45, cam: [1.0, 1.08], label: 'understands 3D space — R7 World Labs Marble'},
  {id: 'b11', t: w(167), m: 'R18', trim: 2.0, dim: 0.74, blur: 8, cam: [1.0, 1.08], label: 'Here\'s the twist — the GTA map, dimmed and soft'},
  {id: 'b12', t: w(170), m: 'R12', trim: 0.0, rate: 0.9, cam: [1.06, 1.0], label: 'In GTA, the whole — R12 bikes + news'},
  {id: 'b12b', t: w(174), m: 'R17', trim: 0.1, cam: [1.0, 1.1], label: 'reactive world — R17 police lights'},
  {id: 'b13', t: w(176), m: 'A10', trim: 0.6, cam: [1.0, 1.1], label: 'runs on a console — A10 controller'},
  {id: 'b14', t: w(180), m: 'A31', trim: 5.0, cam: [1.0, 1.05], step: [w(184), 1.16], label: 'In real life — A31 street'},
  {id: 'b15', t: w(188), m: 'A1', trim: 0.8, rate: 1.5, cam: [1.1, 1.24], label: 'eyes — A1 eye opens'},
  {id: 'b16', t: w(189), m: 'A11', trim: 2.8, cam: [1.0, 1.08], label: 'Cameras — A11 lens'},
  {id: 'b17', t: w(190), m: 'A28', trim: 3.0, cam: [1.0, 1.08], label: 'Sensors — A28 traffic data'},
  {id: 'b18', t: w(191), m: 'WELD', trim: 1.0, cam: [1.0, 1.08], label: 'Machines — welding sparks'},
  {id: 'b19', t: w(192), m: 'A30', trim: 3.0, cam: [1.0, 1.06], scan: true, label: 'Real-world data — A30 crossing + scan'},
  {id: 'b20', t: w(194), m: 'A33', trim: 5.1, cam: [1.0, 1.08], label: 'Somebody has to build them — A33 workshop'},
  {id: 'b21', t: w(199), comp: 'cta', label: 'Comment WORLD — CTA'},
  {id: 'b22', t: w(207), m: 'A13', trim: 2.1, cam: [1.0, 1.08], label: 'AI\'s eyes — A13 glasses'},
  {id: 'b23', t: w(211), comp: 'india', label: 'where India stands — map'},
  {id: 'b24', t: w(216), m: 'A14', trim: 4.0, cam: [1.0, 1.1], label: 'the last revolution — A14 Mumbai night'},
  {id: 'b25', t: w(220), m: 'A15', trim: 6.5, cam: [1.0, 1.06], label: 'we assembled — A15 workshop'},
  {id: 'b26', t: w(222), m: 'A33', trim: 9.0, dim: 0.7, blur: 5, cam: [1.0, 1.07], label: 'This one, we can build — end title over hands building'},
];
const span = (list, endF) => list.map((s, i) => ({...s, from: i === 0 && list === A ? HOOK : f(s.t), to: i + 1 < list.length ? f(list[i + 1].t) : endF}));
const shots = [...span(A, MAP0), ...span(B, END)];
for (const s of shots) if (s.to - s.from < 6) throw new Error(`${s.id} is ${s.to - s.from} frames`);

// ---------- JSX helpers ----------
const ease = (a, b, from, to, e = 'EASE.move') => `interpolate(frame, [${from}, ${to}], [${a}, ${b}], { ...CLAMP, easing: ${e} })`;
const scaleExpr = (s) => {
  if (!s.cam) return null;
  const [a, b] = s.cam;
  if (!s.step) return ease(a, b, s.from, s.to);
  const at = f(s.step[0]);
  if (!(s.from < at && at + 3 < s.to)) throw new Error(`${s.id}: step-zoom at frame ${at} is outside its shot ${s.from}–${s.to}`);
  const mid = r3(a + (b - a) * ((at - s.from) / (s.to - s.from)));
  return `interpolate(frame, [${s.from}, ${at}, ${at + 3}, ${s.to}], [${a}, ${mid}, ${s.step[1]}, ${r3(s.step[1] + 0.03)}], { ...CLAMP, easing: EASE.move })`;
};
const filterOf = (s) => {
  const parts = ['GRADE'];
  if (s.dim) parts.push(`"brightness(${r3(1 - s.dim)})"`);
  if (s.blur) parts.push(`"blur(${s.blur}px)"`);
  return parts.length === 1 ? 'GRADE' : `[${parts.join(', ')}].join(" ")`;
};
const mediaStyle = (s) =>
  `{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",${s.pos ? ` objectPosition: "${s.pos}",` : ''} zIndex: 1, filter: ${filterOf(s)}${
    scaleExpr(s) ? `, scale: ${scaleExpr(s)}` : ''}${s.origin ? `, transformOrigin: "${s.origin}"` : ''} }`;
const seq = (name, from, dur, body, extra = '') =>
  `<Sequence name=${JSON.stringify(name)} from={${from}} durationInFrames={${dur}}${extra} layout="none">${body}</Sequence>`;

const out = [];
const overlays = [];
const Z = 'style={{ zIndex: 3 }}';
// Hook (locked master, with its own mix and captions).
out.push(seq('HOOK (locked 2026-10-22)', 0, HOOK, `<Video src="${k('HOOK')}" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }} />`));
// The Map (finished segment, own VO + music + captions).
out.push(seq('THE MAP — Side one / Side two (segment)', MAP0, MAPLEN, `<Video src="${k('MAP')}" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }} />`));

for (const s of shots) {
  const dur = s.to - s.from;
  const name = `${s.id} · ${s.label}`;
  const trimF = Math.round((s.trim ?? 0) * FPS);
  if (s.comp === 'droste') {
    out.push(seq(name, s.from, dur, `<Droste src="${k(s.m)}" trimBefore={${trimF}} style={{ zIndex: 1 }} />`));
  } else if (s.comp === 'strip') {
    out.push(seq(name, s.from, dur, `<FilmStrip frames={["${k('R16a')}", "${k('R16b')}", "${k('R16c')}"]} next="${k('R16d')}" fillAt={${f(w(67)) - s.from}} style={{ zIndex: 1 }} />`));
  } else if (s.comp === 'split') {
    out.push(seq(name, s.from, dur, `<SplitGrid people={[{ src: "${k('altman')}", name: "Sam Altman", focus: "55% 28%" }, { src: "${k('zuckerberg')}", name: "Mark Zuckerberg", focus: "50% 25%" }, { src: "${k('lecun')}", name: "Yann LeCun", focus: "71% 20%" }, { src: "${k('feifei')}", name: "Fei-Fei Li", focus: "55% 16%" }]} splitAt={${f(w(101)) - s.from}} style={{ zIndex: 1 }} />`));
  } else if (s.comp === 'headline') {
    out.push(seq(name, s.from, dur, `<Headline source="TechCrunch" date="Anna Heim · March 9, 2026" before={"Yann LeCun’s AMI Labs raises $1.03B"} marked="to build world models" markAt={${f(w(134)) - s.from}} style={{ zIndex: 1 }} />`));
  } else if (s.comp === 'india') {
    // Kino "Country Map" template (night, film type, no title): offset 2.1 s so the slot shows the end of the dive
    // landing on India (the template's dive ends at 3.9 s).
    out.push(seq(name, s.from, dur, `<div name="Country Map" style={{ position: "absolute", inset: 0, zIndex: 1 }}><Sequence from={-${Math.round(2.1 * FPS)}} layout="none"><CountryMapProject {...countryMapProjectDefaults} country="India" title="none" facts="" showCapital={false} neighbors={true} flag={false} accent="#d8141c" zoom={1} look="night" /></Sequence></div>`));
  } else if (s.comp === 'cta') {
    // Kino "Word Tunnel" template: WORLD on four walls rushing at the viewer, red ground, film type.
    out.push(seq(name, s.from, dur, `<div name="Word Tunnel · WORLD" style={{ position: "absolute", inset: 0, zIndex: 1 }}><WordTunnelProject {...wordTunnelProjectDefaults} text="WORLD" preset="custom" customColors={{ ground: "#d8141c", ink: "#111111", panel: "#c4121a" }} speed={1.6} /></div>`));
  } else if (s.comp === 'slate' || s.comp === 'end') {
    out.push(seq(name, s.from, dur, `<div name="Slate" style={{ position: "absolute", inset: 0, zIndex: 1, background: INK.canvasDark }} />`));
  } else {
    const tag = s.img
      ? `<Img src="${k(s.m)}" style={${mediaStyle(s)}} />`
      : `<Video src="${k(s.m)}" trimBefore={${trimF}}${s.rate ? ` playbackRate={${s.rate}}` : ''} muted style={${mediaStyle(s)}} />`;
    out.push(seq(name, s.from, dur, tag));
  }
  // Built graphics riding on a shot.
  if (s.comp === 'count103') overlays.push(seq('$1.03 billion — count', s.from, dur, `<Count value={1.03} decimals={2} unit="billion" landAt={${f(w(128)) - s.from}} ${Z} />`));
  if (s.comp === 'count82') overlays.push(seq('$8.2 billion — count', s.from, dur, `<Count value={8.2} decimals={1} unit="billion" landAt={${f(w(159)) - s.from}} ${Z} />`));
  if (s.scan) overlays.push(seq('Real-world data — scan', s.from, dur, `<Scan ${Z} />`));
}

// Tags, boxes, highlights, prediction (zIndex 3). follow(): a graphic drawn on a plate rides that plate's camera.
const follow = (s, body) => scaleExpr(s) ? `<div name="Follow plate" style={{ position: "absolute", inset: 0, zIndex: 3, scale: ${scaleExpr(s)}, transformOrigin: "${s.origin ?? '50% 50%'}" }}>${body}</div>` : body;
const at = (t, s) => f(t) - s.from;
const S = Object.fromEntries(shots.map((s) => [s.id, s]));
const tag = (id, title, sub, extra = '') => overlays.push(seq(`Tag · ${title}`, S[id].from, S[id].to - S[id].from, `<NameTag title=${JSON.stringify(title)} sub=${JSON.stringify(sub)}${extra} ${Z} />`));
tag('a08', 'Euphoria', 'NaturalMotion · physics behind GTA IV');
tag('a10', 'Genie 3', 'Google DeepMind');
tag('a11', 'Cosmos', 'NVIDIA');
tag('a19', 'Ilya Sutskever', 'NeurIPS 2024', ' x={0.6} y={0.86}');
tag('a20', 'Ilya Sutskever', 'OpenAI co-founder', ' x={0.66} y={0.8}');
tag('a22', 'IIHS crash test', '1959 Bel Air vs 2009 Malibu');
tag('a24', 'Cosmos', 'NVIDIA · simulated driving');
tag('b01', 'Yann LeCun', 'Meta’s chief AI scientist');
tag('b10b', 'Marble', 'World Labs');
tag('b06', 'Fei-Fei Li', 'Stanford · ImageNet');
tag('b08', 'AMD newsroom', 'September 28, 2026', ' y={0.86}');
overlays.push(seq('Boxes · every one of those reactions', S.a09.from, S.a09.to - S.a09.from,
  follow(S.a09, `<Boxes boxes={[{ x: 0.125, y: 0.46, w: 0.24, h: 0.52, at: ${at(w(15), S.a09)} }, { x: 0.405, y: 0.465, w: 0.05, h: 0.2, at: ${at(w(16), S.a09)} }, { x: 0.585, y: 0.46, w: 0.08, h: 0.22, at: ${at(w(18), S.a09)} }, { x: 0.83, y: 0.67, w: 0.16, h: 0.3, at: ${at(w(19), S.a09)} }]} ${Z} />`)));
overlays.push(seq('Prediction · glass path + ghost shatter', S.a15.from, S.a15.to - S.a15.from,
  follow(S.a15, `<Predict x={0.42} yTop={0.3} yFloor={0.76} at={${at(w(46), S.a15)}} ghostAt={${at(w(50), S.a15)}} hideAt={${at(w(55), S.a15)}} ${Z} />`)));
overlays.push(seq('Highlight · We have but one internet', S.a19.from, S.a19.to - S.a19.from,
  follow(S.a19, `<Highlight x={0.088} y={0.635} w={0.29} h={0.058} at={${at(w(73), S.a19)}} ${Z} />`)));
overlays.push(seq('Highlight · Data is not growing', S.a20b.from, S.a20b.to - S.a20b.from,
  `<Highlight x={0.04} y={0.548} w={0.235} h={0.058} at={${at(w(79), S.a20b)}} ${Z} />`));
overlays.push(seq('Highlight · AMD to Acquire World Labs', S.b08.from, S.b08.to - S.b08.from,
  follow(S.b08, `<Highlight x={0.322} y={0.272} w={0.284} h={0.05} at={${at(w(156), S.b08)}} color="rgba(216,20,28,0.55)" ${Z} />`)));

// Finish over the new footage only (the hook and the map carry their own).
overlays.push(seq('Finish · grain + vignette (part 1)', HOOK, MAP0 - HOOK, `<Finish style={{ zIndex: 9 }} />`));
overlays.push(seq('Finish · grain + vignette (part 2)', B0, END - B0, `<Finish style={{ zIndex: 9 }} />`));

// ---------- audio ----------
const audio = [];
const db = (x) => r3(10 ** (x / 20));
audio.push(seq('VO · part 1 (Artlist Gloom)', HOOK, CUTF, `<Audio src="${k('VO')}" data-kino-caption-owner="/captions/vo_a.json" />`));
audio.push(seq('VO · part 2 (Artlist Gloom)', B0, VOLEN - CUTF, `<Audio src="${k('VO')}" trimBefore={${CUTF}} data-kino-caption-owner="/captions/vo_b.json" />`));
// Music: Theatre of Delays "Pulse". Part 1 rides the full beat (90 s on, ≈ −9 LUFS) 24 dB down, lifted in the breathers;
// part 2 takes the last 43 s so the track's own ending lands on the end title; it drops out for "Here's the twist."
const bedA = db(-24), liftA = db(-15);
const breathsA = [[W[10].end, W[11].start], [W[40].end, W[41].start], [W[55].end, W[56].start], [W[99].end, W[100].start]];
const ptsA = [[HOOK, 0], [HOOK + 8, bedA]];
for (const [a, b] of breathsA) ptsA.push([f(a), bedA], [f(a) + 4, liftA], [f(b) - 2, liftA], [f(b) + 3, bedA]);
ptsA.push([MAP0 - 12, bedA], [MAP0, 0]);
const rising = (pts, name) => pts.forEach((p, i) => { if (i && !(p[0] > pts[i - 1][0])) throw new Error(`${name}: volume keyframes not increasing at ${p[0]}`); });
const vol = (pts) => `interpolate(frame, [${pts.map((p) => p[0]).join(', ')}], [${pts.map((p) => p[1]).join(', ')}], CLAMP)`;
rising(ptsA, 'music A');
audio.push(seq('Music · Pulse — part 1 (Theatre of Delays)', HOOK, MAP0 - HOOK, `<Audio src="${k('PULSE')}" trimBefore={${90 * FPS}} volume={${vol(ptsA)}} />`));
const bedB = db(-21);
const ptsB = [[B0, 0], [B0 + 10, bedB], [f(w(167)) - 2, bedB], [f(w(167)) + 4, 0], [f(w(170)) - 1, 0], [f(w(170)), db(-17)], [f(w(170)) + 25, bedB], [f(w(222)), bedB], [f(w(222)) + 6, db(-15)], [END - 6, db(-15)], [END, 0]];
rising(ptsB, 'music B');
audio.push(seq('Music · Pulse — part 2 (Theatre of Delays)', B0, END - B0, `<Audio src="${k('PULSE')}" trimBefore={${242 * FPS}} volume={${vol(ptsB)}} />`));
// SFX: peak one frame after the picture event.
const sfx = (name, id, t, gainDb, lead = 0) => {
  const from = Math.max(0, f(t) - Math.round(lead * FPS) + 1);
  audio.push(seq(`SFX · ${name}`, from, Math.min(75, END - from), `<Audio src="${k(id)}" volume={${db(gainDb)}} />`));
};
sfx('impact — Fire', 'sfx_impact2', w(10), -12);
sfx('whoosh — Rockstar', 'sfx_whoosh1', w(11), -16);
sfx('glitch — AI is now learning', 'sfx_glitch', w(20), -16);
sfx('deep impact — world model', 'sfx_deepimpact', w(34), -14);
sfx('glass — the floor', 'sfx_glass', w(55), -9, 0.41);
sfx('tape stop — Why now', 'sfx_tapestop', w(68), -18, 1.0);
sfx('thud — out of internet', 'sfx_thud', w(73), -12);
sfx('impact — IIHS crash', 'sfx_impact1', w(86) + 0.3, -11);
sfx('whoosh — split', 'sfx_whoosh2', w(101), -12);
sfx('air whoosh — into the map', 'sfx_airwhoosh', CUT - 0.2, -14);
sfx('impact — $1.03B lands', 'sfx_impact2', w(128), -13);
sfx('stamp thud — agreed to sell', 'sfx_thud', w(147) + 0.5, -10);
sfx('impact — $8.2B lands', 'sfx_deepimpact', w(159), -12);
sfx('riser — into the twist', 'sfx_riser', w(170), -15, 2.43);
sfx('sub drop — In GTA', 'sfx_subdrop', w(170), -12);
sfx('glitch — Sensors', 'sfx_glitch', w(190), -17);
sfx('whoosh — CTA', 'sfx_airwhoosh', w(199), -13);
sfx('punch — build', 'sfx_punch', w(226), -9);
sfx('sub drop — build', 'sfx_subdrop', w(226), -12);

// ---------- captions (Kino caption-segment JSON; words timed from WhisperX) ----------
// [fromWord, toWord, layout, per-word style map {index: {size, mark, color, slam}}, base style for the phrase]
const P = [
  [0, 2, {mode: 'center', y: 0.5}, {0: {size: 'L'}}, {}],
  [3, 7, {mode: 'center', y: 0.22}, {6: {size: 'L'}, 7: {size: 'L', mark: 'yellow'}}, {}],
  [8, 8, {mode: 'free', x: 0.7, y: 0.5, align: 'left'}, {8: {size: 'XL'}}, {}],
  [9, 9, {mode: 'free', x: 0.3, y: 0.5, align: 'right'}, {9: {size: 'XL'}}, {}],
  [10, 10, {mode: 'center', y: 0.5}, {10: {size: 'XL', mark: 'black', slam: true}}, {}],
  [11, 13, {mode: 'stack', x: 0.06, y: 0.24, align: 'left'}, {11: {size: 'L'}}, {mark: 'black'}],
  [14, 14, {mode: 'center', y: 0.16}, {14: {size: 'L'}}, {color: 'black'}],
  [15, 19, {mode: 'center', y: 0.16}, {19: {size: 'L', mark: 'yellow'}}, {color: 'black'}],
  [20, 27, {mode: 'center', y: 0.17}, {23: {size: 'L', mark: 'yellow'}}, {color: 'black'}],
  [28, 30, {mode: 'center', y: 0.5}, {30: {size: 'L'}}, {mark: 'black'}],
  [31, 35, {mode: 'center', y: 0.5}, {34: {size: 'XL'}, 35: {size: 'XL', slam: true}}, {}],
  [36, 40, {mode: 'center', y: 0.14}, {37: {size: 'L'}}, {mark: 'black'}],
  [41, 44, {mode: 'stack', x: 0.94, y: 0.5, align: 'right'}, {43: {size: 'L'}, 44: {size: 'L'}}, {color: 'black'}],
  [45, 50, {mode: 'free', x: 0.6, y: 0.3, align: 'left'}, {48: {size: 'L'}, 50: {size: 'L', color: 'red'}}, {color: 'black'}],
  [51, 55, {mode: 'free', x: 0.6, y: 0.3, align: 'left'}, {55: {size: 'L'}}, {color: 'black'}],
  [56, 60, {mode: 'stack', x: 0.03, y: 0.5, align: 'left'}, {56: {size: 'L'}, 60: {size: 'L', mark: 'white'}}, {}],
  [61, 67, {mode: 'center', y: 0.18}, {67: {size: 'L', mark: 'red'}}, {}],
  [68, 69, {mode: 'free', x: 0.06, y: 0.5, align: 'left'}, {69: {size: 'XL'}}, {mark: 'black'}],
  [70, 73, {mode: 'free', x: 0.94, y: 0.3, align: 'right'}, {73: {size: 'L', color: 'red'}}, {color: 'black'}],
  [74, 80, {mode: 'free', x: 0.95, y: 0.3, align: 'right'}, {79: {size: 'L', mark: 'red'}, 80: {size: 'L', mark: 'red'}}, {mark: 'black'}],
  [81, 85, {mode: 'center', y: 0.16}, {84: {size: 'L'}, 85: {size: 'L'}}, {color: 'black'}],
  [86, 87, {mode: 'center', y: 0.16}, {87: {size: 'L'}}, {mark: 'black'}],
  [88, 91, {mode: 'center', y: 0.5}, {89: {size: 'XL'}}, {mark: 'black'}],
  [92, 99, {mode: 'center', y: 0.5}, {95: {size: 'L'}, 98: {size: 'L'}}, {mark: 'black'}],
  [100, 106, {mode: 'center', y: 0.84}, {101: {size: 'XL', mark: 'red', slam: true}}, {mark: 'black'}],
  [107, 111, {mode: 'center', y: 0.5}, {108: {size: 'XL'}}, {mark: 'black'}],
  // part B (skips the words a tag, count or headline already shows: 112–117, 125–137, 138–139, 153–159)
  [118, 124, {mode: 'free', x: 0.95, y: 0.42, align: 'right'}, {120: {size: 'L'}, 121: {size: 'L'}}, {mark: 'black'}],
  [140, 146, {mode: 'free', x: 0.94, y: 0.5, align: 'right'}, {143: {size: 'L'}, 146: {size: 'L', mark: 'yellow'}}, {}],
  [147, 152, {mode: 'center', y: 0.18}, {148: {size: 'L'}, 150: {size: 'L'}}, {mark: 'black'}],
  [160, 166, {mode: 'center', y: 0.2}, {165: {size: 'XL'}, 166: {size: 'XL'}}, {mark: 'black'}],
  [167, 169, {mode: 'center', y: 0.5}, {169: {size: 'XL', mark: 'red', slam: true}}, {}],
  [170, 175, {mode: 'center', y: 0.2}, {174: {size: 'L'}}, {mark: 'black'}],
  [176, 179, {mode: 'center', y: 0.8}, {179: {size: 'L'}}, {}],
  [180, 187, {mode: 'center', y: 0.2}, {181: {size: 'L'}, 182: {size: 'L'}}, {mark: 'black'}],
  [188, 188, {mode: 'center', y: 0.16}, {188: {size: 'XL'}}, {}],
  [189, 189, {mode: 'free', x: 0.06, y: 0.5, align: 'left'}, {189: {size: 'XL'}}, {}],
  [190, 190, {mode: 'center', y: 0.5}, {190: {size: 'XL', mark: 'black'}}, {}],
  [191, 191, {mode: 'free', x: 0.94, y: 0.5, align: 'right'}, {191: {size: 'XL'}}, {}],
  [192, 193, {mode: 'center', y: 0.5}, {192: {size: 'L'}, 193: {size: 'L'}}, {mark: 'black'}],
  [194, 198, {mode: 'center', y: 0.8}, {197: {size: 'L'}, 198: {size: 'L'}}, {}],
  [199, 206, {mode: 'center', y: 0.5}, {200: {size: 'XXL', slam: true}}, {}],
  [207, 210, {mode: 'stack', x: 0.06, y: 0.5, align: 'left'}, {209: {size: 'L'}, 210: {size: 'L'}}, {}],
  [211, 215, {mode: 'center', y: 0.84}, {213: {size: 'XL'}}, {}],
  [216, 219, {mode: 'center', y: 0.5}, {219: {size: 'L'}}, {}],
  [220, 221, {mode: 'center', y: 0.8}, {221: {size: 'L'}}, {mark: 'black'}],
  [222, 226, {mode: 'center', y: 0.5}, {224: {size: 'XL'}, 225: {size: 'XL'}, 226: {size: 'XL', mark: 'red', slam: true}}, {}],
];
// The CTA sits on red: its words go white on black bars, except the slammed WORLD.
P.find((p) => p[0] === 199)[4] = {mark: 'black'};
P.find((p) => p[0] === 199)[3][200] = {size: 'XXL', slam: true};

const segsA = [];
const segsB = [];
P.forEach(([a, b, layout, per, base], i) => {
  const next = P[i + 1];
  const start = f(w(a));
  const lastEnd = f(W[b].end);
  let end = Math.min(lastEnd + 20, next ? f(w(next[0])) : END);
  if (a < 112 && end > MAP0) end = MAP0;
  if (a >= 222) end = END;
  const words = [];
  for (let j = a; j <= b; j++) {
    const st = {...base, ...(per[j] ?? {})};
    const wf = f(w(j)) - start;
    words.push({text: W[j].text, from: wf, durationInFrames: end - start - wf, ...st});
  }
  const seg = {id: `p${String(i + 1).padStart(2, '0')}`, from: start, durationInFrames: end - start, zIndex: 5, words, layout, style: {}};
  (a < 112 ? segsA : segsB).push(seg);
});
for (const s of [...segsA, ...segsB]) if (s.durationInFrames < 6) throw new Error(`${s.id} too short`);
fs.mkdirSync(path.join(OUT, 'captions'), {recursive: true});
const capJson = (name, segs, mediaId) => fs.writeFileSync(path.join(OUT, 'captions', name), JSON.stringify({version: 1, mediaId, ownerId: `/captions/${name}`, segments: segs}, null, 1));
capJson('vo_a.json', segsA, ID.VO);
capJson('vo_b.json', segsB, ID.VO);

// One literal caption clip per phrase, named by its words (Kino can cut, move and trim each one).
const caps = [...segsA.map((g) => [g, 'capA']), ...segsB.map((g) => [g, 'capB'])].map(([g, fn]) =>
  seq(g.words.map((x) => x.text).join(' '), g.from, g.durationInFrames, `<MetroCaption segment={${fn}("${g.id}")} />`));

// ---------- App.tsx ----------
const app = `// Generated by docu-reel/engine/public/projects/gta-full/kino/build-kino.mjs — edit there and re-run, or edit freely here.
import React from "react";
import { Img, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Video, Audio } from "@remotion/media";
import { CLAMP, EASE, GRADE, INK } from "./lib/style";
import { NameTag } from "./components/NameTag";
import { Boxes } from "./components/Boxes";
import { Predict } from "./components/Predict";
import { FilmStrip } from "./components/FilmStrip";
import { Highlight } from "./components/Highlight";
import { Count } from "./components/Count";
import { SplitGrid } from "./components/SplitGrid";
import { Headline } from "./components/Headline";
import { Droste } from "./components/Droste";
import { Finish } from "./components/Finish";
import { Scan } from "./components/Scan";
import WordTunnelProject, { defaultProps as wordTunnelProjectDefaults } from "./imports/catalog-word-tunnel/App.tsx";
import CountryMapProject, { defaultProps as countryMapProjectDefaults } from "./imports/catalog-country-map/App.tsx";
import { MetroCaption, CaptionSegment } from "./components/MetroCaption";
import voA from "./captions/vo_a.json";
import voB from "./captions/vo_b.json";

const capA = (id: string) => voA.segments.find((s) => s.id === id) as CaptionSegment;
const capB = (id: string) => voB.segments.find((s) => s.id === id) as CaptionSegment;

export default function GeneratedScene() {
  const frame = useCurrentFrame();
  return <>
    ${out.join('\n    ')}
    ${overlays.join('\n    ')}
    ${caps.join('\n    ')}
    ${audio.join('\n    ')}
  </>;
}
`;
fs.writeFileSync(path.join(OUT, 'App.tsx'), app);
console.log(`${shots.length} shots + hook + map, ${overlays.length} graphics, ${audio.length} audio, ${segsA.length + segsB.length} caption phrases; END ${END} f = ${(END / FPS).toFixed(2)} s`);
const durs = shots.map((s) => (s.to - s.from) / FPS).sort((a, b) => a - b);
console.log(`shot median ${durs[Math.floor(durs.length / 2)].toFixed(2)} s, min ${durs[0].toFixed(2)}, max ${durs[durs.length - 1].toFixed(2)}`);
// Shot list with exact source windows, for RECEIPTS.md / CREDITS.md and QA.
fs.writeFileSync(path.join(here, 'shots.json'), JSON.stringify(shots.map((s) => ({id: s.id, label: s.label, media: s.m ?? s.comp, from: s.from, to: s.to,
  srcIn: s.trim ?? null, srcOut: s.trim != null ? r3(s.trim + ((s.to - s.from) / FPS) * (s.rate ?? 1)) : null})), null, 1));
