import React from "react";
import { Composition } from "remotion";
import App from "./App";

export const Root = () => <Composition id="GTA" component={App} width={1920} height={1080} fps={25} durationInFrames={2508} />;
