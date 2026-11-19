import React from 'react';
import {Composition, staticFile} from 'remotion';
import {Reel} from './Reel';
import type {Storyboard} from './types';

type Props = {slug: string; storyboard?: Storyboard};

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={({slug, storyboard}: Props) => (storyboard ? <Reel storyboard={storyboard} slug={slug} /> : null)}
    width={1920}
    height={1080}
    fps={25}
    durationInFrames={250}
    defaultProps={{slug: 'demo'} as Props}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`projects/${props.slug}/storyboard.json`));
      const storyboard = (await res.json()) as Storyboard;
      return {
        props: {...props, storyboard},
        fps: storyboard.fps ?? 25,
        width: storyboard.width ?? 1920,
        height: storyboard.height ?? 1080,
        durationInFrames: Math.ceil(storyboard.duration * (storyboard.fps ?? 25)),
      };
    }}
  />
);
