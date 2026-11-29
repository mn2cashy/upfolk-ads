import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT } from './theme';
import { CompetitiveAd, NinePMAd, SmallListAd } from './campaigns';

export type CampaignKey = 'competitive' | 'ninepm' | 'smalllist';

export const CampaignAd: React.FC<{ keyName: CampaignKey; format: 'land' | 'port' }> = ({ keyName, format }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const portrait = format === 'port';
  const body = keyName === 'competitive'
    ? <CompetitiveAd t={t} portrait={portrait} />
    : keyName === 'ninepm'
      ? <NinePMAd t={t} portrait={portrait} />
      : <SmallListAd t={t} portrait={portrait} />;

  return (
    <AbsoluteFill style={{ background: C.paper, fontFamily: FONT }}>
      <Audio src={staticFile(`audio_${keyName}.wav`)} />
      {body}
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 4, width: `${(t / (durationInFrames / fps)) * 100}%`, background: C.clay }} />
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.025, pointerEvents: 'none' }}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
