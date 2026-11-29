import React from 'react';
import { Easing, interpolate } from 'remotion';
import { C, FONT, TINTS } from './theme';
import { Avatar, Wordmark, UMark, PayChip, PostCard, clamp } from './ui';
import { PEOPLE, POSTS, JOBS } from './data';
import tc from './timings_competitive.json';
import tn from './timings_ninepm.json';
import ts from './timings_smalllist.json';

const pop = (t: number, from: number, dur = 0.5) =>
  interpolate(t, [from, from + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.25)) });
const fade = (t: number, from: number, dur = 0.45) =>
  interpolate(t, [from, from + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const rise = (t: number, from: number, y = 24) => ({
  opacity: fade(t, from), transform: `translateY(${(1 - fade(t, from)) * y}px)`,
});
const sceneIdx = (t: number, starts: number[]) => starts.reduce((a, s, i) => (t >= s ? i : a), 0);

/* ================================================================ 1. dry comedy */

export const CompetitiveAd: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const starts = tc.lines.map((l) => l.start);
  const idx = sceneIdx(t, starts);
  const lt = t - starts[idx];
  const warm = idx >= 2;
  const bg = warm ? C.paper : C.gBg;
  const big = portrait ? 96 : 150;
  const mono = { fontFamily: FONT, letterSpacing: '-0.05em' };

  return (
    <div style={{ position: 'absolute', inset: 0, background: bg, fontFamily: FONT, color: warm ? C.ink : C.gInk, overflow: 'hidden' }}>
      {/* cold side */}
      {!warm && (
        <>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: portrait ? '100%' : 940, background: C.gBg }} />
          <div style={{
            position: 'absolute', left: portrait ? 60 : 100, top: portrait ? 330 : 250,
            width: portrait ? 960 : 780,
          }}>
            <div style={{ fontSize: portrait ? 16 : 18, fontWeight: 600, color: C.gMuted, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 18, ...rise(t, starts[0] + 0.2) }}>
              Your job ad says
            </div>
            <div style={{
              position: 'relative', display: 'inline-block', background: '#fff', border: `1px solid ${C.gLine}`,
              borderRadius: 18, padding: portrait ? '26px 28px' : '30px 36px',
              transform: `scale(${pop(t, starts[0] + 0.4)})`,
            }}>
              <div style={{ fontSize: big, fontWeight: 700, lineHeight: 1, ...mono }}>Competitive</div>
              <div style={{ fontSize: portrait ? 30 : 44, fontWeight: 500, color: C.gMuted, marginTop: 14 }}>salary</div>
              <div style={{
                position: 'absolute', left: 20, right: 20, top: '52%', height: 5, background: C.clay,
                transform: `scaleX(${fade(t, starts[1] + 0.5)})`, transformOrigin: 'left',
              }} />
            </div>
            <div style={{ fontSize: portrait ? 40 : 64, fontWeight: 650, color: C.clay, marginTop: 26, ...rise(t, starts[0] + 1.7) }}>
              means nothing.
            </div>
            {idx === 1 && (
              <div style={{ fontSize: portrait ? 30 : 46, fontWeight: 500, color: C.gInk, marginTop: 18, ...rise(t, starts[1] + 0.3) }}>
                whatever you don't ask for.
              </div>
            )}
          </div>
          {portrait && <div style={{ position: 'absolute', left: 60, right: 60, top: 900, height: 2, background: C.gLine }} />}
        </>
      )}

      {/* warm turn */}
      {warm && (
        <>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(1000px 700px at 70% 30%, #f7ece4 0%, rgba(251,250,248,0) 65%)' }} />
          {idx === 2 && (
            <div style={{ position: 'absolute', left: portrait ? 60 : 120, top: portrait ? 420 : 260, right: portrait ? 60 : 120 }}>
              <div style={{ fontSize: portrait ? 17 : 20, fontWeight: 600, color: C.clay, letterSpacing: '0.16em', textTransform: 'uppercase', ...rise(t, starts[2] + 0.2) }}>On Upfolk, before you apply</div>
              <div style={{ fontSize: portrait ? 66 : 130, fontWeight: 650, lineHeight: 1, marginTop: 20, ...mono, ...rise(t, starts[2] + 0.6) }}>
                £38,000 <span style={{ color: C.muted }}>–</span> £52,000
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 30, ...rise(t, starts[2] + 1.6) }}>
                <div style={{ background: C.ink, color: C.paper, borderRadius: 999, padding: '10px 22px', fontSize: portrait ? 20 : 26, fontWeight: 600, transform: 'rotate(-3deg)' }}>on the card</div>
                <div style={{ fontSize: portrait ? 20 : 26, color: C.muted }}>a real range, not a mystery</div>
              </div>
              <div style={{
                marginTop: portrait ? 50 : 70, padding: 18, borderRadius: 18, background: C.paper,
                border: `1px solid ${C.line}`, maxWidth: 700, ...rise(t, starts[2] + 2.6),
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Avatar seed={PEOPLE.ada.seed} size={52} />
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 650 }}>Studio Manager</div>
                    <div style={{ fontSize: 13, color: C.muted }}>Northlight Studio · Bristol</div>
                  </div>
                  <div style={{ marginLeft: 'auto' }}><PayChip job={JOBS[0]} size={16} /></div>
                </div>
              </div>
              <div style={{ fontSize: portrait ? 20 : 24, color: C.clay, marginTop: 24, fontWeight: 600, ...rise(t, starts[2] + 4.2) }}>
                Top ≤ 3× the bottom. Every role.
              </div>
            </div>
          )}
          {idx === 3 && (
            <div style={{ position: 'absolute', left: portrait ? 60 : 120, top: portrait ? 400 : 250, right: portrait ? 60 : 120 }}>
              <div style={{ fontSize: portrait ? 15 : 19, fontWeight: 600, color: C.clay, letterSpacing: '0.16em', textTransform: 'uppercase', ...rise(t, starts[3]) }}>And the people hiring</div>
              <div style={{ fontSize: portrait ? 52 : 80, fontWeight: 600, letterSpacing: '-0.045em', marginTop: 16, ...rise(t, starts[3] + 0.4) }}>
                are the people you'll work with.
              </div>
              <div style={{ display: 'flex', gap: portrait ? 12 : 26, marginTop: portrait ? 50 : 80 }}>
                {['ada', 'tom', 'noor'].map((k, i) => (
                  <div key={k} style={{ textAlign: 'center', ...rise(t, starts[3] + 1.2 + i * 0.4) }}>
                    <Avatar seed={PEOPLE[k].seed} size={portrait ? 130 : 190} ring={C.paper} />
                    <div style={{ fontSize: portrait ? 18 : 24, fontWeight: 650, marginTop: 14 }}>{PEOPLE[k].name}</div>
                    <div style={{ fontSize: portrait ? 13 : 16, color: C.muted }}>{PEOPLE[k].role}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {idx >= 4 && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: portrait ? 32 : 26 }}>
              <div style={{ transform: `scale(${pop(t, starts[4])})` }}><Wordmark h={portrait ? 170 : 200} /></div>
              <div style={{ fontSize: portrait ? 40 : 52, fontWeight: 500, letterSpacing: '-0.035em', textAlign: 'center', padding: portrait ? '0 70px' : '0 200px', ...rise(t, starts[4] + 0.8) }}>
                Good people and small businesses find each other.
              </div>
              <div style={{ fontSize: portrait ? 24 : 28, fontWeight: 600, color: C.clay, ...rise(t, starts[4] + 2.2) }}>upfolk.app</div>
            </div>
          )}
        </>
      )}
      <div style={{ position: 'absolute', left: portrait ? 70 : 100, bottom: 36, fontSize: 11, color: warm ? C.muted : C.gMuted, background: 'rgba(20,19,16,0.05)', borderRadius: 999, padding: '5px 11px' }}>Demo data shown</div>
    </div>
  );
};

/* ================================================================ 2. cinematic */

const INK_BG = '#1a1613';
const AMBER = '#e9ab63';

export const NinePMAd: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const starts = tn.lines.map((l) => l.start);
  const idx = sceneIdx(t, starts);
  const dark = idx < 2 || idx === 4;
  const bg = dark ? INK_BG : C.paper;
  const fg = dark ? '#f6efe6' : C.ink;
  const sub = dark ? '#c2ae98' : C.muted;

  return (
    <div style={{ position: 'absolute', inset: 0, background: bg, fontFamily: FONT, color: fg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: dark ? 'radial-gradient(900px 700px at 50% 35%, #2b221b 0%, #1a1613 70%)' : 'radial-gradient(1000px 700px at 70% 40%, #f7ece4 0%, rgba(251,250,248,0) 65%)' }} />

      {idx < 2 && (
        <>
          <div style={{ position: 'absolute', left: portrait ? 70 : 120, top: portrait ? 160 : 120, fontSize: portrait ? 100 : 150, fontWeight: 650, letterSpacing: '-0.06em', color: AMBER, ...rise(t, starts[0]) }}>9:00</div>
          <div style={{ position: 'absolute', left: portrait ? 70 : 120, top: portrait ? 300 : 290, fontSize: portrait ? 24 : 30, color: sub, letterSpacing: '0.08em', ...rise(t, starts[0] + 0.4) }}>STILL QUOTING A JOB</div>
          {/* desk */}
          <div style={{ position: 'absolute', left: '50%', top: portrait ? 700 : 560, transform: 'translate(-50%, -50%)' }}>
            <div style={{
              width: portrait ? 780 : 640, height: portrait ? 500 : 400, borderRadius: 16,
              background: '#241d17', border: '1px solid #4a3a2d', padding: 18,
              boxShadow: `0 0 120px rgba(233,171,99,${0.16 + 0.05 * Math.sin(t * 2)})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ width: '78%', height: '72%', borderRadius: 8, background: '#0f0d0b', border: '1px solid #3a2e24', display: 'grid', placeItems: 'center', color: '#a89078', fontSize: portrait ? 22 : 18, textAlign: 'center', padding: 30 }}>
                invoice_04.pdf<br />due friday<br />still unsigned
              </div>
            </div>
            <div style={{ width: 150, height: 18, borderRadius: '0 0 12px 12px', background: '#2b221b', margin: '0 auto' }} />
          </div>
          <div style={{ position: 'absolute', left: portrait ? 400 : 1050, top: portrait ? 1150 : 780, width: portrait ? 110 : 120, height: portrait ? 110 : 120, borderRadius: '50%', background: '#2b221b', border: `3px solid ${AMBER}`, display: 'grid', placeItems: 'center', color: AMBER, fontSize: 30, ...rise(t, starts[1]) }}>☕</div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: portrait ? 240 : 120, textAlign: 'center', fontSize: portrait ? 38 : 58, fontWeight: 500, letterSpacing: '-0.035em', padding: '0 90px', ...rise(t, starts[1] + 0.4) }}>
            You didn't start your own thing to do admin.
          </div>
        </>
      )}

      {idx === 2 && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: portrait ? 40 : 30 }}>
          <div style={{ transform: `scale(${pop(t, starts[2])})` }}><Wordmark h={portrait ? 180 : 230} /></div>
          <div style={{ fontSize: portrait ? 46 : 64, fontWeight: 500, letterSpacing: '-0.04em', textAlign: 'center', padding: '0 100px', ...rise(t, starts[2] + 1) }}>
            where small businesses and good people find each other.
          </div>
          <div style={{ display: 'flex', gap: portrait ? 16 : 24, marginTop: portrait ? 20 : 30 }}>
            {['ada', 'kwame', 'priya', 'tom', 'noor'].map((k, i) => (
              <div key={k} style={{ ...rise(t, starts[2] + 2 + i * 0.25, 36) }}><Avatar seed={PEOPLE[k].seed} size={portrait ? 110 : 130} ring={C.paper} /></div>
            ))}
          </div>
        </div>
      )}

      {idx === 3 && (
        <div style={{ position: 'absolute', left: portrait ? 60 : 130, top: portrait ? 220 : 160, right: portrait ? 60 : 130 }}>
          <div style={{ fontSize: portrait ? 17 : 21, fontWeight: 600, color: C.clay, letterSpacing: '0.16em', textTransform: 'uppercase', ...rise(t, starts[3]) }}>a feed of actual work</div>
          <div style={{ display: 'flex', gap: 16, marginTop: 28, flexDirection: portrait ? 'column' : 'row' }}>
            {POSTS.slice(0, 3).map((p, i) => (
              <div key={p.key} style={{ flex: 1, ...rise(t, starts[3] + 0.5 + i * 0.55, 32) }}>
                <PostCard post={p} t={t} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 22, alignItems: 'center', flexWrap: 'wrap', ...rise(t, starts[3] + 2.8) }}>
            {JOBS.slice(0, 2).map((j) => <PayChip key={j.key} job={j} size={16} />)}
            <span style={{ color: C.muted, fontSize: portrait ? 18 : 22 }}>one honest line instead of a job title</span>
          </div>
        </div>
      )}

      {idx === 4 && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34 }}>
          <div style={{
            width: portrait ? 620 : 520, height: portrait ? 380 : 320, borderRadius: 16,
            background: '#100e0c', border: '1px solid #3a2e24',
            transform: `scaleY(${1 - fade(t, starts[4] + 0.2)})`, opacity: 0.9,
          }} />
          <div style={{ position: 'absolute', transform: `scale(${pop(t, starts[4] + 1.1)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
            <UMark s={portrait ? 130 : 110} />
            <Wordmark h={portrait ? 170 : 170} white />
            <div style={{ fontSize: portrait ? 38 : 46, fontWeight: 500, letterSpacing: '-0.035em', color: '#f6efe6' }}>Close the laptop.</div>
            <div style={{ fontSize: portrait ? 22 : 26, fontWeight: 600, color: AMBER }}>upfolk.app</div>
          </div>
        </div>
      )}
      <div style={{ position: 'absolute', left: portrait ? 70 : 100, bottom: 36, fontSize: 11, color: sub, background: 'rgba(20,19,16,0.08)', borderRadius: 999, padding: '5px 11px' }}>Demo data shown</div>
    </div>
  );
};

/* ================================================================ 3. kinetic type */

const CHIPS = ['Ask', 'Offer', 'Hiring', 'Launch', 'Win'];

export const SmallListAd: React.FC<{ t: number; portrait: boolean }> = ({ t, portrait }) => {
  const starts = ts.lines.map((l) => l.start);
  const idx = sceneIdx(t, starts);
  const ls = starts[idx];
  const role = portrait ? 44 : 64;
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, color: C.ink, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(900px 700px at 30% 40%, #f7ece4 0%, rgba(251,250,248,0) 65%)' }} />

      {idx === 0 && (
        <div style={{ position: 'absolute', left: portrait ? 60 : 130, top: portrait ? 380 : 220, right: portrait ? 60 : 130 }}>
          <div style={{ fontSize: portrait ? 250 : 340, fontWeight: 700, lineHeight: 0.9, letterSpacing: '-0.08em', color: '#b5b2ab', ...rise(t, ls, 50) }}>5,000</div>
          <div style={{ fontSize: portrait ? 44 : 66, fontWeight: 550, color: C.muted, marginTop: 12 }}>connections</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginTop: portrait ? 80 : 90 }}>
            <div style={{ fontSize: portrait ? 110 : 150, fontWeight: 700, color: C.clay, letterSpacing: '-0.07em', ...rise(t, ls + 1.6, 40) }}>0</div>
            <div style={{ fontSize: portrait ? 30 : 44, fontWeight: 600, ...rise(t, ls + 1.6) }}>people you'd actually call</div>
          </div>
        </div>
      )}

      {idx === 1 && (
        <div style={{ position: 'absolute', left: portrait ? 60 : 130, top: portrait ? 330 : 190, right: portrait ? 60 : 130 }}>
          <div style={{ fontSize: portrait ? 250 : 360, fontWeight: 700, lineHeight: 0.9, letterSpacing: '-0.08em', color: C.clay, ...rise(t, ls, 60) }}>40</div>
          <div style={{ fontSize: portrait ? 46 : 70, fontWeight: 550, marginTop: 10 }}>people who do things.</div>
          <div style={{ fontSize: portrait ? 26 : 34, color: C.muted, marginTop: 16 }}>and all of them have your number.</div>
          <div style={{ display: 'flex', gap: portrait ? 8 : 14, marginTop: portrait ? 60 : 70 }}>
            {['ada', 'kwame', 'priya', 'tom', 'noor', 'ellis'].map((k, i) => (
              <div key={k} style={{ ...rise(t, ls + 1.2 + i * 0.14, 30) }}><Avatar seed={PEOPLE[k].seed} size={portrait ? 120 : 160} ring={C.paper} /></div>
            ))}
          </div>
        </div>
      )}

      {idx === 2 && (
        <div style={{ position: 'absolute', inset: 0, padding: portrait ? '250px 70px' : '200px 130px' }}>
          <div style={{ fontSize: portrait ? 90 : 130, fontWeight: 650, letterSpacing: '-0.06em', lineHeight: 1, ...rise(t, ls, 40) }}>the small list.</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: portrait ? 20 : 28, marginTop: portrait ? 70 : 80 }}>
            {['Founders', 'Freelancers', 'Job seekers', 'Small businesses'].map((w, i) => (
              <div key={w} style={{
                fontSize: role, fontWeight: 600, letterSpacing: '-0.035em',
                borderTop: `3px solid ${i % 2 ? C.clay : C.ink}`, paddingTop: 16,
                ...rise(t, ls + 0.9 + i * 0.4, 30),
              }}>{w}</div>
            ))}
          </div>
          <div style={{ fontSize: portrait ? 24 : 30, color: C.muted, marginTop: portrait ? 60 : 70, ...rise(t, ls + 3) }}>
            real names. real work. pay on the job.
          </div>
        </div>
      )}

      {idx === 3 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: portrait ? 520 : 320, padding: portrait ? '0 60px' : '0 130px' }}>
          <div style={{ display: 'flex', gap: portrait ? 12 : 20, flexWrap: 'wrap', justifyContent: 'center' }}>
            {CHIPS.map((chip, i) => {
              const p = pop(t, ls + i * 0.62, 0.4);
              const tint = TINTS[chip] ?? TINTS.Update;
              return (
                <div key={chip} style={{
                  background: tint.bg, color: tint.fg, borderRadius: 20,
                  padding: portrait ? '18px 30px' : '24px 40px',
                  fontSize: portrait ? 52 : 86, fontWeight: 650, letterSpacing: '-0.045em',
                  transform: `scale(${p}) rotate(${(i % 2 ? 1 : -1) * (1 - p) * 8}deg)`,
                }}>{chip}</div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', fontSize: portrait ? 34 : 52, fontWeight: 600, marginTop: portrait ? 80 : 90, ...rise(t, ls + 3.2) }}>
            that's it. no thought leadership.
          </div>
        </div>
      )}

      {idx === 4 && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: portrait ? 36 : 28 }}>
          <div style={{ transform: `scale(${pop(t, ls)})` }}><Wordmark h={portrait ? 200 : 230} /></div>
          <div style={{ fontSize: portrait ? 52 : 70, fontWeight: 600, letterSpacing: '-0.045em', textAlign: 'center', ...rise(t, ls + 0.8) }}>
            Good people find each other.
          </div>
          <div style={{ fontSize: portrait ? 26 : 32, fontWeight: 600, color: C.clay, ...rise(t, ls + 2) }}>upfolk.app</div>
        </div>
      )}
      <div style={{ position: 'absolute', left: portrait ? 70 : 100, bottom: 36, fontSize: 11, color: C.muted, background: 'rgba(20,19,16,0.05)', borderRadius: 999, padding: '5px 11px' }}>Demo data shown</div>
    </div>
  );
};
