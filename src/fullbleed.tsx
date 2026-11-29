import React from 'react';
import { interpolate } from 'remotion';
import { C, FONT, SCRIPT } from './theme';
import { Avatar, UMark, Wordmark, clamp, ease, usePop } from './ui';
import { PEOPLE } from './data';

/* -------------------------------------------------------------- meet upfolk */

export const Meet: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const u = usePop(t, 0.06, { damping: 13, stiffness: 190, mass: 0.6 });
  const uOut = ease(t, 1.15, 0.35);
  const w = usePop(t, 1.28, { damping: 12, stiffness: 210, mass: 0.5 });
  const script = ease(t, 1.75, 0.6);
  const row = portrait ? { y: 952, s: 118 } : { y: 792, s: 108 };
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: '50%', top: portrait ? 430 : 250, width: 1400, height: 900, transform: 'translate(-50%, 0)', background: 'radial-gradient(600px 420px at 50% 40%, #f7ece4 0%, rgba(251,250,248,0) 70%)' }} />

      {/* the U mark lands first */}
      <div style={{
        position: 'absolute', left: '50%', top: portrait ? 690 : 420,
        transform: `translate(-50%, -50%) scale(${u * (1 - uOut * 0.9)})`,
        opacity: u * (1 - uOut),
      }}>
        <UMark s={portrait ? 380 : 340} />
      </div>

      {/* wordmark slam */}
      <div style={{
        position: 'absolute', left: '50%', top: portrait ? 600 : 450,
        transform: `translate(-50%, -50%) scale(${0.7 + w * 0.3})`,
        opacity: w,
      }}>
        <Wordmark h={portrait ? 370 : 410} />
      </div>

      <div style={{
        position: 'absolute', left: '50%', top: portrait ? 838 : 700, transform: 'translateX(-50%) rotate(-2deg)',
        fontFamily: SCRIPT, fontSize: portrait ? 46 : 44, color: C.clay, opacity: script,
        whiteSpace: 'nowrap',
      }}>
        we're the big dogs now
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, top: row.y, display: 'flex', justifyContent: 'center', gap: portrait ? 22 : 26 }}>
        {['ada', 'kwame', 'priya', 'tom', 'noor'].map((k, i) => {
          const p = usePop(t, 1.55 + i * 0.07, { damping: 12, stiffness: 200, mass: 0.5 });
          return (
            <div key={k} style={{ transform: `translateY(${(1 - p) * 40}px) scale(${0.7 + p * 0.3})`, opacity: p }}>
              <Avatar seed={PEOPLE[k].seed} size={row.s} ring={C.paper} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ who it's for */

const WHO = [
  { k: 'ada', role: 'Founder', note: 'Runs a two-person studio. Hires, quotes, ships.' },
  { k: 'kwame', role: 'Freelancer', note: 'One project at a time. Says what it costs.' },
  { k: 'priya', role: 'Job seeker', note: 'Wants a small team and a real salary range.' },
];

export const Who: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const head = ease(t, 0.05, 0.5);
  const cards = (i: number) => usePop(t, 0.25 + i * 0.28, { damping: 15, stiffness: 160, mass: 0.7 });
  const p0 = cards(0), p1 = cards(1), p2 = cards(2);
  const ps = [p0, p1, p2];

  if (portrait) {
    return (
      <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT }}>
        <div style={{ position: 'absolute', left: 72, right: 72, top: 210, opacity: head, transform: `translateY(${(1 - head) * 22}px)` }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: C.clay, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Who it's for</div>
          <div style={{ fontSize: 62, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.02, marginTop: 16 }}>
            Built for the people who do the work.
          </div>
        </div>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 700, display: 'flex', gap: 18 }}>
          {WHO.map((w, i) => (
            <div key={w.k} style={{
              flex: 1, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 26, padding: '26px 18px 22px',
              textAlign: 'center', boxShadow: '0 18px 40px rgba(20,19,16,0.06)',
              opacity: ps[i], transform: `translateY(${(1 - ps[i]) * 40}px)`,
            }}>
              <Avatar seed={PEOPLE[w.k].seed} size={168} />
              <div style={{ fontSize: 22, fontWeight: 650, letterSpacing: '-0.02em', marginTop: 16 }}>{PEOPLE[w.k].name}</div>
              <div style={{ display: 'inline-block', marginTop: 8, fontSize: 12, fontWeight: 600, color: C.clay, background: C.clayTint, borderRadius: 999, padding: '5px 12px' }}>{w.role}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.45, marginTop: 12 }}>{w.note}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT }}>
      <div style={{ position: 'absolute', left: 96, top: 300, width: 700, opacity: head, transform: `translateY(${(1 - head) * 22}px)` }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.clay, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Who it's for</div>
        <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.02, marginTop: 18 }}>
          Built for the people who do the work.
        </div>
        <div style={{ fontSize: 20, color: C.muted, marginTop: 24, lineHeight: 1.45, maxWidth: 540 }}>
          One profile. One line about what you actually do. No job titles invented by a committee.
        </div>
      </div>
      <div style={{ position: 'absolute', left: 860, right: 96, top: 400, display: 'flex', gap: 20 }}>
        {WHO.map((w, i) => (
          <div key={w.k} style={{
            flex: 1, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 24, padding: '24px 18px 20px',
            textAlign: 'center', boxShadow: '0 18px 40px rgba(20,19,16,0.06)',
            opacity: ps[i], transform: `translateY(${(1 - ps[i]) * 46}px)`,
          }}>
            <Avatar seed={PEOPLE[w.k].seed} size={132} />
            <div style={{ fontSize: 20, fontWeight: 650, letterSpacing: '-0.02em', marginTop: 14 }}>{PEOPLE[w.k].name}</div>
            <div style={{ display: 'inline-block', marginTop: 7, fontSize: 11.5, fontWeight: 600, color: C.clay, background: C.clayTint, borderRadius: 999, padding: '4px 11px' }}>{w.role}</div>
            <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.45, marginTop: 10 }}>{w.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------- end card */

export const CTA: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const w = usePop(t, 0.0, { damping: 12, stiffness: 200, mass: 0.55 });
  const tag = ease(t, 0.62, 0.55);
  const btn = usePop(t, 3.35, { damping: 14, stiffness: 170, mass: 0.6 });
  const chars = ease(t, 4.9, 0.8);
  const lock = ease(t, 6.85, 0.55);
  const main = 1 - lock;
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: '50%', top: portrait ? 780 : 560, width: 1500, height: 1100, transform: 'translate(-50%, -50%)', background: 'radial-gradient(620px 420px at 50% 50%, #f7ece4 0%, rgba(251,250,248,0) 70%)' }} />

      {/* main lockup */}
      <div style={{ position: 'absolute', inset: 0, opacity: main }}>
        <div style={{
          position: 'absolute', left: '50%', top: portrait ? 500 : 340,
          transform: `translate(-50%, -50%) scale(${0.82 + w * 0.18})`, opacity: w,
        }}>
          <Wordmark h={portrait ? 260 : 250} />
        </div>

        <div style={{
          position: 'absolute', left: 0, right: 0, top: portrait ? 700 : 505, textAlign: 'center',
          padding: portrait ? '0 90px' : '0 200px',
          fontSize: portrait ? 52 : 52, fontWeight: 500, letterSpacing: '-0.035em', lineHeight: 1.16,
          opacity: tag, transform: `translateY(${(1 - tag) * 24}px)`,
        }}>
          Good people and small businesses find each other.
        </div>

        <div style={{
          position: 'absolute', left: '50%', top: portrait ? 940 : 660, transform: `translate(-50%, 0) translateY(${(1 - btn) * 26}px)`,
          opacity: btn, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
        }}>
          <div style={{ background: C.clay, color: '#fff', borderRadius: 999, padding: portrait ? '20px 38px' : '18px 34px', fontSize: portrait ? 24 : 22, fontWeight: 600, letterSpacing: '-0.01em', boxShadow: '0 18px 40px rgba(173,79,40,0.28)' }}>
            Join the early testers
          </div>
          <div style={{ fontSize: portrait ? 22 : 20, fontWeight: 600, letterSpacing: '-0.01em' }}>upfolk.app</div>
        </div>

        <div style={{ position: 'absolute', left: 0, right: 0, top: portrait ? 1190 : 800, display: 'flex', justifyContent: 'center', gap: portrait ? 20 : 24, opacity: chars }}>
          {['ada', 'kwame', 'priya', 'tom', 'noor'].map((k, i) => (
            <div key={k} style={{ transform: `translateY(${(1 - chars) * 30 + (i % 2) * 10}px)` }}>
              <Avatar seed={PEOPLE[k].seed} size={portrait ? 104 : 92} />
            </div>
          ))}
        </div>
      </div>

      {/* final wordmark + U mark */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: portrait ? 40 : 30, opacity: lock }}>
        <UMark s={portrait ? 120 : 96} />
        <Wordmark h={portrait ? 170 : 140} />
        <div style={{ fontSize: portrait ? 24 : 20, fontWeight: 600, color: C.muted, letterSpacing: '0.01em' }}>upfolk.app</div>
      </div>
    </div>
  );
};
