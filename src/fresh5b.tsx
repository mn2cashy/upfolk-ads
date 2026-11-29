import React from 'react';
import { C, FONT } from './theme';
import { ease, Reveal, Wordmark, UMark, Tag, PayChip, PostCard, DemoTag, AppBar, Screen, Avatar } from './ui';
import { PEOPLE, POSTS, JOBS, IMPORT_LINE, PROFILE_LINE } from './data';

type Props = { t: number; portrait: boolean; L: (k: string) => number; dur: number };

/* Every icon is drawn. No emoji, no stock art, no third-party UI. */
type IcoName = 'lock' | 'file' | 'down' | 'check' | 'x' | 'eyeoff' | 'arrow' | 'up';
const Ico: React.FC<{ n: IcoName; s?: number; color?: string; sw?: number; style?: React.CSSProperties }> = ({
  n, s = 18, color = C.ink, sw = 1.8, style,
}) => {
  const shape: Record<IcoName, React.ReactNode> = {
    lock: <><rect x="4.5" y="10" width="15" height="10" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /></>,
    down: <><path d="M12 4v11" /><path d="M8 11l4 4 4-4" /><path d="M5 19h14" /></>,
    check: <path d="M5 12.5l4.5 4.5L19 7" />,
    x: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>,
    eyeoff: <>
      <path d="M3 3l18 18" />
      <path d="M10.6 6.2A9.7 9.7 0 0 1 12 6c5 0 9 3.2 9 6 0 1-.6 2.2-1.6 3.2" />
      <path d="M6.4 7.8C4.3 9.2 3 10.7 3 12c0 2.8 4 6 9 6 1.5 0 2.9-.3 4.1-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </>,
    arrow: <><path d="M4 12h15" /><path d="M14 7l5 5-5 5" /></>,
    up: <><path d="M12 20V9" /><path d="M8 13l4-4 4 4" /><path d="M5 4h14" /></>,
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round" style={style}>
      {shape[n]}
    </svg>
  );
};

/* small typed-text helper, built on the shared ease */
const Type: React.FC<{ text: string; t: number; from: number; win?: number }> = ({ text, t, from, win = 0.9 }) => (
  <>{text.slice(0, Math.round(text.length * ease(t, from, win)))}</>
);

const beatAt = (t: number, starts: number[]) => {
  let i = 0;
  for (let n = 0; n < starts.length; n++) if (t >= starts[n]) i = n;
  return i;
};

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, color: C.ink, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(1100px 780px at 66% 34%, #f7ece4 0%, rgba(251,250,248,0) 68%)' }} />
    {children}
  </div>
);

const TopProgress: React.FC<{ t: number; dur: number }> = ({ t, dur }) => (
  <div style={{
    position: 'absolute', left: 0, top: 0, height: 3, zIndex: 30,
    width: `${Math.max(0, Math.min(100, (t / Math.max(0.01, dur)) * 100))}%`, background: C.clay,
  }} />
);

const eyebrow: React.CSSProperties = {
  fontSize: 14, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.clay,
};

/* ================================================================ 3. UNDER 50 */
/* Motion: a cold grey monolith recedes, warm role cards slide in laterally,
   then a centre-out count and a stamped pay rule. */

export const Under50Scene: React.FC<Props> = ({ t, portrait, L, dur }) => {
  const rv = (k: string, offset = 0, dur = 0.6) => ease(t, L(k) + offset, dur);
  const keys = ['hook', 'who', 'matters', 'signup', 'jobs', 'feed', 'cta'];
  const idx = beatAt(t, keys.map(L));
  const p = (land: number, port: number) => (portrait ? port : land);
  const pad = p(120, 64);
  const cold = 1 - rv('hook', 1.35, 1.1);

  return (
    <Frame>
      <TopProgress t={t} dur={dur} />

      {idx === 0 && (
        <>
          {/* the giant network: our own cold grey silhouette, never a real brand */}
          <div style={{
            position: 'absolute', left: p(1150, 500), top: p(170, 790), width: p(640, 516),
            background: C.gBg, border: `1px solid ${C.gLine}`, borderRadius: 20, padding: 24,
            opacity: cold * 0.9, transform: `scale(${1 - 0.07 * rv('hook', 1.35, 1.1)})`,
            transformOrigin: 'top right',
          }}>
            <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.gMuted, fontWeight: 700, marginBottom: 16 }}>
              the giant network
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${portrait ? 9 : 13}, 8px)`, gap: 13, justifyContent: 'center' }}>
              {Array.from({ length: (portrait ? 9 : 13) * 7 }).map((_, i) => (
                <span key={i} style={{ width: 8, height: 8, borderRadius: 2, background: i % 6 === 0 ? C.gMuted : C.gLine }} />
              ))}
            </div>
            <div style={{ fontSize: 12, color: C.gMuted, marginTop: 18, textAlign: 'center' }}>a crowd, not a room</div>
          </div>

          <div style={{ position: 'absolute', left: pad, top: p(215, 225), width: p(1020, 950), zIndex: 2 }}>
            <div style={{ ...eyebrow, opacity: rv('hook', 0.1) }}>Built for the small</div>
            <div style={{ fontSize: p(70, 56), fontWeight: 500, letterSpacing: '-0.045em', color: C.muted, lineHeight: 1.08, marginTop: 22, opacity: rv('hook', 0.25) }}>
              Most networks are<br />built for giants.
            </div>
            <div style={{ fontSize: p(82, 60), fontWeight: 650, letterSpacing: '-0.055em', lineHeight: 1.05, marginTop: 26, opacity: rv('hook', 0.7) }}>
              This one is for<br /><span style={{ color: C.clay }}>teams of fewer than fifty.</span>
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: p(44, 36),
              background: C.clayTint, color: C.clay, borderRadius: 999, padding: '11px 22px',
              fontSize: p(27, 23), fontWeight: 650, opacity: rv('hook', 1.6),
            }}>
              &lt; 50 &nbsp;per team
            </div>
          </div>

          <div style={{ position: 'absolute', left: pad, top: p(800, 1000), fontSize: p(26, 22), color: C.muted, opacity: rv('hook', 2.0) }}>
            founders · freelancers · job seekers
          </div>
        </>
      )}

      {idx === 1 && (
        <div style={{ position: 'absolute', left: pad, right: pad, top: p(195, 205) }}>
          <div style={{ fontSize: p(58, 44), fontWeight: 650, letterSpacing: '-0.045em', opacity: rv('who', 0) }}>
            Founders. Freelancers.<br />People looking for a good team.
          </div>
          <div style={{ display: 'flex', flexDirection: portrait ? 'column' : 'row', gap: p(34, 20), marginTop: p(64, 46) }}>
            {(['ada', 'kwame', 'priya'] as const).map((k, i) => (
              <Reveal key={k} t={t} from={L('who') + 0.34 + i * 0.34} y={portrait ? 34 : 66}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 18, boxSizing: 'border-box',
                  width: portrait ? '100%' : 440, background: C.paper, border: `1px solid ${C.line}`,
                  borderRadius: 20, padding: p(20, 16), boxShadow: '0 8px 26px rgba(20,19,16,0.05)',
                }}>
                  <Avatar seed={PEOPLE[k].seed} size={p(112, 90)} ring={C.paper} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: p(36, 29), fontWeight: 650, letterSpacing: '-0.03em' }}>{PEOPLE[k].name}</div>
                    <div style={{ fontSize: p(20, 17), color: C.clay, fontWeight: 600, marginTop: 4 }}>{PEOPLE[k].role}</div>
                    <div style={{ fontSize: p(15, 14), color: C.muted, marginTop: 6 }}>{PEOPLE[k].line}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ fontSize: p(30, 25), color: C.muted, marginTop: p(48, 34), opacity: rv('who', 2.0) }}>
            That&apos;s the whole member list.
          </div>
          <DemoTag style={{ marginTop: 16, opacity: rv('who', 2.2) }} />
        </div>
      )}

      {idx === 2 && (
        <>
          <div style={{
            position: 'absolute', left: pad, top: p(235, 235), fontSize: p(250, 168), fontWeight: 700,
            color: C.clay, letterSpacing: '-0.09em', lineHeight: 0.9, opacity: rv('matters', 0),
          }}>
            &lt;50
          </div>
          <div style={{ position: 'absolute', left: p(645, pad), top: p(310, 460), right: pad }}>
            <div style={{ fontSize: p(54, 41), fontWeight: 650, letterSpacing: '-0.045em', opacity: rv('matters', 0.4) }}>
              Small enough that a good<br />introduction still matters.
            </div>
            <div style={{ fontSize: p(32, 26), color: C.muted, marginTop: 16, opacity: rv('matters', 0.9) }}>
              Big enough to find the right person.
            </div>
            <div style={{ display: 'flex', gap: p(15, 9), marginTop: p(58, 46) }}>
              {(['ada', 'tom', 'noor', 'kwame', 'priya', 'sofia'] as const).map((k, i) => (
                <Reveal key={k} t={t} from={L('matters') + 1.0 + i * 0.15} y={30}>
                  <Avatar seed={PEOPLE[k].seed} size={p(112, 82)} ring={C.paper} />
                </Reveal>
              ))}
            </div>
            <div style={{ fontSize: p(24, 21), color: C.muted, marginTop: 24, opacity: rv('matters', 2.1) }}>
              real names · real work · a room where someone answers
            </div>
          </div>
        </>
      )}

      {idx === 3 && (
        <div style={{ position: 'absolute', left: p(180, pad), right: p(180, pad), top: p(235, 265) }}>
          <div style={{ fontSize: p(58, 44), fontWeight: 650, letterSpacing: '-0.045em' }}>
            Email. Six digits. No password.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: p(26, 14), marginTop: p(78, 56), flexWrap: 'wrap' }}>
            <div style={{
              background: C.paper, border: `1px solid ${C.line}`, borderRadius: 14,
              padding: '18px 26px', fontSize: p(30, 24), fontWeight: 550, minWidth: p(340, 300),
            }}>
              <Type text="you@studio.co" t={t} from={L('signup') + 0.35} />
            </div>
            <Ico n="arrow" s={p(46, 32)} color={C.muted} />
            <div style={{ display: 'flex', gap: 8 }}>
              {'482917'.split('').map((d, i) => {
                const on = rv('signup', 0.95 + i * 0.12);
                return (
                  <div key={i} style={{
                    width: p(62, 42), height: p(76, 56), borderRadius: 12, background: C.paper,
                    border: `1px solid ${C.clay}`, display: 'grid', placeItems: 'center',
                    fontSize: p(36, 26), fontWeight: 700, color: C.clay, opacity: on,
                    transform: `translateY(${(1 - on) * 10}px)`,
                  }}>{d}</div>
                );
              })}
            </div>
            <Ico n="arrow" s={p(46, 32)} color={C.muted} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: rv('signup', 2.1) }}>
              <UMark s={p(80, 60)} />
              <span style={{ fontSize: p(32, 25), fontWeight: 650 }}>You&apos;re in.</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: p(68, 52), opacity: rv('signup', 2.35) }}>
            <span style={{ fontSize: p(24, 20), color: C.muted }}>Pick your character</span>
            {(['ada', 'kwame', 'priya', 'tom'] as const).map((k) => (
              <Avatar key={k} seed={PEOPLE[k].seed} size={p(52, 42)} ring={C.paper} />
            ))}
          </div>
        </div>
      )}

      {idx === 4 && (
        <>
          <div style={{ position: 'absolute', left: pad, top: p(240, 215), width: p(710, 940) }}>
            <div style={{ fontSize: p(60, 46), fontWeight: 650, letterSpacing: '-0.045em' }}>
              Every job shows the pay.
            </div>
            <div style={{ fontSize: p(28, 23), color: C.muted, marginTop: 14 }}>
              A real range on the post, before you apply.
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: p(42, 32),
              background: C.clayTint, color: C.clay, borderRadius: 999, padding: '12px 22px',
              fontSize: p(26, 21), fontWeight: 650, opacity: rv('jobs', 1.8),
            }}>
              <Ico n="check" s={22} color={C.clay} /> Top ≤ 3× the bottom. Every role.
            </div>
            <DemoTag style={{ marginTop: 24 }} />
          </div>
          <div style={{
            position: 'absolute', left: p(890, 60), top: p(185, 520),
            transform: `scale(${p(1, 0.92)})`, transformOrigin: 'top left', opacity: rv('jobs', 0.45, 0.7),
          }}>
            <Screen bg={C.soft}>
              <AppBar active="Jobs" />
              <div style={{ padding: '18px 26px' }}>
                <div style={{ fontSize: 25, fontWeight: 600, letterSpacing: '-0.03em' }}>Pay on the card</div>
                {JOBS.slice(0, 3).map((j, i) => (
                  <div key={j.key} style={{
                    display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.line}`,
                    padding: '12px 0', opacity: rv('jobs', 0.85 + i * 0.28),
                  }}>
                    <Avatar seed={PEOPLE[j.who].seed} size={38} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 650 }}>{j.role}</div>
                      <div style={{ fontSize: 11.5, color: C.muted }}>{j.company} · {j.place}</div>
                    </div>
                    <div style={{ marginLeft: 'auto' }}><PayChip job={j} /></div>
                  </div>
                ))}
                <div style={{ fontSize: 12, color: C.muted, marginTop: 12 }}>
                  Pay insights are anonymous bands. Individual salaries are never shown.
                </div>
              </div>
            </Screen>
          </div>
        </>
      )}

      {idx === 5 && (
        <div style={{ position: 'absolute', left: pad, right: pad, top: p(245, 240) }}>
          <div style={{ fontSize: p(60, 45), fontWeight: 650, letterSpacing: '-0.045em', opacity: rv('feed', 0) }}>
            Ask. Offer. Hiring. Launch. Win.
          </div>
          <div style={{ fontSize: p(29, 24), color: C.muted, marginTop: 12 }}>
            Work in the feed, not thought leadership.
          </div>
          <div style={{ display: 'flex', gap: p(40, 18), marginTop: p(66, 48), flexWrap: 'wrap' }}>
            {(['Ask', 'Offer', 'Hiring', 'Launch', 'Win'] as const).map((c, i) => (
              <span key={c} style={{ display: 'inline-block', width: p(150, 118), height: p(64, 50), opacity: rv('feed', 0.35 + i * 0.18) }}>
                <span style={{ display: 'block', transform: `scale(${p(2.3, 1.8)})`, transformOrigin: 'top left' }}>
                  <Tag type={c} />
                </span>
              </span>
            ))}
          </div>
          <div style={{ marginTop: p(64, 48), maxWidth: p(720, 920) }}>
            <div style={{ opacity: rv('feed', 1.95), transform: `translateY(${(1 - rv('feed', 1.95)) * 28}px)` }}>
              <PostCard post={POSTS[2]} t={t} active={0} />
            </div>
          </div>
          <DemoTag style={{ marginTop: 16 }} />
        </div>
      )}

      {idx === 6 && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: p(22, 26), paddingBottom: portrait ? 110 : 0,
        }}>
          <div style={{ transform: `scale(${0.7 + 0.3 * rv('cta', 0)})` }}><UMark s={p(118, 98)} /></div>
          <div style={{ opacity: rv('cta', 0.3) }}><Wordmark h={p(185, 155)} /></div>
          <div style={{ fontSize: p(64, 48), fontWeight: 600, letterSpacing: '-0.045em', opacity: rv('cta', 0.7) }}>
            Built for small teams.
          </div>
          <div style={{ fontSize: p(30, 26), color: C.clay, fontWeight: 650, opacity: rv('cta', 1.3) }}>upfolk.app</div>
          <div style={{ fontSize: p(23, 21), color: C.muted, opacity: rv('cta', 1.6) }}>Join the early testers.</div>
          <DemoTag style={{ marginTop: 14 }} />
        </div>
      )}
    </Frame>
  );
};

/* ================================================================ 4. PRIVATE */
/* Motion: named rows blur out, anonymous bands grow from the centre,
   a small group is stamped hidden, then rules land like rubber stamps. */

export const PrivateScene: React.FC<Props> = ({ t, portrait, L, dur }) => {
  const rv = (k: string, offset = 0, dur = 0.6) => ease(t, L(k) + offset, dur);
  const keys = ['hook', 'bands', 'groups', 'rules', 'import', 'connections', 'cta'];
  const idx = beatAt(t, keys.map(L));
  const p = (land: number, port: number) => (portrait ? port : land);
  const pad = p(120, 64);
  const blur = 9 * (1 - rv('hook', 1.15, 1.0));

  return (
    <Frame>
      <TopProgress t={t} dur={dur} />

      {idx === 0 && (
        <>
          <div style={{ position: 'absolute', left: pad, top: p(245, 235), width: p(920, 950), zIndex: 2 }}>
            <div style={{ ...eyebrow, opacity: rv('hook', 0.1) }}>Private by design</div>
            <div style={{ fontSize: p(78, 58), fontWeight: 650, letterSpacing: '-0.055em', lineHeight: 1.06, marginTop: 22, opacity: rv('hook', 0.25) }}>
              Your salary is<br />nobody&apos;s business.
            </div>
            <div style={{ fontSize: p(68, 50), fontWeight: 500, letterSpacing: '-0.05em', color: C.clay, marginTop: 18, opacity: rv('hook', 0.85) }}>
              Your market value is.
            </div>
            <DemoTag style={{ marginTop: 26, opacity: rv('hook', 1.2) }} />
          </div>

          {/* the old way, in our own cold grey language — crossed out */}
          <div style={{
            position: 'absolute', left: p(1120, pad), top: p(225, 790), width: p(660, 952),
            background: C.gBg, border: `1px solid ${C.gLine}`, borderRadius: 20, padding: 22,
            opacity: 1 - 0.35 * rv('hook', 1.6, 0.8),
          }}>
            <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.gMuted, fontWeight: 700, marginBottom: 10 }}>
              elsewhere · individual salaries
            </div>
            {(['ada', 'tom', 'noor', 'priya'] as const).map((k, i) => (
              <div key={k} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                borderBottom: i < 3 ? `1px solid ${C.gLine}` : undefined,
                filter: `blur(${blur}px)`, opacity: 0.9,
              }}>
                <Avatar seed={PEOPLE[k].seed} size={34} />
                <span style={{ fontSize: 15, color: C.gInk }}>{PEOPLE[k].name}</span>
                <span style={{ marginLeft: 'auto', fontSize: 15, fontWeight: 650, color: C.gInk }}>
                  {['£61,000', '£44,500', '£57,200', '£39,800'][i]}
                </span>
              </div>
            ))}
            <div style={{
              marginTop: 20, textAlign: 'center', color: C.clay, border: `2px solid ${C.clay}`,
              borderRadius: 10, padding: '8px 10px', fontSize: 18, fontWeight: 700, letterSpacing: '0.08em',
              transform: `rotate(-5deg) scale(${rv('hook', 1.5)})`, opacity: rv('hook', 1.5),
            }}>
              NOT ON UPFOLK
            </div>
          </div>
        </>
      )}

      {idx === 1 && (
        <div style={{ position: 'absolute', left: pad, right: pad, top: p(210, 215) }}>
          <div style={{ ...eyebrow, opacity: rv('bands', 0) }}>Anonymous aggregates</div>
          <div style={{ fontSize: p(64, 47), fontWeight: 650, letterSpacing: '-0.05em', marginTop: 16 }}>
            On Upfolk, pay is a band.
          </div>
          <div style={{ fontSize: p(26, 22), color: C.muted, marginTop: 10 }}>
            Never a name. Never a number attached to a person.
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: p(20, 16), marginTop: p(54, 42), maxWidth: p(1080, 950) }}>
            {JOBS.slice(0, 3).map((j, i) => (
              <div key={j.key} style={{
                display: 'flex', alignItems: 'center', gap: p(20, 14), background: C.paper,
                border: `1px solid ${C.line}`, borderRadius: 18, padding: p(20, 16),
                opacity: rv('bands', 0.5 + i * 0.3),
              }}>
                <div style={{ width: p(250, 210), fontSize: p(27, 22), fontWeight: 650 }}>{j.role}</div>
                <div style={{ flex: 1, height: 12, borderRadius: 8, background: C.soft, overflow: 'hidden' }}>
                  <div style={{
                    width: '100%', height: '100%', borderRadius: 8,
                    background: i === 1 ? C.sand : C.clay, transform: `scaleX(${rv('bands', 0.8 + i * 0.3, 0.85)})`,
                    transformOrigin: 'center',
                  }} />
                </div>
                <PayChip job={j} size={p(17, 15)} />
                <div style={{ width: p(150, 0), fontSize: 13, color: C.muted, textAlign: 'right' }}>no name attached</div>
              </div>
            ))}
          </div>
          <DemoTag style={{ marginTop: 22 }} />
        </div>
      )}

      {idx === 2 && (
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{ position: 'absolute', left: pad, top: p(220, 220), right: pad }}>
            <div style={{ ...eyebrow, opacity: rv('groups', 0) }}>Small groups stay hidden</div>
            <div style={{ fontSize: p(62, 46), fontWeight: 650, letterSpacing: '-0.05em', marginTop: 14 }}>
              No small groups. Nobody singled out.
            </div>
            <div style={{ fontSize: p(29, 24), color: C.muted, marginTop: 12 }}>Groups under ten aren&apos;t shown.</div>
          </div>

          <div style={{ position: 'absolute', left: pad, top: p(470, 560), display: 'flex', alignItems: 'center', gap: p(90, 40), flexWrap: 'wrap' }}>
            <div style={{
              background: C.gBg, border: `1px solid ${C.gLine}`, borderRadius: 20, padding: 24,
              opacity: rv('groups', 0.5), position: 'relative',
            }}>
              <div style={{ display: 'flex', gap: 6 }}>
                {(['ada', 'tom', 'noor', 'priya', 'kwame', 'sofia'] as const).map((k) => (
                  <div key={k} style={{ filter: 'grayscale(1)', opacity: 0.45 }}>
                    <Avatar seed={PEOPLE[k].seed} size={p(78, 58)} />
                  </div>
                ))}
              </div>
              <div style={{
                position: 'absolute', left: 24, right: 24, top: '50%', height: 3, background: C.clay,
                transform: `scaleX(${rv('groups', 1.2, 0.5)})`, transformOrigin: 'left',
              }} />
              <div style={{ marginTop: 18, fontSize: p(22, 19), color: C.gMuted, fontWeight: 650 }}>under 10 · hidden</div>
            </div>

            <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 20, padding: 24, opacity: rv('groups', 1.0) }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {Array.from({ length: 14 }).map((_, i) => (
                  <span key={i} style={{ width: p(16, 12), height: p(16, 12), borderRadius: 9, background: i % 3 ? C.sand : C.clay }} />
                ))}
              </div>
              <div style={{ marginTop: 18, fontSize: p(22, 19), color: C.clay, fontWeight: 650 }}>10+ · a band, not a person</div>
            </div>
          </div>
          <DemoTag style={{ position: 'absolute', left: pad, top: p(800, 1180), opacity: rv('groups', 1.8) }} />
        </div>
      )}

      {idx === 3 && (
        <div style={{ position: 'absolute', left: pad, right: pad, top: p(250, 250) }}>
          <div style={{ fontSize: p(62, 46), fontWeight: 650, letterSpacing: '-0.05em' }}>
            Rules in the product,<br />not promises on a slide.
          </div>
          <div style={{ display: 'flex', flexDirection: portrait ? 'column' : 'row', gap: p(28, 18), marginTop: p(70, 52) }}>
            {['No individual salaries', 'No small groups', 'Nobody singled out'].map((r, i) => {
              const on = rv('rules', 0.5 + i * 0.35);
              return (
                <div key={r} style={{
                  flex: 1, display: 'flex', alignItems: 'center', gap: 16, background: C.paper,
                  border: `1px solid ${C.clay}`, borderRadius: 18, padding: p(24, 18),
                  boxSizing: 'border-box', minHeight: p(120, 96),
                  opacity: on, transform: `rotate(${((i % 2) ? 1 : -1) * (1 - on) * 5}deg)`,
                }}>
                  <span style={{ width: 34, height: 34, borderRadius: '50%', background: C.clay, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Ico n="check" s={19} color={C.paper} />
                  </span>
                  <span style={{ fontSize: p(28, 23), fontWeight: 600, letterSpacing: '-0.025em' }}>{r}</span>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: p(60, 46), color: C.muted, fontSize: p(25, 21), opacity: rv('rules', 1.9) }}>
            <Ico n="eyeoff" s={26} color={C.muted} /> Your salary is not a feed post.
          </div>
        </div>
      )}

      {idx === 4 && (
        <div style={{ position: 'absolute', left: pad, right: pad, top: p(260, 300) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26, opacity: rv('import', 0) }}>
            <span style={{ width: p(88, 72), height: p(88, 72), borderRadius: 18, background: C.clayTint, color: C.clay, display: 'grid', placeItems: 'center' }}>
              <Ico n="file" s={p(44, 36)} color={C.clay} />
            </span>
            <span style={{ fontSize: p(58, 42), fontWeight: 650, letterSpacing: '-0.05em' }}>
              Bring your profile in one file.
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: p(50, 40), fontSize: p(28, 23), color: C.muted, opacity: rv('import', 0.9) }}>
            <Ico n="lock" s={26} color={C.clay} /> Read in your browser, right here.
          </div>
          <DemoTag style={{ marginTop: 30 }} />
        </div>
      )}

      {idx === 5 && (
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{ position: 'absolute', left: pad, top: p(255, 250), right: pad }}>
            <div style={{ fontSize: p(60, 44), fontWeight: 650, letterSpacing: '-0.05em' }}>Connections stay where they belong.</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, marginTop: p(46, 36) }}>
              <span style={{ fontSize: p(190, 140), fontWeight: 700, color: C.clay, letterSpacing: '-0.07em', fontVariantNumeric: 'tabular-nums' }}>184</span>
              <span style={{ fontSize: p(36, 28), fontWeight: 600 }}>counted, not copied.</span>
            </div>
            <div style={{ fontSize: p(25, 21), color: C.muted, marginTop: 18, opacity: rv('connections', 1.0) }}>
              They are other people&apos;s details. We leave them in your file.
            </div>
          </div>
          <div style={{
            position: 'absolute', left: p(1120, pad), top: p(480, 1000), width: p(620, 950),
            background: C.soft, border: `1px solid ${C.line}`, borderRadius: 20, padding: 26,
            display: 'flex', alignItems: 'center', gap: 18, opacity: rv('connections', 0.6),
          }}>
            <span style={{ width: 56, height: 62, borderRadius: 10, background: C.paper, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700, color: C.muted }}>ZIP</span>
            <div style={{ fontSize: p(22, 19), fontWeight: 600 }}>your-export.zip</div>
            <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, color: C.muted, fontSize: 15 }}>
              <Ico n="lock" s={20} color={C.muted} /> still closed
            </span>
          </div>
          <div style={{ position: 'absolute', left: pad, top: p(870, 1240), fontSize: p(22, 19), color: C.muted, opacity: rv('connections', 1.4) }}>
            {IMPORT_LINE}
          </div>
        </div>
      )}

      {idx === 6 && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: p(22, 26), paddingBottom: portrait ? 110 : 0,
        }}>
          <div style={{ opacity: rv('cta', 0.1) }}><Wordmark h={p(180, 150)} /></div>
          <div style={{ fontSize: p(66, 48), fontWeight: 600, letterSpacing: '-0.05em', opacity: rv('cta', 0.6) }}>
            Private by design.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: C.clay, fontSize: p(28, 24), fontWeight: 650, opacity: rv('cta', 1.2) }}>
            <Ico n="lock" s={26} color={C.clay} /> upfolk.app
          </div>
          <div style={{ fontSize: p(23, 21), color: C.muted, opacity: rv('cta', 1.5) }}>Join the early testers.</div>
          <DemoTag style={{ marginTop: 14 }} />
        </div>
      )}
    </Frame>
  );
};

/* ================================================================ 5. ONE FILE */
/* Motion: a zip falls into a browser dropzone, fields type in from the file,
   excluded fields are struck through, then the connections count ticks up. */

const Browser: React.FC<{ children: React.ReactNode; portrait: boolean; style?: React.CSSProperties }> = ({
  children, portrait, style,
}) => (
  <div style={{
    width: portrait ? 952 : 1060, background: C.paper, border: `1px solid ${C.line}`,
    borderRadius: 20, overflow: 'hidden', boxShadow: '0 22px 60px rgba(20,19,16,0.09)', ...style,
  }}>
    <div style={{ height: 46, display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px', borderBottom: `1px solid ${C.line}`, background: C.soft }}>
      <span style={{ width: 9, height: 9, borderRadius: 9, background: C.line }} />
      <span style={{ width: 9, height: 9, borderRadius: 9, background: C.gLine }} />
      <span style={{ width: 9, height: 9, borderRadius: 9, background: C.gLine }} />
      <span style={{ marginLeft: 14, fontSize: 12, color: C.muted, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 8, padding: '4px 12px' }}>
        on this device
      </span>
    </div>
    <div style={{ padding: portrait ? 22 : 26 }}>{children}</div>
  </div>
);

export const OneFileScene: React.FC<Props> = ({ t, portrait, L, dur }) => {
  const rv = (k: string, offset = 0, dur = 0.6) => ease(t, L(k) + offset, dur);
  const keys = ['hook', 'drop', 'no_upload', 'fields', 'leftout', 'connections', 'cta'];
  const idx = beatAt(t, keys.map(L));
  const p = (land: number, port: number) => (portrait ? port : land);
  const pad = p(120, 64);

  return (
    <Frame>
      <TopProgress t={t} dur={dur} />

      {idx === 0 && (
        <div style={{ position: 'absolute', left: pad, right: pad, top: p(255, 265) }}>
          <div style={{ ...eyebrow, opacity: rv('hook', 0.1) }}>Your data is yours</div>
          <div style={{ fontSize: p(82, 60), fontWeight: 650, letterSpacing: '-0.055em', lineHeight: 1.06, marginTop: 22, opacity: rv('hook', 0.25) }}>
            Taking it with you<br />should take one file.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: p(30, 20), marginTop: p(72, 56), opacity: rv('hook', 0.95) }}>
            <span style={{ width: p(120, 96), height: p(132, 104), borderRadius: 20, background: C.clayTint, color: C.clay, display: 'grid', placeItems: 'center' }}>
              <Ico n="file" s={p(64, 50)} color={C.clay} />
            </span>
            <span style={{ fontSize: p(32, 26), color: C.muted, fontWeight: 550 }}>one archive · nothing else taken</span>
          </div>
        </div>
      )}

      {idx === 1 && (
        <div style={{ position: 'absolute', left: p(430, pad), top: p(200, 470) }}>
          <div style={{ fontSize: p(52, 40), fontWeight: 650, letterSpacing: '-0.045em', marginBottom: p(30, 22), opacity: rv('drop', 0) }}>
            Download the archive. Drop it here.
          </div>
          <Browser portrait={portrait} style={{ opacity: rv('drop', 0.2, 0.7) }}>
            <div style={{
              height: p(330, 300), border: `1.5px dashed ${rv('drop', 0.5) > 0.5 ? C.clay : C.line}`,
              borderRadius: 14, background: rv('drop', 0.5) > 0.5 ? C.clayTint : C.soft,
              display: 'grid', placeItems: 'center', textAlign: 'center',
            }}>
              <div>
                <Ico n="down" s={p(52, 42)} color={rv('drop', 0.5) > 0.5 ? C.clay : C.muted} />
                <div style={{ fontSize: p(25, 21), fontWeight: 600, marginTop: 12 }}>Drop your export here</div>
                <div style={{ fontSize: 14, color: C.muted, marginTop: 6 }}>opened on this device · .zip</div>
              </div>
            </div>
            <Reveal t={t} from={L('drop') + 0.65} y={-150}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 14, background: C.paper,
                border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 14px', marginTop: 16,
              }}>
                <span style={{ width: 34, height: 38, borderRadius: 7, background: C.soft, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700, color: C.muted }}>ZIP</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>your-export.zip</div>
                  <div style={{ height: 5, borderRadius: 5, background: C.soft, marginTop: 7, overflow: 'hidden' }}>
                    <div style={{ height: 5, background: C.clay, width: `${rv('drop', 1.0, 1.4) * 100}%` }} />
                  </div>
                </div>
                <span style={{ fontSize: 13, color: C.muted, fontVariantNumeric: 'tabular-nums' }}>{Math.round(rv('drop', 1.0, 1.4) * 100)}%</span>
              </div>
            </Reveal>
          </Browser>
          <DemoTag style={{ marginTop: 20 }} />
        </div>
      )}

      {idx === 2 && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: p(26, 30), paddingBottom: portrait ? 110 : 0 }}>
          <div style={{
            width: p(150, 124), height: p(150, 124), borderRadius: 30, background: C.clayTint,
            display: 'grid', placeItems: 'center', transform: `scale(${0.8 + 0.2 * rv('no_upload', 0.1)})`,
          }}>
            <Ico n="lock" s={p(84, 68)} color={C.clay} />
          </div>
          <div style={{ fontSize: p(72, 52), fontWeight: 650, letterSpacing: '-0.055em', textAlign: 'center', padding: '0 80px', opacity: rv('no_upload', 0.35) }}>
            No upload to us<br />until you decide.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: C.muted, fontSize: p(30, 25), opacity: rv('no_upload', 0.9) }}>
            <span style={{ position: 'relative', display: 'inline-flex' }}>
              <Ico n="up" s={30} color={C.muted} />
              <span style={{ position: 'absolute', left: -2, right: -2, top: '50%', height: 2.5, background: C.clay, transform: `scaleX(${rv('no_upload', 1.2, 0.4)})`, transformOrigin: 'left' }} />
            </span>
            read right here, on your device
          </div>
        </div>
      )}

      {idx === 3 && (
        <div style={{ position: 'absolute', left: p(390, pad), top: p(190, 400) }}>
          <div style={{ fontSize: p(50, 38), fontWeight: 650, letterSpacing: '-0.045em', marginBottom: p(26, 20), opacity: rv('fields', 0) }}>
            Your profile, drafted in front of you.
          </div>
          <Browser portrait={portrait} style={{ opacity: rv('fields', 0.2, 0.7) }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
              <Avatar seed={PEOPLE.ada.seed} size={p(72, 58)} ring={C.paper} />
              <div>
                <div style={{ fontSize: p(24, 20), fontWeight: 650 }}>
                  <Type text={PEOPLE.ada.name} t={t} from={L('fields') + 0.5} />
                </div>
                <div style={{ fontSize: 13, color: C.muted }}>six fields, and only six</div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 12, color: C.clay, background: C.clayTint, borderRadius: 999, padding: '5px 11px', fontWeight: 600, opacity: rv('fields', 0.6) }}>Drafted</span>
            </div>
            {([
              ['Name', 'Ada Mensah'],
              ['Headline', 'Founder · Northlight Studio'],
              ['About', PROFILE_LINE],
              ['Experience', 'Founder, Northlight Studio · 2021 — now'],
              ['Education', 'BA Design · University of the West'],
              ['Skills', 'Furniture, joinery, small-team ops'],
            ] as const).map(([label, value], i) => {
              const on = rv('fields', 0.7 + i * 0.28);
              return (
                <div key={label} style={{
                  display: 'flex', alignItems: 'baseline', gap: 16, borderTop: `1px solid ${C.line}`,
                  padding: '9px 0', opacity: 0.3 + on * 0.7,
                }}>
                  <span style={{ width: 116, flexShrink: 0, fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted }}>{label}</span>
                  <span style={{ fontSize: 14 }}>
                    {on > 0.35 ? <Type text={value} t={t} from={L('fields') + 0.7 + i * 0.28} win={0.55} /> : ''}
                  </span>
                  <span style={{ marginLeft: 'auto', opacity: on > 0.8 ? 1 : 0, color: C.clay, display: 'flex' }}>
                    <Ico n="check" s={15} color={C.clay} />
                  </span>
                </div>
              );
            })}
          </Browser>
          <DemoTag style={{ marginTop: 20 }} />
        </div>
      )}

      {idx === 4 && (
        <div style={{ position: 'absolute', left: p(390, pad), top: p(230, 430) }}>
          <div style={{ fontSize: p(60, 44), fontWeight: 650, letterSpacing: '-0.05em', opacity: rv('leftout', 0) }}>
            Left out on purpose.
          </div>
          <div style={{ marginTop: p(50, 38), maxWidth: p(900, 920), background: C.paper, border: `1px solid ${C.line}`, borderRadius: 20, padding: p(22, 18) }}>
            {['Address', 'Birth date', 'Phone numbers', 'Messages'].map((f, i) => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: i < 3 ? `1px solid ${C.line}` : undefined, opacity: rv('leftout', 0.4 + i * 0.25) }}>
                <span style={{ width: 34, height: 34, borderRadius: '50%', background: C.soft, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Ico n="x" s={17} color={C.muted} />
                </span>
                <span style={{ position: 'relative', fontSize: p(30, 26), color: C.muted, fontWeight: 550 }}>
                  {f}
                  <span style={{
                    position: 'absolute', left: 0, right: 0, top: '52%', height: 2.5, background: C.clay,
                    transform: `scaleX(${rv('leftout', 0.65 + i * 0.25, 0.45)})`, transformOrigin: 'left',
                  }} />
                </span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: p(24, 21), color: C.muted, marginTop: 26, opacity: rv('leftout', 1.8) }}>
            Nothing here is needed to find good people.
          </div>
        </div>
      )}

      {idx === 5 && (
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{ position: 'absolute', left: pad, top: p(255, 250), right: pad }}>
            <div style={{ fontSize: p(58, 42), fontWeight: 650, letterSpacing: '-0.05em' }}>Connections counted, not copied.</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginTop: p(40, 30) }}>
              <span style={{ fontSize: p(180, 132), fontWeight: 700, color: C.clay, letterSpacing: '-0.07em', fontVariantNumeric: 'tabular-nums' }}>184</span>
              <span style={{ fontSize: p(34, 27), fontWeight: 600 }}>in the file, still</span>
            </div>
          </div>
          <div style={{
            position: 'absolute', left: p(1100, pad), top: p(470, 990), width: p(640, 950),
            background: C.soft, border: `1px solid ${C.line}`, borderRadius: 20, padding: 28,
            display: 'flex', alignItems: 'center', gap: 18, opacity: rv('connections', 0.6),
          }}>
            <span style={{ width: 58, height: 64, borderRadius: 10, background: C.paper, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700, color: C.muted }}>ZIP</span>
            <div style={{ fontSize: p(22, 19), fontWeight: 600 }}>your-export.zip</div>
            <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, color: C.muted, fontSize: 15 }}>
              <Ico n="lock" s={20} color={C.muted} /> untouched
            </span>
          </div>
          <div style={{ position: 'absolute', left: pad, top: p(850, 1240), fontSize: p(23, 20), color: C.muted, opacity: rv('connections', 1.3) }}>
            They belong to other people. They stay yours.
          </div>
        </div>
      )}

      {idx === 6 && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: p(22, 26), paddingBottom: portrait ? 110 : 0,
        }}>
          <div style={{ transform: `scale(${0.75 + 0.25 * rv('cta', 0.1)})` }}><UMark s={p(112, 94)} /></div>
          <div style={{ opacity: rv('cta', 0.25) }}><Wordmark h={p(180, 150)} /></div>
          <div style={{ fontSize: p(62, 45), fontWeight: 600, letterSpacing: '-0.05em', textAlign: 'center', padding: '0 90px', opacity: rv('cta', 0.65) }}>
            One file in. Your profile back.
          </div>
          <div style={{ fontSize: p(29, 25), color: C.clay, fontWeight: 650, opacity: rv('cta', 1.2) }}>Nothing else taken.</div>
          <div style={{ fontSize: p(23, 21), color: C.muted, opacity: rv('cta', 1.5) }}>upfolk.app · Join the early testers.</div>
          <DemoTag style={{ marginTop: 12 }} />
        </div>
      )}
    </Frame>
  );
};
