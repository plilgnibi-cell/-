import React from "react";
import { Composition } from "remotion";
import { TwoMinuteRule } from "./video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="TwoMinuteRule"
    component={TwoMinuteRule}
    durationInFrames={600}
    fps={30}
    width={1080}
    height={1920}
  />
);
