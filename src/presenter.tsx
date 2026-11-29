import React from 'react';
import { interpolate } from 'remotion';
import { C, FONT, SCRIPT } from './theme';
import { Avatar, UMark, Wordmark, ease, usePop } from './ui';
import { PEOPLE } from './data';

const BIZ = [
  { name: 'Northlight Studio', city: 'Bristol', initials: 'NS', tint: C.clay, seed: 'ada' },
  { name: 'Haddad Ceramics', city: 'Brighton', initials: 'HC', tint: '#3e5c4a', seed: 'noor' },
  { name: 'Iverson Joinery', city: 'Leeds', initials: 'IJ', tint: '#2f4a6d', seed: 'tom' },
];

/** Character-led opening. A real Upfolk person introduces herself and the product. */
export const Intro: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const p = usePop(t, 0.05, { damping: 16, stiffness: 150, mass: 0.75 });
  const word = usePop(t, 5.55, { damping: 12, stiffness: 200, mass: 0.55 });
  const netLine = ease(t, 6.85, 0.55);
  const net = usePop(t, 7.0, { damping: 13, stiffness: 185, mass: 0.6 });
  const bizLine = ease(t, 9.35, 0.5);
  const biz = usePop(t, 9.45, { damping: 14, stiffness: 170, mass: 0.6 });
  const bob = Math.sin(t * 2.1) * 5;

  if (portrait) {
    return (
      <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 180, height: 1100, background: 'radial-gradient(520px 460px at 50% 35%, #f7ece4 0%, rgba(251,250,248,0) 72%)' }} />

        <div style={{ position: 'absolute', left: '50%', top: 250, transform: `translateX(-50%) translateY(${(1 - p) * 40 + bob}px) scale(${0.8 + p * 0.2})`, opacity: p }}>
          <Avatar seed={PEOPLE.ada.seed} size={310} ring={C.paper} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 580, textAlign: 'center', opacity: p }}>
          <div style={{ fontSize: 30, fontWeight: 650, letterSpacing: '-0.03em' }}>Ada Mensah</div>
          <div style={{ fontSize: 17, color: C.muted, marginTop: 5 }}>Founder · Northlight Studio, Bristol</div>
        </div>

        <div style={{
          position: 'absolute', left: '50%', top: 760, transform: `translateX(-50%) scale(${0.72 + word * 0.28})`,
          opacity: word,
        }}>
          <Wordmark h={128} />
        </div>
        <div style={{
          position: 'absolute', left: 80, right: 80, top: 915, textAlign: 'center',
          fontSize: 30, fontWeight: 500, lineHeight: 1.25, letterSpacing: '-0.025em',
          opacity: netLine, transform: `translateY(${(1 - netLine) * 16}px)`,
        }}>
          A network for people who actually make things.
        </div>

        <div style={{ position: 'absolute', left: 0, right: 0, top: 1030, display: 'flex', justifyContent: 'center', gap: 16 }}>
          {['kwame', 'noor', 'tom'].map((k, i) => {
            const q = usePop(t, 7.0 + i * 0.1, { damping: 13, stiffness: 185, mass: 0.6 });
            return <div key={k} style={{ transform: `translateY(${(1 - q) * 28}px) scale(${0.7 + q * 0.3})`, opacity: q }}><Avatar seed={PEOPLE[k].seed} size={88} ring={C.paper} /></div>;
          })}
        </div>

        <div style={{ position: 'absolute', left: 70, right: 70, top: 1150, display: 'flex', gap: 10, opacity: bizLine }}>
          {BIZ.map((b, i) => {
            const q = usePop(t, 9.45 + i * 0.12, { damping: 14, stiffness: 170, mass: 0.6 });
            return (
              <div key={b.name} style={{
                flex: 1, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 16,
                padding: '12px 10px', display: 'flex', alignItems: 'center', gap: 9,
                opacity: q, transform: `translateY(${(1 - q) * 22}px)`,
              }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: b.tint, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700 }}>{b.initials}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 650, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.name}</div>
                  <div style={{ fontSize: 10.5, color: C.muted }}>{b.city}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{
          position: 'absolute', left: '50%', top: 1290, transform: 'translateX(-50%) rotate(-2deg)',
          fontFamily: SCRIPT, color: C.clay, fontSize: 28, opacity: bizLine, whiteSpace: 'nowrap',
        }}>
          good people and small businesses
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 180, top: 130, width: 1500, height: 900, background: 'radial-gradient(620px 480px at 30% 40%, #f7ece4 0%, rgba(251,250,248,0) 70%)' }} />

      {/* presenter */}
      <div style={{ position: 'absolute', left: 280, top: 210, transform: `translateY(${(1 - p) * 50 + bob}px) scale(${0.82 + p * 0.18})`, opacity: p }}>
        <Avatar seed={PEOPLE.ada.seed} size={450} ring={C.paper} />
      </div>
      <div style={{ position: 'absolute', left: 250, top: 738, opacity: p }}>
        <div style={{ fontSize: 34, fontWeight: 650, letterSpacing: '-0.035em' }}>Ada Mensah</div>
        <div style={{ fontSize: 19, color: C.muted, marginTop: 5 }}>Founder · Northlight Studio, Bristol</div>
      </div>

      {/* she introduces herself before the brand appears */}
      <div style={{
        position: 'absolute', left: 810, top: 455, width: 330,
        background: C.paper, border: `1px solid ${C.line}`, borderRadius: 18,
        padding: '18px 22px', boxShadow: '0 18px 40px rgba(20,19,16,0.06)',
        opacity: Math.max(
          interpolate(t, [0.3, 0.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * interpolate(t, [2.3, 2.6], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          interpolate(t, [2.5, 2.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * interpolate(t, [5.2, 5.5], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        ),
      }}>
        <div style={{ position: 'absolute', left: -8, top: 34, width: 16, height: 16, background: C.paper, borderLeft: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, transform: 'rotate(45deg)' }} />
        <div style={{ position: 'absolute', left: 22, top: 18, fontSize: 31, fontWeight: 600, letterSpacing: '-0.03em', opacity: interpolate(t, [2.3, 2.6], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>Hi. I'm Ada.</div>
        <div style={{ position: 'absolute', left: 22, top: 18, fontSize: 28, fontWeight: 550, letterSpacing: '-0.025em', lineHeight: 1.2, opacity: interpolate(t, [2.5, 2.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>I make furniture in Bristol.</div>
        <div style={{ height: 86 }} />
      </div>

      {/* brand story */}
      <div style={{
        position: 'absolute', left: 1120, top: 285, transform: `scale(${0.72 + word * 0.28})`,
        opacity: word, transformOrigin: 'left center',
      }}>
        <Wordmark h={175} />
      </div>
      <div style={{
        position: 'absolute', left: 1120, top: 510, width: 640,
        fontSize: 37, fontWeight: 500, letterSpacing: '-0.035em', lineHeight: 1.18,
        opacity: netLine, transform: `translateY(${(1 - netLine) * 20}px)`,
      }}>
        A network for people who actually make things.
      </div>
      <div style={{ position: 'absolute', left: 1120, top: 650, display: 'flex', gap: 14 }}>
        {['kwame', 'noor', 'tom'].map((k, i) => {
          const q = usePop(t, 7.0 + i * 0.1, { damping: 13, stiffness: 185, mass: 0.6 });
          return <div key={k} style={{ transform: `translateY(${(1 - q) * 34}px) scale(${0.7 + q * 0.3})`, opacity: q }}><Avatar seed={PEOPLE[k].seed} size={104} ring={C.paper} /></div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 1120, top: 790, width: 660, display: 'flex', gap: 10, opacity: bizLine }}>
        {BIZ.map((b, i) => {
          const q = usePop(t, 9.45 + i * 0.12, { damping: 14, stiffness: 170, mass: 0.6 });
          return (
            <div key={b.name} style={{
              flex: 1, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 15,
              padding: '12px 11px', display: 'flex', alignItems: 'center', gap: 9,
              opacity: q, transform: `translateY(${(1 - q) * 24}px)`,
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 9, background: b.tint, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700 }}>{b.initials}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 650, whiteSpace: 'nowrap' }}>{b.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{b.city}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 1120, top: 930, fontFamily: SCRIPT, color: C.clay, fontSize: 34, transform: 'rotate(-2deg)', opacity: bizLine, whiteSpace: 'nowrap' }}>
        good people and small businesses
      </div>
    </div>
  );
};
