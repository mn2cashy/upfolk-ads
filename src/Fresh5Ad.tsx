import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT } from './theme';
import { DemoTag, ease } from './ui';
import { GroupChatScene, ReceiptsScene } from './fresh5a';
import { Under50Scene, PrivateScene, OneFileScene } from './fresh5b';
import tGroup from './timings_f5_groupchat.json';
import tReceipts from './timings_f5_receipts.json';
import tUnder from './timings_f5_under50.json';
import tPrivate from './timings_f5_private.json';
import tOne from './timings_f5_onefile.json';
import wGroup from './words_f5_groupchat.json';
import wReceipts from './words_f5_receipts.json';
import wUnder from './words_f5_under50.json';
import wPrivate from './words_f5_private.json';
import wOne from './words_f5_onefile.json';

export type FreshKey = 'groupchat' | 'receipts' | 'under50' | 'private' | 'onefile';

type Timings = { voice: string; duration: number; lines: { key: string; text: string; start: number; end: number }[] };
type Word = { w: string; s: number; e: number };
type SceneC = React.FC<{ t: number; portrait: boolean; L: (k: string) => number; dur: number }>;

const META: Record<FreshKey, { T: Timings; words: Word[]; Scene: SceneC }> = {
  groupchat: { T: tGroup as Timings, words: wGroup as Word[], Scene: GroupChatScene },
  receipts: { T: tReceipts as Timings, words: wReceipts as Word[], Scene: ReceiptsScene },
  under50: { T: tUnder as Timings, words: wUnder as Word[], Scene: Under50Scene },
  private: { T: tPrivate as Timings, words: wPrivate as Word[], Scene: PrivateScene },
  onefile: { T: tOne as Timings, words: wOne as Word[], Scene: OneFileScene },
};

export const freshDuration = (key: FreshKey) => Math.ceil((META[key].T.duration + 1.2) * 30);

/* portrait burned-in captions, word by word, from faster-whisper timings */
const Captions: React.FC<{ words: Word[]; t: number; dur: number }> = ({ words, t, dur }) => {
  const groups: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length >= 4 || /[.?!]$/.test(w.w)) { groups.push(cur); cur = []; }
  }
  if (cur.length) groups.push(cur);
  let g = groups[0] || [];
  for (const x of groups) if (t >= x[0].s - 0.08) g = x;
  if (t < 0.25 || t > dur - 1.0 || !g.length) return null;
  const p = ease(t, g[0].s - 0.08, 0.18);
  return (
    <div style={{
      position: 'absolute', left: 60, right: 60, top: 1500, minHeight: 260,
      display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      fontFamily: FONT, fontWeight: 600, fontSize: 54, lineHeight: 1.16, letterSpacing: '-0.03em',
      color: C.ink, opacity: p, transform: `translateY(${(1 - p) * 14}px)`,
    }}>
      <div style={{ background: 'rgba(251,250,248,0.86)', borderRadius: 24, padding: '18px 26px' }}>
        {g.map((w, i) => {
          const spoken = t >= w.s - 0.03;
          const live = spoken && (i === g.length - 1 || t < g[i + 1].s - 0.03);
          return <span key={`${w.w}-${i}`} style={{
            color: live ? C.clay : C.ink, opacity: spoken ? 1 : 0.32,
            display: 'inline-block', margin: '0 6px',
          }}>{w.w}</span>;
        })}
      </div>
    </div>
  );
};

export const Fresh5Ad: React.FC<{ keyName: FreshKey; format: 'land' | 'port' }> = ({ keyName, format }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const portrait = format === 'port';
  const m = META[keyName];
  const dur = m.T.duration + 1.2;
  const L = (k: string) => m.T.lines.find((l) => l.key === k)?.start ?? 0;
  const Scene = m.Scene;
  return (
    <AbsoluteFill style={{ background: C.paper, fontFamily: FONT, color: C.ink }}>
      <Audio src={staticFile(`audio_f5_${keyName}.wav`)} />
      <Scene t={t} portrait={portrait} L={L} dur={m.T.duration} />
      {portrait && <Captions words={m.words} t={t} dur={m.T.duration} />}
      <div style={{ position: 'absolute', left: portrait ? 0 : 96, right: portrait ? 0 : undefined,
        bottom: portrait ? 40 : 34, display: 'flex', justifyContent: portrait ? 'center' : 'flex-start' }}>
        <DemoTag />
      </div>
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 4,
        width: `${Math.min(100, (t / dur) * 100)}%`, background: C.clay }} />
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.025, pointerEvents: 'none' }}>
        <filter id={`grain-${keyName}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter={`url(#grain-${keyName})`} />
      </svg>
    </AbsoluteFill>
  );
};
