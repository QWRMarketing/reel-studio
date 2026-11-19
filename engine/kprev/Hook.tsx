import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import cap from "./captions.json";
import { MinimalCaptions } from "./MinimalCaptions";
import { CL, Finish, ReceiptVignette } from "./kit";
import { Globe, HeistDrain, NameTag, NightMap, OfflineStamp, PlaceSlug } from "./pages";

// Footage stand-in: pre-extracted frames <prefix>_<n>.jpg, one per composition frame, with the build's grade/push.
const Foot = ({ prefix, n, rcv = false }: { prefix: string; n: number; rcv?: boolean }) => {
  const f = useCurrentFrame();
  const i = Math.min(n, f + 1);
  const scale = interpolate(f, [0, n], [1, rcv ? 1.07 : 1.05], CL);
  return (
    <AbsoluteFill>
      <Img src={staticFile(`${prefix}_${i}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(scale),
        filter: rcv ? undefined : "brightness(0.8) contrast(1.08) saturate(0.7)" }} />
      {rcv ? <ReceiptVignette /> : null}
    </AbsoluteFill>
  );
};

export const Hook = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sequence from={0} durationInFrames={21} layout="none"><NightMap src={staticFile("F02.jpg")} view="top" /></Sequence>
    <Sequence from={21} durationInFrames={24} layout="none"><NightMap src={staticFile("F01.jpg")} view="iss" stepAt={12} /></Sequence>
    <Sequence from={45} durationInFrames={27} layout="none"><Foot prefix="pyong" n={27} /></Sequence>
    <Sequence from={72} durationInFrames={26} layout="none"><Foot prefix="gop" n={26} rcv /></Sequence>
    <Sequence from={98} durationInFrames={43} layout="none"><HeistDrain land={16} /></Sequence>
    <Sequence from={141} durationInFrames={18} layout="none"><Foot prefix="ceo" n={18} /></Sequence>
    <Sequence from={186} durationInFrames={26} layout="none"><Globe name="Globe North Korea" target={[127.3, 40.2]} from={[104, 22]} countryId="408" label="NORTH KOREA" stamp="FBI CONFIRMED" stampAt={12} turn={14} pinAt={10} /></Sequence>
    <Sequence from={45} durationInFrames={27} layout="none"><OfflineStamp at={10} /></Sequence>
    <Sequence from={45} durationInFrames={27} layout="none"><PlaceSlug place="PYONGYANG" country="NORTH KOREA" at={1} /></Sequence>
    <Sequence from={141} durationInFrames={18} layout="none"><NameTag name="BEN ZHOU" role="CEO · BYBIT" at={1} /></Sequence>
    <Finish />
    <MinimalCaptions transcript={cap as any} />
  </AbsoluteFill>
);
