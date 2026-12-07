import React from "react";
import { Composition } from "remotion";
import { KnickerbockerShort, KNICKERBOCKER_FRAMES } from "./videos/knickerbocker/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="KnickerbockerShort" component={KnickerbockerShort} durationInFrames={KNICKERBOCKER_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
