import React from "react";
import { Composition } from "remotion";
import { PaperCollage, CurveCollage } from "./Collage";

export const Root = () => <>
  <Composition id="PaperCollage" component={PaperCollage} width={1080} height={1920} fps={24} durationInFrames={101} />
  <Composition id="CurveCollage" component={CurveCollage} width={1080} height={1920} fps={24} durationInFrames={32} />
</>;
