import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT } from './theme';
import { DemoTag, Wordmark, clamp, ease } from './ui';
import { OldNetwork, SignUp, JobsScreen, FeedScreen, ImportScreen } from './screens';
import { Meet, Who, CTA } from './fullbleed';
import timings from './timings.json';
import wordsRaw from './words.json';

export const TOTAL = 61;

const T = {
  meet: 7.3,
  who: 9.9,
  signup: 13.6,
  jobs: 23.6,
  feed: 32.6,
  import: 42.6,
  cta: 52.4,
};

/* ------------------------------------------------------------- captions */

type W = { w: string; s: number; e: number };
type Group = { start: number; end: number; words: W[] };

const GROUPS: Group[] = (() => {
  const out: Group[] = [];
  const words = wordsRaw as W[];
  let ptr = 0;
  for (const line of timings.lines) {
    const begin = ptr;
    while (ptr < words.length && words[ptr].s < line.end + 0.3) ptr++;
    const ws = words.slice(begin, ptr);
    if (!ws.length) continue;
    const a = ws[0].s;
    const b = ws[ws.length - 1].e;
    const span = Math.max(0.001, b - a);
    const scale = (line.end - line.start) / span;
    const norm = ws.map((x) => ({ ...x, s: line.start + (x.s - a) * scale, e: line.start + (x.e - a) * scale }));
    let cur: W[] = [];
    for (const w of norm) {
      cur.push(w);
      const chars = cur.reduce((n, x) => n + x.w.length + 1, 0);
      if (cur.length >= 4 || chars > 26) {
        out.push({ start: cur[0].s, end: w.e, words: cur });
        cur = [];
      }
    }
    if (cur.length) out.push({ start: cur[0].s, end: cur[cur.length - 1].e, words: cur });
  }
  return out;
})();

const Captions: React.FC<{ t: number }> = ({ t }) => {
  let g = GROUPS[0];
  for (const x of GROUPS) if (t >= x.start - 0.12) g = x;
  if (t < 0.3 || t > T.cta - 0.05) return null;
  const p = ease(t, g.start - 0.12, 0.2);
  return (
    <div
      style={{
        position: 'absolute', left: 70, right: 70, top: 1345, height: 300,
        display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        fontFamily: FONT, fontSize: 48, lineHeight: 1.18, fontWeight: 600, letterSpacing: '-0.03em',
        opacity: p, transform: `translateY(${(1 - p) * 12}px)`,
      }}
    >
      <div>
        {g.words.map((w, i) => {
          const spoken = t >= w.s;
          const current = spoken && (i === g.words.length - 1 || t < g.words[i + 1].s);
          return (
            <span
              key={`${w.w}-${i}`}
              style={{
                color: current ? C.clay : C.ink,
                opacity: spoken ? 1 : 0.3,
                display: 'inline-block',
                margin: '0 7px',
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------- layout */

const Copy: React.FC<{
  kicker: string; head: React.ReactNode; sub: React.ReactNode; t: number; portrait: boolean;
}> = ({ kicker, head, sub, t, portrait }) => {
  const p = ease(t, 0.03, 0.45);
  return (
    <div style={{
      position: 'absolute',
      left: portrait ? 72 : 96,
      top: portrait ? 186 : 120,
      width: portrait ? 936 : 630,
      height: portrait ? 380 : 840,
      display: 'flex', flexDirection: 'column', justifyContent: portrait ? 'flex-start' : 'center',
      opacity: p, transform: `translateY(${(1 - p) * 20}px)`,
    }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: C.clay, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{kicker}</div>
      <div style={{ fontSize: portrait ? 56 : 66, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.01, marginTop: 18 }}>{head}</div>
      <div style={{ fontSize: portrait ? 21 : 21, color: C.muted, lineHeight: 1.5, marginTop: 22, maxWidth: portrait ? 860 : 540 }}>{sub}</div>
    </div>
  );
};

const HookCopy: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const p = ease(t, 0.1, 0.5);
  const items: [string, number][] = [['Job titles.', 2.8], ['Humblebrags.', 3.7], ['Blessed.', 5.58]];
  const turn = ease(t, 6.7, 0.45);
  return (
    <div style={{
      position: 'absolute', left: portrait ? 72 : 96, top: portrait ? 186 : 120,
      width: portrait ? 936 : 630, height: portrait ? 380 : 840,
      display: 'flex', flexDirection: 'column', justifyContent: portrait ? 'flex-start' : 'center',
      opacity: p, transform: `translateY(${(1 - p) * 18}px)`,
    }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#8a8a84', letterSpacing: '0.18em', textTransform: 'uppercase' }}>The other place</div>
      <div style={{ fontSize: portrait ? 56 : 66, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.01, marginTop: 18, color: '#2c2c29' }}>
        Built for corporations.
      </div>
      <div style={{ fontSize: portrait ? 28 : 28, fontWeight: 500, color: '#4a4a46', marginTop: 22, letterSpacing: '-0.02em', lineHeight: 1.35 }}>
        {items.map(([label, cue]) => {
          const on = ease(t, cue, 0.35);
          return (
            <span key={label} style={{ marginRight: 10, background: `rgba(20,19,16,${0.09 * on})`, borderRadius: 6, padding: '1px 4px', boxDecorationBreak: 'clone' }}>
              {label}
            </span>
          );
        })}
      </div>
      <div style={{ fontSize: portrait ? 30 : 30, fontWeight: 600, color: C.clay, marginTop: 26, opacity: turn, transform: `translateY(${(1 - turn) * 10}px)` }}>
        Yours shouldn't be.
      </div>
    </div>
  );
};

const Browser: React.FC<{
  t: number; url: string; cold: boolean; portrait: boolean; children: React.ReactNode;
}> = ({ t, url, cold, portrait, children }) => {
  if (portrait) {
    return (
      <div style={{
        position: 'absolute', left: 60, top: 590, width: 960, height: 680, borderRadius: 30, overflow: 'hidden',
        border: `1px solid ${cold ? C.gLine : C.line}`,
        boxShadow: cold ? '0 30px 70px rgba(20,19,16,0.14)' : '0 30px 80px rgba(20,19,16,0.13)',
        background: cold ? C.gBg : C.paper,
      }}>{children}</div>
    );
  }
  return (
    <div style={{
      position: 'absolute', left: 800, top: 164, width: 1000, height: 752, borderRadius: 24, overflow: 'hidden',
      border: `1px solid ${cold ? C.gLine : C.line}`,
      boxShadow: cold ? '0 40px 100px rgba(20,19,16,0.16)' : '0 44px 110px rgba(20,19,16,0.16)',
      background: cold ? C.gSoft : '#fff',
    }}>
      <div style={{ height: 52, display: 'flex', alignItems: 'center', gap: 7, padding: '0 18px', borderBottom: `1px solid ${cold ? C.gLine : '#ece8e0'}`, background: cold ? C.gSoft : '#f7f4ee', position: 'relative' }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: cold ? '#c9c9c4' : '#ddd7cc' }} />
        ))}
        <div style={{
          position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: 400, height: 28, borderRadius: 8,
          background: cold ? '#e4e4e0' : '#fff', border: `1px solid ${cold ? C.gLine : '#eae5db'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          fontSize: 11.5, color: cold ? C.gMuted : C.muted, letterSpacing: '0.01em',
        }}>
          <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}><rect x="5" y="10.5" width="14" height="9.5" rx="2.4" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></svg>
          {url}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 20, top: 62 }}>{children}</div>
    </div>
  );
};

/* ------------------------------------------------------------------- ad */

export const UpfolkAd: React.FC<{ format?: 'land' | 'port' }> = ({ format = 'land' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const portrait = format === 'port';
  const cold = t < T.meet;

  const bg = cold ? C.gBg : C.paper;

  let scene: React.ReactNode = null;
  let url = 'upfolk.app';
  if (t < T.meet) {
    scene = <OldNetwork t={t} />;
    url = 'network.example';
  } else if (t < T.who) {
    scene = null;
    url = 'upfolk.app';
  } else if (t < T.signup) {
    scene = null;
  } else if (t < T.jobs) {
    scene = <SignUp t={t - T.signup} />;
    url = 'upfolk.app/join';
  } else if (t < T.feed) {
    scene = <JobsScreen t={t - T.jobs} />;
    url = 'upfolk.app/jobs';
  } else if (t < T.import) {
    scene = <FeedScreen t={t - T.feed} />;
    url = 'upfolk.app/feed';
  } else if (t < T.cta) {
    scene = <ImportScreen t={t - T.import} />;
    url = 'upfolk.app/import';
  }

  const flash = (() => {
    const cuts = [T.meet, T.who, T.signup, T.jobs, T.feed, T.import, T.cta];
    for (const c of cuts) {
      const d = t - c;
      if (d > -0.05 && d < 0.26) {
        return d < 0 ? interpolate(d, [-0.05, 0], [0, 0.9], clamp) : interpolate(d, [0, 0.26], [0.9, 0], clamp);
      }
    }
    return 0;
  })();

  return (
    <AbsoluteFill style={{ background: bg, fontFamily: FONT, color: C.ink }}>
      <Audio src={staticFile('audio.wav')} />
      {/* warm paper wash */}
      {!cold && (
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(1200px 700px at 78% 40%, #f6f1e8 0%, rgba(251,250,248,0) 62%)' }} />
      )}

      {/* app window / phone card */}
      {scene && (t >= T.signup) && (
        <Browser t={t} url={url} cold={false} portrait={portrait}>{scene}</Browser>
      )}
      {scene && t < T.meet && (
        <Browser t={t} url={url} cold portrait={portrait}>{scene}</Browser>
      )}

      {/* copy */}
      {t < T.meet && <HookCopy t={t} portrait={portrait} />}
      {t >= T.signup && t < T.jobs && (
        <Copy
          t={t - T.signup}
          portrait={portrait}
          kicker="Signing up"
          head={<>Email. Six digits.<br />You're in.</>}
          sub={<>No password. Pick a character, add one line about what you do. That's the whole sign-up.</>}
        />
      )}
      {t >= T.jobs && t < T.feed && (
        <Copy
          t={t - T.jobs}
          portrait={portrait}
          kicker="Jobs"
          head={<>The pay is<br />on the card.</>}
          sub={<>Every role carries a real range, and the top can't be more than three times the bottom.</>}
        />
      )}
      {t >= T.feed && t < T.import && (
        <Copy
          t={t - T.feed}
          portrait={portrait}
          kicker="The feed"
          head={<>Work, not<br />thought leadership.</>}
          sub={<>Ask for help. Offer what you do. Hire someone good. Launch the thing. And the wins too.</>}
        />
      )}
      {t >= T.import && t < T.cta && (
        <Copy
          t={t - T.import}
          portrait={portrait}
          kicker="Moving over"
          head={<>Bring your profile.<br />Keep your connections.</>}
          sub={<>Your export is read in the browser. Connections are counted, never copied.</>}
        />
      )}

      {/* full bleed scenes */}
      {t >= T.meet && t < T.who && <Meet t={t - T.meet} portrait={portrait} />}
      {t >= T.who && t < T.signup && <Who t={t - T.who} portrait={portrait} />}
      {t >= T.cta && <CTA t={t - T.cta} portrait={portrait} />}

      {/* persistent brand */}
      {t >= T.meet && t < T.cta && (
        <div style={{ position: 'absolute', left: portrait ? 72 : 96, top: portrait ? 66 : 58, opacity: ease(t, T.meet, 0.4) }}>
          <Wordmark h={portrait ? 30 : 30} />
        </div>
      )}

      {/* captions */}
      {portrait && <Captions t={t} />}

      {/* demo tag + progress */}
      <div style={{ position: 'absolute', left: portrait ? 0 : 96, right: portrait ? 0 : undefined, bottom: portrait ? 44 : 38, display: 'flex', justifyContent: portrait ? 'center' : 'flex-start' }}>
        <DemoTag />
      </div>
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 4, width: `${(t / TOTAL) * 100}%`, background: C.clay }} />

      {/* texture + vignette */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(130% 110% at 50% 38%, rgba(20,19,16,0) 55%, rgba(20,19,16,0.07) 100%)', pointerEvents: 'none' }} />
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.028, pointerEvents: 'none' }}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* cut flash */}
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: cold ? '#fff' : C.paper, opacity: flash }} />}
    </AbsoluteFill>
  );
};
