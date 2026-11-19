// Generates the unrolled App.tsx + caption JSON for Kino project VX6YzHUiiH (Fei-Fei Li — AMD, edo pack, Gloom VO).
// node kino_build.mjs  — writes straight into the Kino mount.
import { readFileSync, writeFileSync } from "node:fs";

const ROOT = process.env.KINO_MOUNT || "<your Kino project mountDir>"; // example from the Fei-Fei reel (project VX6YzHUiiH)
const VO = "c97d0980-6d21-4dfe-b96f-685b85e9904d"; // Gloom, 71.34 s (Brian removed)
const CAP = `/captions/${VO}.json`;
const FPS = 30;
const END = 2181; // "chatbots." ends 2138; the CTA holds to the last frame, no end card
const VO_LEN = 2141;
const WORDS = JSON.parse(readFileSync("./engine/public/projects/feifei/VO_Gloom_words.json", "utf8"));

// media: id + source size (for crops)
const M = {
  AMD: ["ee9eaf84-7043-46a8-9f12-3b61df3c94a8", 1866, 1080], // AMD Advancing AI 2026 opening (CG chips / data centre only)
  JI: ["d2c868b2-65f4-4538-864a-59cb1d9bff88", 1920, 1080], // World Labs "Just Imagine" (real BTS + Fei-Fei only)
  BI: ["ebde2338-2a70-46b6-bdd4-703fee6bfbe1", 1280, 720], // Business Insider dry cleaning
  MT: ["01e1a7a9-86ad-4a2d-8b89-1b7d22087040", 1280, 720], // Amazon Mechanical Turk intro
  HN: ["aaab3966-5f4c-4026-b9db-ac2ecca17e2e", 1920, 1080], // Hinton Nobel
  SI: ["04c831a7-45ec-4be0-b0c6-c1a6cb7b0fed", 1920, 1080], // Stanford SIEPR
  T24: ["f2492101-ba76-4ff3-9b50-742ce66253f0", 1920, 1080], // TED 2024
  T15: ["78dc843d-275d-4388-982c-90353c3e128d", 1280, 720], // TED 2015
  MB: ["f2f4c813-6e9a-46cd-86ec-f16c0642d8ab", 1620, 1080], // World Labs "Introducing Marble" (the real 3D world tool)
  WL: ["f17ab820-3466-457a-bc4c-f5449705244b", 1920, 1080], // Welch Labs AlexNet
  PR: ["4642f0ae-4bb0-49fc-8049-19c06016cb21", 1920, 1080], // Princeton
  CT: ["21c99e4a-a274-41b8-906f-ebef03df828b", 1920, 1080], // Caltech
  BT: ["8fcbc08f-d809-4b24-9e80-5c37b05836b0", 1920, 1080], // Back to the Future
};
const RC = {
  cleaner: "fbe0ce7f-e472-4258-8ba2-bb37cef4bf11", useful: "9d39c89b-41bd-4469-ba2a-e254e0411011",
  cvpr: "55575c46-d037-4137-855e-c1f36cb04159", deal: "ac6aca94-ade6-4f28-8f8e-a27308bc1a6e",
  // real 2012 + essay receipts (rcpt/make2.py): AlexNet paper p.1 (NeurIPS), NYT 2012-11-23, Fei-Fei Li's essay
  alexnet: "664c3f83-09f2-4243-a83d-87a8cf2f1dcb", nyt: "21c6982e-a4c0-4fdf-96b8-07d6e984f2a4",
  essayT: "fc5ef97b-a557-4305-ac84-d2070003e673", essayQ: "e691b155-fad0-4755-98e5-09fcfacca318",
};
// silent 1440x1080 motion inserts: each replaces the picture under it, captions off for its words
const INS = {
  workers: "47ded9fe-e8e1-4cee-907b-677ad5bc9a6c", // 176 f · 19.50–25.37 s · words 59–68
  deal: "65e274ac-0258-4485-8c4b-1b411e27cc3d", // 112 f · 40.25–43.98 s · words 117–125, straight into the pivot slate
  blueprint: "bfbd35b0-093f-4144-891a-127286819f07", // 182 f · 62.25–68.32 s · words 184–202, then the CTA
};

// footage = graded + push ≤ ×1.05 (crop: {cx, cy, z} in source px, z = zoom over cover); page = JSX;
// fx = FX-lab scene or motion insert that carries its own finish (beats = its internal picture changes, for pacing)
const V = (k, t, label, o = {}) => ({ k: "vid", m: k, t, label, ...o });
const P = (label, jsx) => ({ k: "page", label, jsx });
const F = (label, jsx, beats = []) => ({ k: "page", fx: true, label, jsx, beats });
const I = (label, id, beats) => F(label, `<Video src="kino:${id}" muted objectFit="cover" style={{ width: "100%", height: "100%" }} />`, beats);
const R = (label, rc, props = "") => P(label, `<Receipt src="kino:${RC[rc]}"${props ? " " + props : ""} />`);
const TEAM = { cx: 960, cy: 422, z: 2.04 }; // the World Labs team photo inside JI 306.5–309
const BIC = { cx: 560, cy: 300, z: 1.25 }; // keeps the Business Insider bug (bottom right) out of frame
const ANC = { cx: 1000, cy: 470, z: 1.35 }; // Stanford SIEPR interview: Fei-Fei frontal, eyes on the upper third, red banner out of frame

// The Brian cut warped onto the Gloom word timings (gloom/warp.mjs), re-cut around the inserts and FX-lab scenes.
const CUTS = [
  // hook: a chip company, $8.2 billion, forty people
  [0, V("AMD", 1.6, "Chip close-up")],
  [10, V("AMD", 7, "Chip grid")],
  [20, V("AMD", 15, "Chip wave")],
  [34, V("AMD", 23, "Data-centre towers")],
  [61, V("AMD", 42.5, "Chip wall")],
  [76, V("AMD", 55, "Data centre")],
  [92, V("JI", 307, "World Labs team photo", { crop: TEAM })],
  [110, V("JI", 178, "World Labs crew")],
  [123, V("SI", 3379.9, "Fei-Fei Li (anchor)", { crop: { ...ANC, z: 1.3 } })],
  [152, V("AMD", 51.2, "A chip")],
  // "Meet Fei-Fei Li.": FEI-FEI LI behind her head
  [168, F("FX – FEI-FEI LI name reveal", `<FeiFeiReveal subtitle={false} />`)],
  // dry cleaner
  [202, V("BI", 30.7, "Pressing a garment", { crop: BIC })],
  [217, V("BI", 52, "Dry-cleaning drum", { crop: BIC })],
  [230, R("Receipt – young Fei-Fei at the cleaner", "cleaner")],
  [261, V("BI", 88.2, "Hands on a jacket", { crop: BIC })],
  [269, V("BI", 84, "Suit press", { crop: BIC })],
  [281, V("BI", 99.7, "Shirts on the rack", { crop: BIC })],
  [294, V("SI", 1383, "Fei-Fei close-up")],
  [311, V("SI", 1404, "Fei-Fei close-up")],
  [323, V("SI", 1414, "Fei-Fei close-up")],
  [345, V("PR", 34.5, "Princeton aerial")],
  [359, V("PR", 25, "Princeton chapel")],
  [373, V("CT", 10.5, "Caltech")],
  [387, V("CT", 58.5, "Caltech graduate")],
  // ImageNet
  [406, V("T15", 420, "Fei-Fei on the TED stage")],
  [437, V("MT", 119, "Labeling cat / dog", { dim: 0.5 })],
  [450, V("T15", 105, "Photo collage")],
  [463, V("T15", 555, "Image grid")],
  [486, V("T15", 600, "A model (CNN)")],
  [508, V("T15", 450, "IMAGENET")],
  [529, V("PR", 20.5, "Princeton hall")],
  [542, V("PR", 23, "Princeton arch")],
  [554, R("Receipt – faculty said no", "useful", `boxes={[{ x: 261, y: 553, w: 954, h: 162, mode: "dark" }]} boxAt={8}`)],
  [585, I("Insert – workers map", INS.workers, [38, 93, 160])],
  // 2009 / 2012
  [761, V("T15", 150, "Fei-Fei on the TED stage")],
  [789, R("Receipt – CVPR 2009", "cvpr", `focus={{ x: 722, y: 1080 }} to={{ x: 720, y: 1080 }} zoom={1.6} boxes={[{ x: 668, y: 998, w: 108, h: 24, mode: "dark" }]} boxAt={9} dim={0.42}`)],
  [834, R("Receipt – the AlexNet paper", "alexnet", `boxes={[{ x: 114, y: 34, w: 1211, h: 61, mode: "dark", at: 12 }]} dim={0.35}`)],
  [882, R("Receipt – trained on ImageNet", "alexnet", `focus={{ x: 540, y: 620 }} to={{ x: 720, y: 540 }} zoom={1.5} push={0.04} boxes={[{ x: 175, y: 600, w: 734, h: 30, mode: "dark", at: 17 }, { x: 582, y: 637, w: 328, h: 30, mode: "dark", at: 28 }]} dim={0.56}`)],
  // "beat the field by ten points": the scene is cut to the VO from "In 2012" (864); join it 56 frames in
  [920, F("FX – ten points (ImageNet chart)", `<Sequence from={-56} durationInFrames={113} layout="none"><TenPoints subtitle={false} /></Sequence>`)],
  [977, R("Receipt – NYT, Nov 2012", "nyt", `boxes={[{ x: 644, y: 52, w: 368, h: 62, mode: "dark", at: 3 }]}`)],
  [1008, V("WL", 18.8, "AlexNet in 3D")],
  // "She built the exam."
  [1042, F("FX – SHE BUILT THE EXAM", `<ExamTitle subtitle={false} />`)],
  [1077, V("HN", 67.5, "Hinton at the Nobel podium")],
  [1098, V("HN", 189.9, "Nobel applause")],
  // the deal
  [1127, R("Receipt – AMD to acquire World Labs", "deal", `focus={{ x: 720, y: 0 }} to={{ x: 720, y: 0 }} zoom={1} boxes={[{ x: 866, y: 115, w: 172, h: 73, mode: "light" }]} boxAt={15}`)],
  [1159, V("AMD", 3.5, "AMD chip")],
  [1178, V("JI", 230, "World Labs crew")],
  [1208, I("Insert – founder deal", INS.deal, [24, 60, 103])],
  // pivot: black from the end of the deal insert to the "Chips" onset (45.715 s)
  [1320, P("Pivot slate", `<BlackSlate />`)],
  // the bet
  [1371, V("AMD", 15.5, "Chip wave")],
  [1383, V("AMD", 8, "Chip grid")],
  [1398, V("AMD", 50, "Chip")],
  [1424, V("AMD", 52.7, "Chip block")],
  [1455, V("BT", 86, "Doc Brown")],
  [1473, V("BT", 95, "Roads?")],
  [1497, V("BT", 97, "DeLorean")],
  [1526, V("BT", 99.5, "DeLorean")],
  [1550, V("AMD", 62, "AMD chip")],
  [1565, V("AMD", 63.2, "AMD chip")],
  [1580, V("MB", 39.72, "Marble – World Labs 3D world on a tablet")],
  [1613, V("T24", 344, "Fei-Fei on the TED stage")],
  [1630, V("T24", 392.6, "Spatial intelligence")],
  [1663, R("Receipt – From Words to Worlds", "essayT", `boxes={[{ x: 40, y: 162, w: 492, h: 49, mode: "dark", at: 2 }, { x: 44, y: 95, w: 631, h: 61, mode: "dark", at: 28 }]} dim={0.56}`)],
  [1712, V("T24", 373, "Fei-Fei close-up")],
  [1737, V("WL", 120, "ChatGPT")],
  // "wordsmiths in the dark": the room falls away to one pool of light on her
  [1751, F("FX – wordsmiths in the dark (spotlight)", `<Wordsmiths subtitle={false} />`)],
  [1818, R("Receipt – wordsmiths in the dark", "essayQ", `push={0.04} boxes={[{ x: 39, y: 353, w: 365, h: 54, mode: "dark", at: -9 }, { x: 422, y: 353, w: 943, h: 54, mode: "dark", at: 2 }]} dim={0.45}`)],
  [1845, V("BT", 109, "DeLorean takes off")],
  [1868, I("Insert – blueprint", INS.blueprint, [77, 104, 130])],
  // CTA over the anchor to the last frame
  [2050, V("SI", 2101.6, "Fei-Fei Li (anchor) – CTA", { crop: ANC, push: 0.06 })],
];

// big type over footage: [from, to, name, jsx]; `at` values are relative to `from`
const OVERLAYS = [
  [34, 92, "$8.2 billion", `<Stat name="$8.2 billion" value={8.2} decimals={1} prefix="$" unit="billion" at={6} unitAt={10} side="left" jumps={[27, 42]} top="44%" />`],
  // on the TED 2015 shots she stands left of centre: the year takes the empty right side
  [406, 437, "2007", `<YearStamp year="2007" at={6} x={0.865} w={0.21} />`],
  [761, 789, "2009", `<YearStamp year="2009" at={5} x={0.865} w={0.21} />`],
  [834, 882, "2012", `<YearStamp year="2012" at={16} />`],
  [1159, 1178, "AMD", `<WhiteMark text="AMD" at={3} />`],
  [1178, 1208, "World Labs", `<WhiteMark text="World Labs" at={3} />`],
];

const shotAt = (f) => CUTS.filter(([s]) => s <= f).at(-1)[1].label;

// Audio plan shared with mixcheck.py: audioplan.json (SFX + hits) and bedenv.json (music fader ride from bedenv.py).
// Music: library track "Dark Dimensions" (Shadows & Echoes), ridden to sit 7-9 LU under the voice and build;
// cut at the pivot slate, slams back on the "Chips" onset. SFX: Kino library hits + insert cues, transient on `at`.
const AUDIO = JSON.parse(readFileSync("%USERPROFILE%/Videos/Kino/feifei-amd/audioplan.json", "utf8"));
const BED = JSON.parse(readFileSync("%USERPROFILE%/Videos/Kino/feifei-amd/bedenv.json", "utf8"));
// voice and SFX share foreGain (see audioplan.json) so the bed can sit 7-9 LU under the voice with volumes <= 1
const FORE = AUDIO.foreGain ?? 1;
const MUSIC = AUDIO.music.id;
const music = BED.segs.map((g) => {
  const keys = g.env.map((e) => e[0]), gains = g.env.map((e) => e[1]);
  return `<Sequence name=${JSON.stringify(g.name)} from={${g.from}} durationInFrames={${g.to - g.from}}${g.trim ? ` trimBefore={${g.trim}}` : ""} layout="none"><Audio src="kino:${MUSIC}" volume={interpolate(frame, [${keys.join(", ")}], [${gains.join(", ")}], CL)} /></Sequence>`;
});
const FX = AUDIO.fx;
const sfx = AUDIO.hits.map(([at, k, vol, label]) => {
  const fx = FX[k];
  const from = Math.max(0, at - fx.peak);
  return `<Sequence name=${JSON.stringify(`SFX ${k} – ${label ?? shotAt(at)}`)} from={${from}} durationInFrames={${Math.min(fx.dur, END - from)}} layout="none"><Audio src="kino:${fx.id}" volume={${+(vol * FORE).toFixed(4)}} /></Sequence>`;
});

const GRADE = `colorCorrection({ exposure: -0.29, contrast: 1.08, highlights: -0.15, saturation: 0.7 })`;

const lines = [];
let pushN = 0;
const push = (s, e, amt = 0.05) => {
  // mostly push in; every third shot drifts out, so the camera isn't one-note
  const out = pushN++ % 3 === 2;
  const [a, b] = out ? [1 + amt, 1] : [1, 1 + amt];
  return `String(interpolate(frame, [${s}, ${e}], [${a}, ${b}], CL))`;
};
const q = (s) => JSON.stringify(s);
const r1 = (n) => Math.round(n * 10) / 10;

const durs = [], beatDurs = [], fxSpans = [];
CUTS.forEach(([s, shot], i) => {
  const e = i + 1 < CUTS.length ? CUTS[i + 1][0] : END;
  const d = e - s;
  if (d <= 0) throw new Error(`non-positive shot at ${s}`);
  durs.push(d);
  // pacing with each insert's internal picture changes counted as cuts
  let prev = 0;
  for (const b of [...(shot.beats ?? []).filter((b) => b > 0 && b < d), d]) { beatDurs.push(b - prev); prev = b; }
  if (shot.fx) fxSpans.push([s, e]);
  const head = `<Sequence name=${q(shot.label)} from={${s}} durationInFrames={${d}}`;
  if (shot.k === "vid") {
    const [id, w, h] = M[shot.m] ?? (() => { throw new Error(`unknown media ${shot.m}`); })();
    const trim = Math.round(shot.t * FPS);
    const effects = ` effects={[${GRADE}]}`;
    const sc = push(s, e, shot.push ?? 0.05);
    // the AMD promo is bright white CG: dim it by default so white subtitles read and it sits in the low-key grade
    const dv = shot.dim ?? (shot.m === "AMD" ? 0.32 : 0);
    const dim = dv ? `<div name="Dim" style={{ position: "absolute", inset: 0, background: "#000", opacity: ${dv} }} />` : "";
    if (shot.crop) {
      const k = Math.max(1440 / w, 1080 / h) * shot.crop.z;
      const W = w * k, H = h * k;
      const L = Math.min(0, Math.max(1440 - W, 720 - shot.crop.cx * k));
      const T = Math.min(0, Math.max(1080 - H, 540 - shot.crop.cy * k));
      lines.push(`${head} trimBefore={${trim}} layout="none"><div name="Crop frame" style={{ position: "absolute", inset: 0, overflow: "hidden", scale: ${sc} }}><Video src="kino:${id}" muted objectFit="cover" style={{ position: "absolute", left: ${r1(L)}, top: ${r1(T)}, width: ${r1(W)}, height: ${r1(H)} }}${effects} /></div>${dim}</Sequence>`);
    } else {
      lines.push(`${head} trimBefore={${trim}} layout="none"><Video src="kino:${id}" muted objectFit="cover" style={{ width: "100%", height: "100%", scale: ${sc} }}${effects} />${dim}</Sequence>`);
    }
  } else {
    lines.push(`${head} layout="none">${shot.jsx}</Sequence>`);
  }
});
const over = OVERLAYS.map(([s, e, name, jsx]) => `<Sequence name=${q(name)} from={${s}} durationInFrames={${e - s}} layout="none">${jsx}</Sequence>`);

// the global finish covers everything except the FX scenes and inserts, which carry their own
const finish = [];
let at = 0;
for (const [s, e] of fxSpans) { if (s > at) finish.push([at, s]); at = e; }
if (at < END) finish.push([at, END]);
const fin = finish.map(([s, e]) => `<Sequence name="Finish" from={${s}} durationInFrames={${e - s}} layout="none"><Finish /></Sequence>`);

const app = `import captionTranscript from "${CAP}";
import { MinimalCaptions } from "/captions/MinimalCaptions.tsx";
import { Sequence, interpolate, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { colorCorrection } from "@remotion/effects/color-correction";
import { BlackSlate, CL, Finish, Receipt, Stat, WhiteMark, YearStamp } from "/edo/kit.tsx";
import { FeiFeiReveal } from "/fx/FeiFeiReveal.tsx";
import { TenPoints } from "/fx/TenPoints.tsx";
import { ExamTitle } from "/fx/ExamTitle.tsx";
import { Wordsmiths } from "/fx/Wordsmiths.tsx";

// Generated by %USERPROFILE%/Videos/Kino/feifei-amd/kino_build.mjs (edo pack, Gloom VO). Picture, big type, finish, voice, music, SFX, captions.
// All type comes from /tokens.ts; caption positions are per phrase in ${CAP}.
export default function GeneratedScene() {
	const frame = useCurrentFrame();
	return <>
${[...lines, ...over, ...fin].map((l) => "\t\t" + l).join("\n")}
		<Sequence name="Voice – Gloom" from={0} durationInFrames={${VO_LEN}} layout="none"><Audio src="kino:${VO}" volume={${FORE}} data-kino-caption-owner="${CAP}" /></Sequence>
${[...music, ...sfx].map((l) => "\t\t" + l).join("\n")}
		<MinimalCaptions transcript={captionTranscript}></MinimalCaptions>
	</>;
}
`;
writeFileSync(`${ROOT}/App.tsx`, app);

// captions: phrases that hold until the next phrase; key = boxed words [i, j]; style places the phrase in the empty
// part of its shot (top defaults to the lower third; pill: true = the tokens' dark pill on bright pages/white plates);
// jumps = [[cutFrame, style], ...] move it on a cut (absolute frames here, written relative); start/end override the span.
const OFF = { style: { display: "none" } };
const MID = { left: "50%", width: "42%" };
const WALL_R = { left: "80%", top: "64%", width: "30%" }; // right of her in the spotlight
const CTA_WALL = { left: "79%", top: "50%", width: "32%", pill: true }; // bright wood, so the dark pill // back to the centred column after a side placement
const SIDE_R = { left: "83%", top: "72%", width: "26%" }; // TED 2015: under the year, right of her
const SEG = [
  [0, 4, { style: { top: "93%" }, jumps: [[10, { top: "80%" }]] }], // chip close-up: under the chip
  [5, 7, OFF], // the $8.2 billion count says it
  [8, 15, { style: { top: "93%" }, jumps: [[110, { top: "80%" }], [152, { top: "18%" }]] }], // team photo: the floor; chip block: the room above
  [16, 18, { key: [1, 2], style: { left: "15%", width: "22%" } }], // name reveal: the curtain left of her
  [19, 25, { key: [5, 6], style: { pill: true }, jumps: [[217, { pill: false }]] }], // white towel
  [26, 29, { jumps: [[281, { pill: true }]] }], // white shirts
  [30, 37, { key: [7, 7] }], [38, 41],
  [42, 47, { style: SIDE_R, jumps: [[437, { left: "22%", top: "84%", width: "36%" }], [450, { ...MID, top: "80%" }]] }], // 2007; cat/dog drawing: bottom left
  [48, 52, { key: [3, 4], style: { top: "78%" } }], [53, 58, { style: { top: "24%" }, end: 585 }],
  [59, 68, OFF], // workers insert
  [69, 77, { style: SIDE_R, jumps: [[789, { left: "77%", top: "30%", width: "38%", pill: true }], [834, { ...MID, top: "88%", pill: true }]] }], // 2009; the sand right of the poster, clear of the citation strip; AlexNet: the blurred foot of the page
  [78, 84, { style: { ...MID, top: "88%", pill: true }, jumps: [[882, { left: "30%", top: "27%", width: "40%", pill: true }]] }], // under the 2012 stamp; the blank page left of "Abstract"
  [85, 90, { key: [4, 5], style: { left: "30%", top: "89%" } }], // chart: below the axis, clear of the legend
  [91, 97, { style: { left: "33%", top: "74%", pill: true }, jumps: [[1008, { left: "64%", top: "80%" }]] }], // NYT: the stage left of the speaker, above the page's caption; AlexNet 3D: the black right of the slabs
  [98, 101, OFF], // SHE BUILT THE EXAM
  [102, 107, { style: { left: "78%", top: "30%", width: "34%" }, jumps: [[1098, { ...MID, top: "92%" }]] }], // Hinton: dark right, clear of the burned-in name; crowd: the floor
  [108, 116, { style: { left: "38%", top: "90%" }, jumps: [[1159, { left: "50%", top: "91%" }], [1178, { top: "82%" }]] }], // deal hero below the logos; under the chip
  [117, 125, OFF], // founder deal insert
  [126, 132, { style: { top: "50%" } }], // black pivot slate
  [133, 140, { start: 1371 }], [141, 145], [146, 153],
  [154, 160, { style: { top: "91%" }, jumps: [[1580, { top: "18%" }]] }], // under the chip, then above the tablet
  [161, 165, { style: { top: "93%" } }],
  [166, 172, { key: [6, 6], style: { top: "84%" }, jumps: [[1663, { pill: true }]] }], // essay page
  [173, 176, { style: { left: "21%", top: "62%", width: "32%" }, jumps: [[1737, { ...MID, top: "42%" }], [1751, { top: "80%" }]] }], // curtain left of her; the table between logo and cards
  [177, 180, { key: [0, 0], style: WALL_R }], // the wall goes black around her
  [181, 183, { style: WALL_R, jumps: [[1818, { ...MID, top: "82%", pill: true }], [1845, { pill: false }]], end: 1868 }], // dark wall, then the essay page
  [184, 202, OFF], // blueprint insert
  [203, 206, { style: CTA_WALL }], [207, 213, { key: [6, 6], style: CTA_WALL }], // the empty panelled wall, off her
];
if (SEG.at(-1)[1] !== WORDS.length - 1) throw new Error("caption plan does not cover every word");
SEG.forEach(([a], i) => { if (i && a !== SEG[i - 1][1] + 1) throw new Error(`caption gap before word ${a}`); });
const fr = (sec) => Math.round(sec * FPS);
const starts = SEG.map(([a, , o = {}]) => o.start ?? Math.max(0, fr(WORDS[a].start) - 1));
const segments = SEG.map(([a, b, o = {}], i) => {
  const from = starts[i];
  const to = o.end ?? (i + 1 < SEG.length ? starts[i + 1] : END);
  if (to <= from) throw new Error(`empty caption ${a}-${b}`);
  const words = WORDS.slice(a, b + 1).map((w) => ({ text: w.text, from: Math.max(0, fr(w.start) - from), durationInFrames: Math.max(1, fr(w.end) - fr(w.start)) }));
  const id = `s${String(i).padStart(2, "0")}-` + words.map((w) => w.text).join("-").toLowerCase().replace(/[^a-z0-9-]+/g, "").slice(0, 40);
  const style = { top: "80%", ...(o.style ?? {}) };
  for (const [f] of o.jumps ?? []) if (f <= from || f >= to) throw new Error(`jump ${f} outside caption ${a}-${b} (${from}-${to})`);
  const jumps = o.jumps?.map(([f, s]) => [f - from, s]);
  return { id, from, durationInFrames: to - from, zIndex: 10, words, style, ...(o.key ? { key: o.key } : {}), ...(jumps ? { jumps } : {}) };
});
writeFileSync(`${ROOT}${CAP}`, JSON.stringify({ version: 1, mediaId: VO, ownerId: CAP, segments }, null, "\t"));

// pacing vs the edo bands
const stats = (ds, tag) => {
  const sorted = [...ds].sort((a, b) => a - b);
  const med = sorted[Math.floor(sorted.length / 2)] / FPS;
  const mean = ds.reduce((a, b) => a + b, 0) / ds.length;
  const cv = Math.sqrt(ds.reduce((a, b) => a + (b - mean) ** 2, 0) / ds.length) / mean;
  const under1 = ds.filter((d) => d < FPS).length / ds.length;
  console.log(`${tag}: shots ${ds.length} · cuts/min ${((ds.length - 1) / (END / FPS / 60)).toFixed(1)} (edo 61–96) · median ${med.toFixed(2)} s (0.47–0.85)` +
    ` · CV ${cv.toFixed(2)} (0.59–0.99) · longest ${(sorted.at(-1) / FPS).toFixed(2)} s (2.8–5.1, CTA ≤6) · under 1 s ${(under1 * 100).toFixed(0)}% (61–90)`);
};
stats(durs, "edits");
stats(beatDurs, "picture changes (insert beats counted)");
const nonCta = durs.slice(0, -1);
console.log(`longest non-CTA shot ${(Math.max(...nonCta) / FPS).toFixed(2)} s at ${CUTS[nonCta.indexOf(Math.max(...nonCta))][0]} · CTA ${(durs.at(-1) / FPS).toFixed(2)} s`);
console.log(`finish spans ${JSON.stringify(finish)}`);
console.log(`captions ${segments.length} phrases · wrote ${ROOT}/App.tsx`);
