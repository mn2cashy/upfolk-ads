import React from 'react';
import { Composition } from 'remotion';
import { loadFont as loadGeist } from '@remotion/google-fonts/Geist';
import { loadFont as loadPacifico } from '@remotion/google-fonts/Pacifico';
import { UpfolkAd, TOTAL } from './UpfolkAd';
import { FlagshipAd, FLAGSHIP_TOTAL } from './flagship';
import { CampaignAd, type CampaignKey } from './CampaignAd';
import { Fresh5Ad, freshDuration, type FreshKey } from './Fresh5Ad';
import tComp from './timings_competitive.json';
import tNine from './timings_ninepm.json';
import tSmall from './timings_smalllist.json';

loadGeist('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] });
loadPacifico('normal', { weights: ['400'], subsets: ['latin'] });

const frames = (tl: { lines: { end: number }[] }) =>
  Math.ceil((tl.lines[tl.lines.length - 1].end + 2.2) * 30);

const campaign = (id: string, keyName: CampaignKey, format: 'land' | 'port', tl: { lines: { end: number }[] }) => (
  <Composition
    id={id}
    component={CampaignAd}
    durationInFrames={frames(tl)}
    fps={30}
    width={format === 'land' ? 1920 : 1080}
    height={format === 'land' ? 1080 : 1920}
    defaultProps={{ keyName, format }}
  />
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="UpfolkLandscape" component={UpfolkAd} durationInFrames={TOTAL * 30} fps={30} width={1920} height={1080} defaultProps={{ format: 'land' as const }} />
    <Composition id="UpfolkPortrait" component={UpfolkAd} durationInFrames={TOTAL * 30} fps={30} width={1080} height={1920} defaultProps={{ format: 'port' as const }} />

    {campaign('CompetitiveLand', 'competitive', 'land', tComp)}
    {campaign('CompetitivePort', 'competitive', 'port', tComp)}
    {campaign('NinePMLand', 'ninepm', 'land', tNine)}
    {campaign('NinePMPort', 'ninepm', 'port', tNine)}
    {campaign('SmallListLand', 'smalllist', 'land', tSmall)}
    {campaign('SmallListPort', 'smalllist', 'port', tSmall)}
    <Composition id="FlagshipLand" component={FlagshipAd} durationInFrames={FLAGSHIP_TOTAL * 30} fps={30} width={1920} height={1080} defaultProps={{ format: 'land' as const }} />
    <Composition id="FlagshipPort" component={FlagshipAd} durationInFrames={FLAGSHIP_TOTAL * 30} fps={30} width={1080} height={1920} defaultProps={{ format: 'port' as const }} />

    {(['groupchat', 'receipts', 'under50', 'private', 'onefile'] as FreshKey[]).flatMap((k) => {
      const name = k.charAt(0).toUpperCase() + k.slice(1);
      return [
        <Composition key={`${k}-land`} id={`Fresh${name}Land`} component={Fresh5Ad}
          durationInFrames={freshDuration(k)} fps={30} width={1920} height={1080}
          defaultProps={{ keyName: k, format: 'land' as const }} />,
        <Composition key={`${k}-port`} id={`Fresh${name}Port`} component={Fresh5Ad}
          durationInFrames={freshDuration(k)} fps={30} width={1080} height={1920}
          defaultProps={{ keyName: k, format: 'port' as const }} />,
      ];
    })}
  </>
);
