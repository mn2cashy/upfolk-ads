import React from 'react';
import { interpolate, staticFile } from 'remotion';
import { C, FONT, SCRIPT, shortMoney, money } from './theme';
import { Avatar, AppBar, Heart, PayChip, PostCard, Screen, Tag, Wordmark, clamp, ease, usePop } from './ui';
import { PEOPLE, POSTS, JOBS, PROFILE_LINE, IMPORT_LINE } from './data';

/* ------------------------------------------------------------------ icons */

const I = ({ d, s = 16, sw = 1.8, fill = 'none', style }: { d: string; s?: number; sw?: number; fill?: string; style?: React.CSSProperties }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d={d} />
  </svg>
);

const Lock = ({ s = 15, color = C.clay }: { s?: number; color?: string }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round">
    <rect x="5" y="10.5" width="14" height="9.5" rx="2.4" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </svg>
);

const Check = ({ s = 14, color = '#fff' }: { s?: number; color?: string }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 12.5 9.5 17.5 19.5 7" />
  </svg>
);

const caret = (on: boolean) => (
  <span style={{ display: 'inline-block', width: 2, height: 18, background: C.clay, marginLeft: 1, opacity: on ? 1 : 0, verticalAlign: 'text-bottom' }} />
);

const typed = (s: string, t: number, from: number, dur: number) =>
  s.slice(0, Math.round(s.length * ease(t, from, dur)));

/* ------------------------------------------------------- 1. the old place */

export const OldNetwork: React.FC<{ t: number }> = ({ t }) => {
  const drift = interpolate(t, [0, 7.3], [0, -26], clamp);
  const card = (delay: number) => ({
    opacity: ease(t, delay, 0.5),
    transform: `translateY(${(1 - ease(t, delay, 0.5)) * 14}px)`,
  });
  return (
    <Screen bg={C.gBg} style={{ fontFamily: FONT, color: C.gInk }}>
      {/* top bar */}
      <div style={{ height: 54, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', background: C.gSoft, borderBottom: `1px solid ${C.gLine}` }}>
        <div style={{ width: 22, height: 22, borderRadius: 4, background: C.gInk, color: C.gSoft, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 800 }}>N</div>
        <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em' }}>Network</span>
        <div style={{ display: 'flex', gap: 16, fontSize: 12.5, color: C.gMuted, marginLeft: 6 }}>
          <span>Home</span><span>My network</span><span>Jobs</span><span>Messaging</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 150, height: 26, borderRadius: 4, border: `1px solid ${C.gLine}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 8px', color: C.gMuted, fontSize: 11.5 }}>Search</div>
          <div style={{ border: `1px solid ${C.gInk}`, borderRadius: 4, padding: '4px 10px', fontSize: 11.5, fontWeight: 600 }}>Premium</div>
          <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#cfcfca', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700, color: '#5a5a56' }}>MB</div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 24, top: 72, width: 590, transform: `translateY(${drift}px)` }}>
        {/* post 1 */}
        <div style={{ ...card(0.15), background: '#fff', border: `1px solid ${C.gLine}`, borderRadius: 6, padding: 16 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#c9c9c4', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700, color: '#4c4c48' }}>MB</div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 650 }}>Marcus Bell</div>
              <div style={{ fontSize: 11.5, color: C.gMuted }}>VP of Synergy at Northgate Group · 2h</div>
            </div>
            <div style={{ marginLeft: 'auto', color: C.gMuted, fontSize: 16 }}>···</div>
          </div>
          <div style={{ fontSize: 13.5, lineHeight: 1.5, marginTop: 10, color: '#3f3f3b' }}>
            Thrilled to share that I've been promoted to Senior Vice President of Synergy. Grateful for the mentors who believed in me. Blessed.
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${C.gLine}`, fontSize: 11.5, color: C.gMuted }}>
            <span>1,204 reactions</span><span>87 comments</span><span style={{ marginLeft: 'auto' }}>Repost</span>
          </div>
        </div>

        {/* post 2 */}
        <div style={{ ...card(0.5), background: '#fff', border: `1px solid ${C.gLine}`, borderRadius: 6, padding: 16, marginTop: 12 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#c9c9c4', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700, color: '#4c4c48' }}>DS</div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 650 }}>Dana Shaw</div>
              <div style={{ fontSize: 11.5, color: C.gMuted }}>Leadership coach · Helping leaders lead · 4h</div>
            </div>
          </div>
          <div style={{ fontSize: 13.5, lineHeight: 1.5, marginTop: 10, color: '#3f3f3b' }}>
            5 lessons I learned from failing upward. Number 3 will surprise you. Agree?
          </div>
        </div>

        {/* recruiter note */}
        <div style={{ ...card(0.95), background: '#fff', border: `1px solid ${C.gLine}`, borderRadius: 6, padding: 14, marginTop: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ width: 34, height: 34, borderRadius: 6, background: '#dededa', display: 'grid', placeItems: 'center', fontSize: 10.5, fontWeight: 700, color: '#55554f' }}>RS</div>
          <div style={{ fontSize: 12.5, color: '#3f3f3b', lineHeight: 1.45 }}>
            <b>Recruiter message:</b> Operations Lead, London. Salary: competitive. 214 applicants.
          </div>
        </div>
      </div>

      {/* right rail */}
      <div style={{ position: 'absolute', right: 24, top: 72, width: 288 }}>
        <div style={{ ...card(1.2), background: '#fff', border: `1px solid ${C.gLine}`, borderRadius: 6, padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Who viewed your profile</div>
          <div style={{ fontSize: 34, fontWeight: 700, marginTop: 6, letterSpacing: '-0.03em' }}>143</div>
          <div style={{ fontSize: 11.5, color: C.gMuted }}>in the last 90 days</div>
          <div style={{ marginTop: 12, borderTop: `1px solid ${C.gLine}`, paddingTop: 12, fontSize: 11.5, color: C.gMuted }}>
            Upgrade to Premium Business to see everyone.
          </div>
        </div>
        <div style={{ ...card(1.5), background: '#fff', border: `1px solid ${C.gLine}`, borderRadius: 6, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>Suggested for you</div>
          {['Northgate Group', 'Synergy Partners', 'Corporate Talent Ltd'].map((n) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0' }}>
              <div style={{ width: 30, height: 30, borderRadius: 4, background: '#dededa' }} />
              <div style={{ fontSize: 12, color: '#3f3f3b' }}>{n}</div>
              <div style={{ marginLeft: 'auto', fontSize: 11, color: C.gMuted }}>Follow</div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
};

/* ------------------------------------------------------------- 2. sign up */

const GRID = ['ada', 'kwame', 'priya', 'tom', 'sofia', 'noor', 'jules', 'ellis'];

export const SignUp: React.FC<{ t: number }> = ({ t }) => {
  const aOut = interpolate(t, [1.65, 1.95], [1, 0], clamp);
  const bIn = ease(t, 1.7, 0.4);
  const bOut = interpolate(t, [4.3, 4.6], [1, 0], clamp);
  const cIn = ease(t, 4.4, 0.5);

  const email = typed('ada@northlight.studio', t, 0.35, 0.95);
  const code = '481529';
  const selected = t > 4.85;
  const line = typed(PROFILE_LINE, t, 5.35, 1.15);
  const done = t > 6.95;

  return (
    <Screen bg={C.soft}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(900px 500px at 50% 0%, #fff 0%, ${C.soft} 60%)` }} />

      {/* A: email */}
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: aOut, transform: `translateY(${(1 - aOut) * -18}px)` }}>
        <div style={{ width: 470, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 22, padding: '34px 38px 32px', boxShadow: '0 24px 60px rgba(20,19,16,0.08)' }}>
          <Wordmark h={30} />
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.035em', marginTop: 26 }}>Welcome in.</div>
          <div style={{ fontSize: 14, color: C.muted, marginTop: 8, lineHeight: 1.5 }}>Sign in with your email. There's no password to remember.</div>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 24 }}>Email</div>
          <div style={{ height: 52, border: `1.5px solid ${C.ink}`, borderRadius: 12, marginTop: 7, display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 16, fontWeight: 500 }}>
            {email}{caret(t < 1.35)}
          </div>
          <div style={{ height: 52, borderRadius: 12, background: C.clay, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 15, fontWeight: 600, marginTop: 14 }}>
            Continue with email
          </div>
          <div style={{ fontSize: 11.5, color: C.muted, marginTop: 14, textAlign: 'center' }}>A six-digit code arrives in a few seconds.</div>
        </div>
      </div>

      {/* B: code */}
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: bIn * bOut, transform: `translateY(${(1 - bIn) * 22}px)` }}>
        <div style={{ width: 470, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 22, padding: '34px 38px 32px', boxShadow: '0 24px 60px rgba(20,19,16,0.08)' }}>
          <Wordmark h={30} />
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.035em', marginTop: 26 }}>Check your inbox.</div>
          <div style={{ fontSize: 14, color: C.muted, marginTop: 8, lineHeight: 1.5 }}>We sent a six-digit code to <b style={{ color: C.ink }}>ada@northlight.studio</b>.</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 26 }}>
            {code.split('').map((d, i) => {
              const on = t > 2.15 + i * 0.14;
              return (
                <div key={i} style={{
                  width: 54, height: 62, borderRadius: 12, display: 'grid', placeItems: 'center',
                  fontSize: 26, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
                  border: `1.5px solid ${on ? C.ink : C.line}`, background: on ? '#fff' : C.soft,
                  color: on ? C.ink : 'transparent', transform: `scale(${on ? 1 : 0.94})`,
                }}>{d}</div>
              );
            })}
          </div>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 16 }}>It works for 15 minutes.</div>
          <div style={{ height: 1, background: C.line, margin: '20px 0 14px' }} />
          <div style={{ fontSize: 12.5, color: C.muted }}>Wrong address? <span style={{ color: C.clay, fontWeight: 600 }}>Use a different email</span></div>
        </div>
      </div>

      {/* C: character + profile */}
      <div style={{ position: 'absolute', inset: 0, padding: '30px 40px', opacity: cIn, transform: `translateY(${(1 - cIn) * 26}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Wordmark h={22} />
          <div style={{ marginLeft: 'auto', fontSize: 12, color: C.muted }}>Step 2 of 2</div>
        </div>

        <div style={{ display: 'flex', gap: 34, marginTop: 22 }}>
          <div style={{ width: 400 }}>
            <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.03em' }}>Pick your character.</div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>It's you, but warmer. You can change it later.</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 20 }}>
              {GRID.map((k, i) => {
                const isSel = k === 'ada';
                const on = isSel && selected;
                return (
                  <div key={k} style={{
                    borderRadius: 18, padding: 4,
                    background: on ? C.paper : 'transparent',
                    boxShadow: on ? `0 0 0 2.5px ${C.clay}` : `0 0 0 1px ${C.line}`,
                    transform: `scale(${on ? 1.04 : 1})`,
                    opacity: ease(t, 4.5 + i * 0.05, 0.4),
                  }}>
                    <Avatar seed={PEOPLE[k].seed} size={78} />
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 16 }}>Eight to start with. More arriving soon.</div>
          </div>

          <div style={{ flex: 1, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 22, padding: 24, boxShadow: '0 20px 50px rgba(20,19,16,0.07)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Avatar seed={PEOPLE.ada.seed} size={78} ring={C.clay} />
              <div>
                <div style={{ fontSize: 22, fontWeight: 650, letterSpacing: '-0.025em' }}>Ada Mensah</div>
                <div style={{ marginTop: 5 }}><Tag type="Founder" small /></div>
              </div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 22 }}>One line about you</div>
            <div style={{ minHeight: 62, border: `1px solid ${C.line}`, background: C.soft, borderRadius: 12, padding: '10px 12px', fontSize: 14, lineHeight: 1.45, marginTop: 7 }}>
              {line}{caret(t > 5.2 && t < 6.7)}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14, fontSize: 11.5, color: C.muted }}>
              <span style={{ border: `1px solid ${C.line}`, borderRadius: 999, padding: '4px 10px' }}>Bristol, UK</span>
              <span style={{ border: `1px solid ${C.line}`, borderRadius: 999, padding: '4px 10px' }}>Open to work</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 20 }}>
              <div style={{
                width: 34, height: 34, borderRadius: '50%', background: done ? C.clay : C.soft,
                display: 'grid', placeItems: 'center', transform: `scale(${done ? 1 : 0.7})`,
              }}>
                <Check s={15} color={done ? '#fff' : C.muted} />
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: done ? C.ink : C.muted }}>
                {done ? "You're in." : 'Finish your profile'}
              </div>
              {done && (
                <div style={{ marginLeft: 'auto', fontSize: 11.5, color: C.clay, fontWeight: 600, background: C.clayTint, borderRadius: 999, padding: '5px 10px', opacity: ease(t, 8.3, 0.4) }}>
                  That's the whole sign-up
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Screen>
  );
};

/* ----------------------------------------------------------------- 3. jobs */

export const JobsScreen: React.FC<{ t: number }> = ({ t }) => {
  const detail = usePop(t, 2.55, { damping: 18, stiffness: 120, mass: 0.9 });
  const showDetail = t > 2.5;
  const rule = ease(t, 4.5, 0.5);
  const strike = ease(t, 6.35, 0.35);
  const job = JOBS[0];
  const barFrom = ease(t, 3.2, 0.9);
  const barTo = ease(t, 3.75, 0.9);
  return (
    <Screen>
      <AppBar active="Jobs" />
      <div style={{ padding: '22px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em' }}>Jobs</div>
          <div style={{ fontSize: 13, color: C.muted }}>Every role shows a range. No exceptions.</div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 7, fontSize: 11.5 }}>
            {['All', 'Full-time', 'Contract', 'Remote'].map((f, i) => (
              <span key={f} style={{
                padding: '5px 11px', borderRadius: 999,
                background: i === 0 ? C.ink : 'transparent', color: i === 0 ? C.paper : C.muted,
                border: `1px solid ${i === 0 ? C.ink : C.line}`,
              }}>{f}</span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {JOBS.map((j, i) => {
            const p = PEOPLE[j.who];
            return (
              <div key={j.key} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '13px 16px',
                background: C.paper, border: `1px solid ${i === 0 && showDetail ? C.clay : C.line}`, borderRadius: 14,
                opacity: ease(t, 0.1 + i * 0.09, 0.4),
                transform: `translateY(${(1 - ease(t, 0.1 + i * 0.09, 0.4)) * 12}px)`,
              }}>
                <Avatar seed={p.seed} size={42} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.015em' }}>{j.role}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{j.company} · {j.place} · {j.type}</div>
                </div>
                <div style={{ marginLeft: 'auto' }}><PayChip job={j} size={13} /></div>
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 11.5, color: C.muted, marginTop: 14 }}>38 roles this week · 21 small businesses hiring</div>
      </div>

      {/* detail sheet */}
      {showDetail && (
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, height: 430,
          background: C.paper, borderTop: `1px solid ${C.line}`, borderTopLeftRadius: 26, borderTopRightRadius: 26,
          boxShadow: '0 -24px 60px rgba(20,19,16,0.13)',
          transform: `translateY(${(1 - detail) * 440}px)`,
          padding: '22px 30px',
        }}>
          <div style={{ width: 44, height: 4, borderRadius: 4, background: C.line, margin: '0 auto 18px' }} />
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar seed={PEOPLE.ada.seed} size={44} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Northlight Studio</div>
                  <div style={{ fontSize: 12, color: C.muted }}>Bristol · Full-time · On site four days</div>
                </div>
              </div>
              <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.035em', marginTop: 16 }}>Studio Manager</div>
              <div style={{ fontSize: 13.5, color: C.muted, marginTop: 8, lineHeight: 1.5, maxWidth: 430 }}>
                Run the workshop floor, keep the build schedule honest, and look after two apprentices. You'll know the difference between a good joint and a rushed one.
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14, fontSize: 11.5, color: C.muted }}>
                {['Full-time', 'Bristol', '£38k–£52k'].map((x) => (
                  <span key={x} style={{ border: `1px solid ${C.line}`, borderRadius: 999, padding: '4px 10px' }}>{x}</span>
                ))}
              </div>
            </div>

            <div style={{ width: 390 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>The pay</div>
              <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.04em', marginTop: 4 }}>
                {money(job.min)} <span style={{ color: C.muted, fontWeight: 400 }}>–</span> {money(job.max)}
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>a year, before tax</div>

              <div style={{ position: 'relative', height: 54, marginTop: 16 }}>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 20, height: 8, borderRadius: 8, background: C.soft }} />
                <div style={{ position: 'absolute', left: 0, top: 20, height: 8, borderRadius: 8, background: C.clay, width: `${(barTo * (job.max - job.min) / 60000 + 0.18) * 100}%`, opacity: barFrom }} />
                <div style={{ position: 'absolute', left: `${barTo * 74}%`, top: 12, width: 24, height: 24, borderRadius: '50%', background: C.paper, border: `3px solid ${C.clay}`, opacity: barFrom, transform: 'translateX(-50%)' }} />
                <div style={{ position: 'absolute', left: 0, top: 34, fontSize: 11.5, color: C.muted }}>{shortMoney(job.min)}</div>
                <div style={{ position: 'absolute', right: 0, top: 34, fontSize: 11.5, color: C.muted }}>{shortMoney(job.max)}</div>
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: 9, marginTop: 12,
                background: C.clayTint, borderRadius: 10, padding: '9px 12px',
                opacity: rule, transform: `translateY(${(1 - rule) * 8}px)`,
              }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: C.clay, display: 'grid', placeItems: 'center' }}><Check s={10} /></div>
                <div style={{ fontSize: 12, color: C.clay, fontWeight: 550 }}>Range rule: the top is at most 3× the bottom.</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, height: 30 }}>
                <span style={{
                  fontSize: 12.5, color: C.gMuted, border: `1px solid ${C.gLine}`, background: C.gSoft,
                  borderRadius: 8, padding: '4px 9px', position: 'relative',
                }}>
                  Salary: competitive
                  <span style={{ position: 'absolute', left: 6, right: 6, top: '50%', height: 2, background: C.clay, transform: `scaleX(${strike})`, transformOrigin: 'left' }} />
                </span>
                <span style={{ color: C.muted, fontSize: 12, opacity: strike }}>→</span>
                <span style={{ fontSize: 12.5, color: C.clay, fontWeight: 600, background: C.clayTint, borderRadius: 8, padding: '4px 9px', opacity: strike }}>£38k–£52k, on the card</span>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                <div style={{ flex: 1, height: 46, borderRadius: 12, background: C.ink, color: C.paper, display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 600 }}>Apply with your profile</div>
                <div style={{ width: 46, height: 46, borderRadius: 12, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center' }}>
                  <I d="M12 4.5v11M7.5 11 12 15.5 16.5 11M5 19.5h14" s={17} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Screen>
  );
};

/* ----------------------------------------------------------------- 4. feed */

const FEED_CUES = [2.74, 3.68, 5.02, 6.1, 7.26];

export const FeedScreen: React.FC<{ t: number }> = ({ t }) => {
  const activeIdx = FEED_CUES.reduce((acc, c, i) => (t >= c ? i : acc), -1);
  const target = activeIdx < 0 ? 0 : Math.min(activeIdx, 2) * 168;
  const scroll = usePop(t, activeIdx < 0 ? 0 : FEED_CUES[Math.max(0, activeIdx)], { damping: 20, stiffness: 110, mass: 0.8 }) * target;
  const thought = t > 8.9;
  const thoughtOut = ease(t, 9.7, 0.5);
  return (
    <Screen bg={C.soft}>
      <AppBar active="Feed" />
      <div style={{ display: 'flex', gap: 20, padding: '18px 24px' }}>
        <div style={{ width: 596, position: 'relative', height: 570, overflow: 'hidden' }}>
          {thought && (
            <div style={{
              background: '#fff', border: `1px solid ${C.gLine}`, borderRadius: 14, padding: 14, marginBottom: 10,
              transform: `translateY(${-thoughtOut * 120}px)`, opacity: 1 - thoughtOut,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#d8d8d3' }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.gInk }}>Dana Shaw</div>
                  <div style={{ fontSize: 11, color: C.gMuted }}>Leadership coach · thought leader</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 10.5, color: C.gMuted }}>Promoted</div>
              </div>
              <div style={{ fontSize: 13, color: C.gInk, marginTop: 8, position: 'relative', display: 'inline-block' }}>
                Thought leadership: 5 lessons I learned from failing upward.
                <span style={{ position: 'absolute', left: 0, right: 0, top: '55%', height: 2, background: C.clay, transform: `scaleX(${ease(t, 9.2, 0.4)})`, transformOrigin: 'left' }} />
              </div>
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, transform: `translateY(${-scroll}px)` }}>
            {POSTS.map((p, i) => (
              <PostCard key={p.key} post={p} t={t} active={i === activeIdx ? 1 : 0} likes={i === activeIdx ? 1 : 0} />
            ))}
          </div>
        </div>

        <div style={{ width: 290 }}>
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 16, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 650 }}>People to know</div>
            {['kwame', 'noor', 'ellis'].map((k) => {
              const p = PEOPLE[k];
              return (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 11 }}>
                  <Avatar seed={p.seed} size={32} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: 10.5, color: C.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: 170 }}>{p.line}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 16, padding: 16, marginTop: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 650 }}>Jobs for you</div>
            {JOBS.slice(0, 2).map((j) => (
              <div key={j.key} style={{ marginTop: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{j.role}</div>
                <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>{j.company} · {j.place}</div>
                <div style={{ marginTop: 5 }}><PayChip job={j} size={11} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Screen>
  );
};

/* --------------------------------------------------------------- 5. import */

export const ImportScreen: React.FC<{ t: number }> = ({ t }) => {
  const drop = usePop(t, 1.55, { damping: 14, stiffness: 160, mass: 0.6 });
  const prog = ease(t, 2.3, 1.05);
  const drafted = ease(t, 4.5, 0.6);
  const counted = ease(t, 6.9, 0.6);
  const stay = usePop(t, 8.1, { damping: 13, stiffness: 170, mass: 0.6 });
  const rows = [
    ['Experience', 'Northlight Studio — Founder', '2021 – now'],
    ['Skills', 'Furniture, joinery, small-team ops', ''],
    ['Location', 'Bristol, UK', ''],
  ];
  return (
    <Screen bg={C.soft}>
      <AppBar active="People" />
      <div style={{ padding: '18px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <div style={{ fontSize: 25, fontWeight: 600, letterSpacing: '-0.03em' }}>Bring your profile over</div>
          <div style={{ fontSize: 12.5, color: C.muted }}>One file. Read here, in this tab.</div>
        </div>

        <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
          {/* dropzone */}
          <div style={{ width: 420, height: 392, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 18, padding: 16, position: 'relative' }}>
            <div style={{
              height: 168, border: `1.5px dashed ${t > 1.4 ? C.clay : C.line}`, borderRadius: 14,
              background: t > 1.4 ? C.clayTint : C.soft, display: 'grid', placeItems: 'center', textAlign: 'center',
            }}>
              <div>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: C.paper, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center', margin: '0 auto' }}>
                  <I d="M12 15.5V5.5m0 0L8 9.5m4-4 4 4M4.5 15v3.5h15V15" s={20} sw={1.7} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 10 }}>Drop your LinkedIn export here</div>
                <div style={{ fontSize: 11.5, color: C.muted, marginTop: 4 }}>or choose a file · .zip</div>
              </div>
            </div>

            {t > 1.5 && (
              <div style={{
                marginTop: 12, border: `1px solid ${C.line}`, borderRadius: 12, padding: '10px 12px',
                display: 'flex', alignItems: 'center', gap: 10, background: C.paper,
                transform: `translateY(${(1 - drop) * -14}px)`, opacity: drop,
              }}>
                <div style={{ width: 30, height: 34, borderRadius: 5, background: C.soft, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center', fontSize: 8.5, fontWeight: 700, color: C.muted }}>ZIP</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>linkedin-export.zip</div>
                  <div style={{ height: 4, borderRadius: 4, background: C.soft, marginTop: 6, overflow: 'hidden' }}>
                    <div style={{ height: 4, background: C.clay, width: `${prog * 100}%` }} />
                  </div>
                </div>
                <div style={{ fontSize: 10.5, color: C.muted, fontVariantNumeric: 'tabular-nums' }}>{Math.round(prog * 100)}%</div>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, opacity: ease(t, 3.4, 0.5) }}>
              <Lock />
              <div style={{ fontSize: 12, color: C.ink, fontWeight: 550 }}>Read in your browser. Never uploaded.</div>
            </div>
            <div style={{ fontSize: 11.5, color: C.muted, marginTop: 6, lineHeight: 1.45, opacity: ease(t, 3.7, 0.5) }}>
              The zip is opened on this device. Only the profile fields you confirm are saved.
            </div>
          </div>

          {/* drafted profile */}
          <div style={{ width: 468, height: 392, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 18, padding: 18, opacity: 0.25 + drafted * 0.75 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar seed={PEOPLE.ada.seed} size={56} ring={drafted > 0.8 ? C.clay : undefined} />
              <div>
                <div style={{ fontSize: 19, fontWeight: 650, letterSpacing: '-0.02em' }}>Ada Mensah</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Founder at Northlight Studio</div>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: 10.5, color: C.clay, background: C.clayTint, borderRadius: 999, padding: '4px 9px', fontWeight: 600, opacity: drafted }}>Drafted</div>
            </div>

            <div style={{ marginTop: 16 }}>
              {rows.map(([k, v, d], i) => {
                const on = ease(t, 5.0 + i * 0.35, 0.4);
                return (
                  <div key={k} style={{ borderTop: `1px solid ${C.line}`, padding: '9px 0', display: 'flex', alignItems: 'center', gap: 10, opacity: 0.35 + on * 0.65 }}>
                    <div style={{ width: 90, fontSize: 10.5, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{k}</div>
                    <div style={{ fontSize: 12.5 }}>{v}</div>
                    {d && <div style={{ marginLeft: 'auto', fontSize: 11, color: C.muted }}>{d}</div>}
                    <div style={{ marginLeft: d ? 8 : 'auto', width: 16, height: 16, borderRadius: '50%', background: on > 0.7 ? C.clay : C.soft, display: 'grid', placeItems: 'center' }}>
                      <Check s={9} color={on > 0.7 ? '#fff' : 'transparent'} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
              {['Furniture', 'Joinery', 'Hiring', 'Bristol'].map((s) => (
                <span key={s} style={{ fontSize: 10.5, color: C.muted, border: `1px solid ${C.line}`, borderRadius: 999, padding: '3px 9px' }}>{s}</span>
              ))}
            </div>

            <div style={{ marginTop: 16, background: C.soft, borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, opacity: counted }}>
              <div style={{ fontSize: 22, fontWeight: 650, letterSpacing: '-0.03em' }}>184</div>
              <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.35 }}>connections counted,<br />not copied.</div>
              <div style={{ marginLeft: 'auto', fontSize: 10.5, color: C.clay, fontWeight: 600, background: C.clayTint, padding: '4px 9px', borderRadius: 999 }}>They stay yours</div>
            </div>
          </div>
        </div>

        <div style={{ position: 'absolute', left: 26, right: 26, bottom: 18, height: 48, display: 'flex', alignItems: 'center', gap: 12, opacity: stay }}>
          <div style={{ width: 26, height: 26, borderRadius: '50%', background: C.clay, display: 'grid', placeItems: 'center' }}><Check s={12} /></div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{IMPORT_LINE}</div>
          <div style={{ marginLeft: 'auto', fontSize: 11.5, color: C.muted }}>Your export is deleted when you close the tab.</div>
        </div>
      </div>
    </Screen>
  );
};
