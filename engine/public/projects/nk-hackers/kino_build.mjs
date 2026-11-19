// Generates the unrolled App.tsx for Kino project r_A8blU2Y5 (NK hackers, edo pack, shot plan v3: news + web stock first, faster).
// node kino_build.mjs [outFile]  — default writes straight into the Kino mount.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const OUT = process.argv[2] ?? "C:/Users/Asus/Documents/KinoProjects/r_A8blU2Y5/App.tsx";
const FPS = 30;
const END = 2662;

const M = {
  F01: "e15b4dcc-1805-47d2-8660-abeb5d61317b", F02: "bb5a4e8e-03e0-4103-9c27-26fc657e5790", F03: "c6820980-8236-4811-a94b-97e90b26ec5e",
  F04: "df43dc5e-b48f-4bc0-aaef-b19956dfe99f", F05: "dbbf5644-0c90-452f-bce6-2740a3c581eb",
  S01: "4ba4b12e-8428-454c-b864-6ed0290b1928", S03: "5217c7ad-b7f6-41eb-a1a0-466bb3ab52d0", S06: "d854fd2e-5eb2-4066-8fe7-48e481a75c7a",
  S08: "4eb20fba-5c9a-4327-b4d2-d001411124da", S04: "a1904dab-df9b-425b-a908-0d925cf90701", S10: "31a1c638-c00d-4b47-b461-03ba5fc49088",
  hands: "453f5063-e850-479a-aa9e-34ed19b74723", programmers: "641ec7b9-6c05-4044-a565-957f3a9eae68", server: "a5ec4b93-3079-4639-8022-8ba074013b45",
  glassesCode: "a53c608c-b0e0-4edf-a621-a54c72f3db60", eyesCode: "4c4028a8-b4f7-40d9-a819-1b646d514cde", soldering: "a097d88f-290d-48a1-8563-1be74e832262",
  archive: "3cbbc7ec-74f4-418c-9a41-55057c602829", flip: "3859d4ea-22b9-4a50-b3ea-489d1528b2b3", money: "f7cf6be8-9798-44b7-b134-e8d0afa626bd",
  office: "7eeca1d5-99f7-4a4f-a386-330023c19bae", magnifier: "d2cef6bf-9cd7-4583-853c-d82bde3d4888", stamp: "3b1073ca-96d6-443c-a49e-06c1f86d8be3",
  glass: "f020a6ae-05fa-4b87-87a5-15a54d80da38", robot: "ca3f345f-ebc5-42f9-a251-3a053334c21b", bench: "170e2f5f-51ad-47e8-bb44-b1ca434124c5",
  city: "5a0c117c-e25a-4975-81e0-9575e98aba82", iface: "ea8d722e-9cd1-4cbd-aab1-f254a23d982c", hooded: "3a7956da-40d5-46c9-b55a-9152854ff3a9",
  r1: "7e292c0b-03c2-4c47-a1fb-537cf2ae1951", r3: "add64940-8d47-48b2-8774-e3ad71fe915f", r5: "beb5a9f2-a42b-4744-a011-26df172cf0ff",
  r6: "e93ecc6f-948f-464a-9d3e-a794cad50622", r7: "d9fbeefe-177b-42f7-ae4c-6914fb71ecfc", r8: "122a6581-167a-409f-a34a-4071ccd1e94f",
  r9: "bf1be875-d462-4a23-97db-e50593de8f19", cairn: "59787aa1-673c-483b-bba6-c0089cb859ef", isc2: "b5e03b64-7cb1-466f-9fae-75946bf0b700",
};

// footage = graded + push ≤ ×1.05; rcv = ungraded news clip, push ×1.07 + heavy vignette; still = graded photo; page = JSX
const V = (id, t, label, o = {}) => ({ k: "vid", id, t, label, ...o });
const R = (id, t, label) => ({ k: "rcv", id, t, label });
const S = (id, label, o = {}) => ({ k: "still", id, label, ...o });
const P = (label, jsx) => ({ k: "page", label, jsx });

const CUTS = [
  // hook
  // hook v4: North Korea is named on screen from frame 3 (night map + flag), the heist is drawn, not implied
  [0, P("North Korea at night", `<NightMap name="North Korea at night" src="kino:${M.F02}" view="top" />`)],
  [21, P("Korean peninsula from the ISS", `<NightMap name="Korean peninsula from the ISS" src="kino:${M.F01}" view="iss" stepAt={12} />`)],
  [45, V("r1", 46, "Pyongyang street")],
  [72, R("r6", 6, "Hacked by #GOP screen")],
  [98, P("Bybit heist drain", `<HeistDrain land={16} />`)],
  [141, V("r1", 23.4, "Bybit CEO Ben Zhou")],
  [159, R("r1", 34.6, "BBC: biggest crypto theft")],
  [173, R("r1", 39.2, "Biggest crypto heist headline")],
  [186, P("Globe North Korea", `<Globe name="Globe North Korea" target={[127.3, 40.2]} from={[104, 22]} countryId="408" label="NORTH KOREA" stamp="FBI CONFIRMED" stampAt={12} turn={14} pinAt={10} />`)],
  // chapter 1: the pipeline
  [211, P("Chapter 1", `<ChapterCard num={1} title="The pipeline" />`)],
  [228, V("r3", 134.5, "Kid's hands on a keyboard")],
  [246, V("r3", 142.6, "Schoolboy close-up")],
  [263, P("Pipeline primary school", `<Pipeline step={1} />`)],
  [293, V("r3", 2.5, "Computer textbook")],
  [307, V("r3", 30.5, "Kids at their desks")],
  [320, P("Pipeline middle school", `<Pipeline step={2} />`)],
  [351, V("r3", 110.5, "Computer class")],
  [370, V("r3", 83.5, "Flag on a CRT")],
  [388, P("Pipeline Mirim College", `<Pipeline step={3} />`)],
  [426, V("r6", 186, "Kim Jong-il at his desk")],
  [441, V("r6", 85.5, "Kim Il-sung portrait")],
  [459, V("r3", 181, "Computer lab rows")],
  [475, V("r5", 138.2, "USB stick")],
  [491, P("Pipeline Bureau 121", `<Pipeline step={4} />`)],
  [520, V("r6", 82.5, "Soldiers saluting")],
  [541, P("6,000 hackers", `<CrowdStat />`)],
  [590, V("r9", 28.8, "Kumsusan with red flags")],
  [604, V("r1", 49.3, "Kim Il-sung Square")],
  [618, V("r6", 196.5, "Kim with officials")],
  [634, V("r6", 183, "Kim with a red card")],
  // the reward
  [650, V("stamp", 1.75, "APPROVED stamp")],
  [671, V("S08", 6, "Counting cash")],
  [682, V("r6", 208.5, "Grandstand")],
  [706, V("S10", 4, "Fibre optics")],
  [720, R("r8", 12.5, "World network map")],
  [732, S("F05", "Pyongyang at night")],
  [756, V("F03", 8, "Pyongyang from a helicopter")],
  // pivot + chapter 2: the machine
  [778, P("Pivot slate", `<BlackSlate />`)],
  [809, P("Struck prodigies", `<StruckWord word="prodigies" at={15} />`)],
  [854, P("Chapter 2", `<ChapterCard num={2} title="The machine" />`)],
  [876, P("One hacker", `<LonePawn />`)],
  [912, V("S01", 3.6, "Starlings murmuration")],
  [939, V("S01", 28, "Starlings murmuration")],
  [962, P("Swarm maps the network", `<SwarmDiagram step={1} />`)],
  [995, P("Swarm finds the weak spot", `<SwarmDiagram step={2} />`)],
  [1023, P("Swarm breaks in", `<SwarmDiagram step={3} />`)],
  [1044, V("glass", 2.05, "Glass shatters")],
  [1061, P("Swarm drags out data", `<SwarmDiagram step={4} />`)],
  [1089, V("S04", 2, "Server racks")],
  [1102, P("Boss agent ranks paths", `<SwarmDiagram step={5} />`)],
  [1150, V("r7", 77, "Hooded hacker at screens")],
  [1169, P("Boss reassigns the team", `<SwarmDiagram step={6} />`)],
  // Taiwan
  [1199, P("Globe Taiwan", `<Globe name="Globe Taiwan" target={[121, 23.7]} from={[88, 8]} countryId="158" label="TAIWAN" stamp="JULY 2026" turn={24} pinAt={28} />`)],
  [1243, R("r7", 20, "WION Taiwan card")],
  [1273, V("r7", 55.8, "Green monitors")],
  [1294, V("server", 2, "Server lights")],
  [1310, V("r6", 130, "Server drives")],
  [1326, V("flip", 0.5, "Flip clock")],
  [1350, V("r7", 88, "Hooded hacker glitch")],
  [1368, V("r6", 127, "Switch lights")],
  // Cairn
  [1397, V("r7", 95, "Red-lit screens")],
  [1417, V("hands", 4, "Hacker typing")],
  [1432, P("Cairn prompt", `<PromptBox />`)],
  [1486, P("Cairn headline", `<Receipt src="kino:${M.cairn}" />`)],
  [1513, R("r8", 75, "FBI case map")],
  [1539, P("Deere", `<Wordmark text="Deere" />`)],
  [1552, P("SharkNinja", `<Wordmark text="SharkNinja" />`)],
  [1575, P("Cummins", `<Wordmark text="Cummins" />`)],
  [1590, P("Cairn $50 each", `<Receipt src="kino:${M.cairn}" focus={{ x: 620, y: 275 }} to={{ x: 720, y: 440 }} zoom={1.6} boxes={[{ x: 462, y: 246, w: 316, h: 58 }]} boxAt={13} />`)],
  // chapter 3: the recruits
  [1638, P("Chapter 3", `<ChapterCard num={3} title="The recruits" />`)],
  [1662, V("r8", 101.1, "Eye behind glasses")],
  [1682, V("programmers", 3, "Programmers")],
  [1710, V("glassesCode", 1, "Code in glasses")],
  [1739, V("S03", 5, "Hands typing")],
  [1766, P("Jobs chart", `<JobsChart />`)],
  [1850, V("r5", 192.5, "Hands on a laptop")],
  [1874, V("S06", 5, "Video interview")],
  [1901, R("r6", 42, "#GOP skull warning")],
  [1937, V("S01", 0.2, "Starlings")],
  // fake workers
  [1964, R("r8", 24, "AP: IT workers fund weapons")],
  [1989, V("r8", 55, "Remote worker on the phone")],
  [2002, V("S03", 9, "Hands typing")],
  [2015, R("r9", 18, "DOJ statement")],
  [2049, V("S08", 1, "Counting cash")],
  [2073, R("r8", 39.5, "Money to North Korea")],
  [2101, P("Regime keeps 90%", `<RegimeBar />`)],
  // chairs
  [2144, P("4.8 million chairs", `<ChairsGrid />`)],
  [2238, P("ISC2 headline", `<Receipt src="kino:${M.isc2}" />`)],
  [2265, V("S06", 2, "Video interview")],
  [2287, V("programmers", 14, "Junior developers")],
  // close + CTA
  [2303, V("r1", 111.5, "Bybit CEO, hand on chin")],
  [2323, R("r1", 113, "Bybit coin box")],
  [2337, V("money", 8, "Burning money")],
  [2366, V("F04", 10, "Pyongyang 360")],
  [2396, P("Struck genius", `<StruckWord word="genius" at={4} />`)],
  [2413, V("r9", 33.5, "Mansu Hill statues")],
  [2433, V("F03", 20, "Pyongyang from a helicopter")],
  [2448, V("r3", 3.5, "Computer textbook")],
  [2463, V("r3", 52.6, "Boys in red scarves")],
  [2481, V("r3", 91, "Kids at a monitor")],
  [2507, S("F02", "Korea at night from space (CTA)", { push: 0.06 })],
];

// big type over footage: [from, to, name, jsx]
const OVERLAYS = [
  [45, 72, "OFFLINE stamp", `<OfflineStamp at={10} />`],
  [45, 72, "PYONGYANG slug", `<PlaceSlug place="PYONGYANG" country="NORTH KOREA" at={1} />`],
  [141, 159, "BEN ZHOU tag", `<NameTag name="BEN ZHOU" role="CEO · BYBIT" at={1} />`],
  [912, 962, "THE SWARM", `<CoinedTitle words={["THE", "SWARM"]} ats={[7, 10]} />`],
  [1273, 1352, "8 agents 21 systems 4 days", `<TriStat items={[{ value: 8, unit: "agents", at: 2 }, { value: 21, unit: "systems", at: 23 }, { value: 4, unit: "days", at: 55 }]} />`],
  [1513, 1539, "100+ companies", `<Stat name="100+ companies" value={100} suffix="+" unit="companies" at={2} unitAt={12} top="44%" />`],
  [1710, 1739, "22–25", `<Stat name="22–25" text="22–25" unit="years old" at={2} unitAt={14} top="44%" />`],
  [2049, 2101, "$300,000 a year", `<Stat name="$300,000 a year" value={300000} prefix="$" unit="a year" at={2} unitAt={34} side="left" jumps={[24]} top="44%" />`],
  [2337, 2396, "$1.5 billion (close)", `<Stat name="$1.5 billion (close)" value={1.5} decimals={1} prefix="$" unit="billion" at={2} unitAt={29} side="right" jumps={[29]} top="44%" />`],
];

// music: Gal Lev "Left Behind" (Artlist, 85 bpm). Hook rides the 44.2 s bass entry; silent under the pivot slate
// (778–856); the 70.7 s bass hit slams back at 856, the 82.0 s one lands on the Taiwan globe (~1195). Gains hold the
// bed ~5–6 dB under the voice (voice active RMS −24.1 dB; track sections measured −22 → −12.9 dB as it builds).
const MUSIC = "ce69c5bb-b659-4507-90d4-bc8271789efc";
const music = [
  `<Sequence name="Music – Left Behind (hook)" from={0} durationInFrames={778} trimBefore={1325} layout="none"><Audio src="kino:${MUSIC}" volume={interpolate(frame, [0, 772, 777], [0.4, 0.4, 0], CL)} /></Sequence>`,
  `<Sequence name="Music – Left Behind (slam back)" from={856} durationInFrames={${END - 856}} trimBefore={2120} layout="none"><Audio src="kino:${MUSIC}" volume={interpolate(frame, [856, 1180, 1194, 1700, 1950, ${END}], [0.36, 0.36, 0.25, 0.23, 0.18, 0.18], CL)} /></Sequence>`,
];

// SFX: Artlist hits, placed so each file's peak frame lands on the beat. dur/peak in frames (measured).
const FX = {
  hollow: { id: "6531eb66-cdcd-4128-a175-697d05811ff5", dur: 123, peak: 12 },
  boom: { id: "500495ea-02c6-4375-9d21-41a6235e2b67", dur: 145, peak: 2 },
  thud: { id: "061c9a0c-515e-429c-ba75-f0adbdc4072f", dur: 85, peak: 10 },
  glitch: { id: "5f64eebb-c940-4689-ab72-3fb6f4acc47d", dur: 70, peak: 21 },
  whoosh: { id: "f88c246e-7d39-41bb-80a7-c262f07fe0a7", dur: 68, peak: 12 },
};
const HITS = [
  [12, "hollow", 0.3, "NORTH KOREA label lands"],
  [59, "thud", 0.38, "OFFLINE stamp", "stamp"],
  [72, "glitch", 0.3, "GOP hack screen"],
  [99, "whoosh", 0.2, "Heist drain"],
  [114, "thud", 0.4, "$1.5 billion lands"],
  [159, "whoosh", 0.2, "BBC headline"],
  [197, "hollow", 0.35, "North Korea pin"],
  [202, "thud", 0.3, "FBI CONFIRMED stamp", "stamp"],
  [211, "whoosh", 0.25, "Chapter 1"],
  [263, "whoosh", 0.15, "Primary school"],
  [320, "whoosh", 0.15, "Middle school"],
  [388, "whoosh", 0.15, "Mirim College"],
  [491, "whoosh", 0.18, "Bureau 121"],
  [543, "thud", 0.35, "6,000 hackers"],
  [657, "thud", 0.4, "APPROVED stamp lifts", "stamp"], // dropped once the literal stamp is live
  [778, "boom", 0.55, "Pivot slate"],
  [825, "glitch", 0.35, "Prodigies struck"],
  [856, "hollow", 0.45, "Slam back"],
  [919, "thud", 0.4, "THE SWARM"],
  [1047, "boom", 0.3, "Glass shatters"],
  [1150, "glitch", 0.22, "Hooded hacker"],
  [1228, "hollow", 0.35, "Taiwan pin"],
  [1243, "whoosh", 0.2, "WION card"],
  [1275, "thud", 0.3, "8 agents"],
  [1296, "thud", 0.28, "21 systems"],
  [1328, "thud", 0.3, "4 days"],
  [1350, "glitch", 0.25, "Hooded glitch"],
  [1432, "whoosh", 0.18, "Prompt box"],
  [1486, "hollow", 0.35, "Cairn headline"],
  [1539, "thud", 0.3, "Deere"],
  [1552, "thud", 0.26, "SharkNinja"],
  [1575, "thud", 0.28, "Cummins"],
  [1603, "glitch", 0.3, "$50 each box"],
  [1638, "whoosh", 0.25, "Chapter 3"],
  [1712, "thud", 0.35, "22–25"],
  [1901, "glitch", 0.3, "GOP skull"],
  [1964, "hollow", 0.35, "AP headline"],
  [2015, "whoosh", 0.2, "DOJ statement"],
  [2051, "thud", 0.38, "$300,000"],
  [2121, "thud", 0.28, "90%"],
  [2144, "whoosh", 0.2, "Chairs"],
  [2238, "hollow", 0.35, "ISC2 headline"],
  [2339, "thud", 0.4, "$1.5 billion close"],
  [2401, "glitch", 0.35, "Genius struck"],
  [2507, "hollow", 0.4, "CTA"],
];
// Literal SFX (Artlist): the sound of what is on screen. Files live in ./sfx/<key>.aac; a sound switches on once its
// Kino id is in sfx/ids.json and sfx_measure.py has written sfx/measure.json (dur/peak/onset in frames).
// align "peak": the loudest frame lands on `at`. "start": the first onset starts at `at`, cut at `len`, faded.
// Row: [at, key, vol, label, len (frames, optional), trim (seconds into the file, optional)].
const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : {});
const LIT_IDS = readJson(new URL("./sfx/ids.json", import.meta.url));
const LIT_MEASURE = readJson(new URL("./sfx/measure.json", import.meta.url));
const LIT_ALIGN = {
  typing: "start", cash: "start", fire: "start", server: "start", crowd: "start", birds: "start",
  glass: "peak", stamp: "peak", tick: "peak", coin: "peak", usb: "peak",
};
const LIT = [
  [59, "stamp", 0.5, "OFFLINE stamp"],
  [109, "coin", 0.36, "ETH coins land in North Korea"],
  [202, "stamp", 0.45, "FBI CONFIRMED stamp"],
  [228, "typing", 0.26, "Kid's hands on a keyboard", 18, 2.5],
  [475, "usb", 0.42, "USB stick"],
  [651, "stamp", 0.5, "APPROVED stamp"],
  [671, "cash", 0.32, "Counting cash", 11],
  [682, "crowd", 0.28, "Grandstand", 24, 1],
  [912, "birds", 0.32, "Starlings", 50],
  [1047, "glass", 0.5, "Glass shatters"],
  [1089, "server", 0.24, "Server racks", 13, 3],
  [1294, "server", 0.24, "Server lights + drives", 32, 9],
  [1328, "tick", 0.5, "Flip clock tick"],
  [1343, "tick", 0.42, "Flip clock tock"],
  [1368, "server", 0.22, "Switch lights", 29, 17],
  [1417, "typing", 0.28, "Typing into the prompt", 69, 4.5],
  [1739, "typing", 0.26, "Hands typing", 27, 7],
  [1850, "typing", 0.24, "Hands on a laptop", 24, 9],
  [1937, "birds", 0.28, "Starlings", 27, 1.5],
  [2002, "typing", 0.26, "Hands typing", 13, 1],
  [2049, "cash", 0.38, "Counting cash", 24],
  [2323, "coin", 0.42, "Bybit coin box"],
  [2337, "fire", 0.32, "Burning money", 29, 4],
];
const litReady = (k) => Boolean(LIT_IDS[k] && LIT_MEASURE[k]);
const lit = LIT.filter(([, k]) => litReady(k)).map(([at, k, vol, label, len, trim = 0]) => {
  const m = LIT_MEASURE[k];
  const peak = LIT_ALIGN[k] === "peak";
  const tb = peak ? 0 : Math.max(m.onset, Math.min(Math.round(trim * FPS), m.dur - (len ?? 0)));
  const from = peak ? at - m.peak : at;
  const d = Math.min(len ?? m.dur - tb, m.dur - tb, END - from);
  const fade = peak ? `[${from + d - 4}, ${from + d}], [${vol}, 0]` : `[${from}, ${from + 2}, ${from + d - 4}, ${from + d}], [0, ${vol}, ${vol}, 0]`;
  return `<Sequence name=${JSON.stringify(`SFX ${k} – ${label}`)} from={${from}} durationInFrames={${d}} trimBefore={${tb}} layout="none"><Audio src="kino:${LIT_IDS[k]}" volume={interpolate(frame, ${fade}, CL)} /></Sequence>`;
});

const sfx = HITS.filter(([, , , , replacedBy]) => !(replacedBy && litReady(replacedBy))).map(([at, k, vol, label]) => {
  const fx = FX[k];
  const from = at - fx.peak;
  return `<Sequence name=${JSON.stringify(`SFX ${k} – ${label}`)} from={${from}} durationInFrames={${Math.min(fx.dur, END - from)}} layout="none"><Audio src="kino:${fx.id}" volume={${vol}} /></Sequence>`;
});

const GRADE = `colorCorrection({ exposure: -0.29, contrast: 1.08, highlights: -0.15, saturation: 0.7 })`;
const STILL_GRADE = `"brightness(0.84) contrast(1.08) saturate(0.7)"`;

const lines = [];
let pushN = 0;
const push = (s, e, amt = 0.05) => {
  // mostly push in; every third shot drifts out, so the camera isn't one-note
  const out = pushN++ % 3 === 2;
  const [a, b] = out ? [1 + amt, 1] : [1, 1 + amt];
  return `String(interpolate(frame, [${s}, ${e}], [${a}, ${b}], CL))`;
};
const q = (s) => JSON.stringify(s);

const durs = [];
CUTS.forEach(([s, shot], i) => {
  const e = i + 1 < CUTS.length ? CUTS[i + 1][0] : END;
  const d = e - s;
  if (d <= 0) throw new Error(`non-positive shot at ${s}`);
  durs.push(d);
  const head = `<Sequence name=${q(shot.label)} from={${s}} durationInFrames={${d}}`;
  if (shot.k === "vid" || shot.k === "rcv") {
    if (!M[shot.id]) throw new Error(`unknown media ${shot.id}`);
    const trim = Math.round(shot.t * FPS);
    const rcv = shot.k === "rcv";
    const effects = rcv ? "" : ` effects={[${GRADE}]}`;
    const scale = rcv ? `String(interpolate(frame, [${s}, ${e}], [1, 1.07], CL))` : push(s, e);
    lines.push(`${head} trimBefore={${trim}} layout="none"><Video src="kino:${M[shot.id]}" muted objectFit="cover" style={{ width: "100%", height: "100%", scale: ${scale} }}${effects} />${rcv ? "<ReceiptVignette />" : ""}</Sequence>`);
  } else if (shot.k === "still") {
    lines.push(`${head} layout="none"><Img src="kino:${M[shot.id]}" style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: ${STILL_GRADE}, scale: ${push(s, e, shot.push ?? 0.05)} }} /></Sequence>`);
  } else {
    lines.push(`${head} layout="none">${shot.jsx}</Sequence>`);
  }
});
const over = OVERLAYS.map(([s, e, name, jsx]) => `<Sequence name=${q(name)} from={${s}} durationInFrames={${e - s}} layout="none">${jsx}</Sequence>`);

const app = `import captionTranscript from "/captions/ff69e899-e72a-45fd-adc2-028cac651c0c.json";
import { MinimalCaptions } from "/captions/MinimalCaptions.tsx";
import { Img, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { colorCorrection } from "@remotion/effects/color-correction";
import { BlackSlate, CL, CoinedTitle, Finish, Receipt, ReceiptVignette, Stat, StruckWord, TriStat, Wordmark } from "/edo/kit.tsx";
import { ChairsGrid, ChapterCard, CrowdStat, Globe, HeistDrain, JobsChart, LonePawn, NameTag, NightMap, OfflineStamp, Pipeline, PlaceSlug, PromptBox, RegimeBar, SwarmDiagram } from "/edo/pages.tsx";

// Generated by docu-reel/engine/public/projects/nk-hackers/kino_build.mjs (edo pack, shot plan v3: news + web stock first, faster). Picture, big type, finish, voice, music, SFX, captions.
export default function GeneratedScene() {
	const frame = useCurrentFrame();
	return <>
${[...lines, ...over].map((l) => "\t\t" + l).join("\n")}
		<Sequence name="Finish" from={0} durationInFrames={${END}} layout="none"><Finish /></Sequence>
		<Sequence from={0} durationInFrames={2648} layout="none"><Audio src="kino:884d64ce-ed5e-4ec1-aecb-383eaf532ab2" style={{
        zIndex: 0
      }} data-kino-caption-owner="/captions/ff69e899-e72a-45fd-adc2-028cac651c0c.json" /></Sequence>
${[...music, ...sfx, ...lit].map((l) => "\t\t" + l).join("\n")}
		<MinimalCaptions transcript={captionTranscript}></MinimalCaptions>
	</>;
}
`;
writeFileSync(OUT, app);

// pacing vs the edo bands
const sorted = [...durs].sort((a, b) => a - b);
const med = sorted[Math.floor(sorted.length / 2)] / FPS;
const mean = durs.reduce((a, b) => a + b, 0) / durs.length;
const cv = Math.sqrt(durs.reduce((a, b) => a + (b - mean) ** 2, 0) / durs.length) / mean;
const under1 = durs.filter((d) => d < FPS).length / durs.length;
console.log(`shots ${durs.length} · cuts/min ${((durs.length - 1) / (END / FPS / 60)).toFixed(1)} (edo 61–96) · median ${med.toFixed(2)} s (0.47–0.85)` +
  ` · CV ${cv.toFixed(2)} (0.59–0.99) · longest ${(sorted.at(-1) / FPS).toFixed(2)} s (2.8–5.1, CTA ≤6) · under 1 s ${(under1 * 100).toFixed(0)}% (61–90)`);
const pending = [...new Set(LIT.map(([, k]) => k))].filter((k) => !litReady(k));
console.log(`literal SFX ${lit.length}/${LIT.length} placed` + (pending.length ? ` · waiting on ${pending.join(", ")}` : ""));
console.log(`wrote ${OUT}`);
