import React from 'react';
import { Composition } from 'remotion';
import { loadFont as loadGeist } from '@remotion/google-fonts/Geist';
import { loadFont as loadPacifico } from '@remotion/google-fonts/Pacifico';
import { UpfolkAd, TOTAL } from './UpfolkAd';

loadGeist('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] });
loadPacifico('normal', { weights: ['400'], subsets: ['latin'] });

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="UpfolkLandscape"
      component={UpfolkAd}
      durationInFrames={TOTAL * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ format: 'land' as const }}
    />
    <Composition
      id="UpfolkPortrait"
      component={UpfolkAd}
      durationInFrames={TOTAL * 30}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ format: 'port' as const }}
    />
  </>
);
