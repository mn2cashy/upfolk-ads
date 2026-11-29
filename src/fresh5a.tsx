import React from 'react';
import { C, FONT, TINTS } from './theme';
import { ease, Avatar, Tag, PayChip, PostCard, Wordmark, Heart, DemoTag } from './ui';
import { PEOPLE, JOBS, POSTS, type Post } from './data';

const rise = (p: number, y = 22): React.CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * y}px)`,
});

const chipPop = (p: number, tilt = 0): React.CSSProperties => ({
  opacity: p,
  transform: `scale(${0.8 + 0.2 * p}) rotate(${(1 - p) * tilt}deg)`,
});

const AX = <T,>(p: boolean, land: T, port: T): T => (p ? port : land);

/* ============================================================ GROUP CHAT */

export const GroupChatScene: React.FC<{ t: number; portrait: boolean; L: (k: string) => number; dur: number }> = ({ t, portrait: p, L, dur }) => {
  // ease(t, L(key) + offset, dur) for every reveal; dur is clamped to the end of the VO.
  const enter = (key: string, offset = 0, d = 0.65) =>
    ease(t, L(key) + offset, Math.min(d, Math.max(0.15, dur - L(key))));

  const ctaP = enter('cta', 0.2, 0.7);
  const main = 1 - enter('cta', -0.15, 0.5);
  const cold = 1 - enter('ask', -0.3, 0.5);
  const warm = enter('ask', -0.2, 0.65);
  const hookP = enter('hook', 0.25);
  const workP = enter('work', 0.2);
  const askP = enter('ask', 0.35);
  const answers = [enter('ask', 1.0), enter('ask', 1.7), enter('ask', 2.4)];
  const detailP = enter('detail', 0.3);
  const proofP = enter('proof', 0.3);

  const REPLIES: { who: string; role: string; text: string; bg: string }[] = [
    { who: 'kwame', role: 'Freelancer', text: 'Rae & Co in Chorlton. Small firm, actually answers email.', bg: C.clayTint },
    { who: 'ada', role: 'Founder', text: 'Used them last year. Quote Friday, done by Monday.', bg: C.soft },
    { who: 'tom', role: 'Founder', text: 'No call centre. Same person every time you ring.', bg: C.soft },
  ];
  const MORE = ['Offer', 'Hiring', 'Launch', 'Win'];

  // right rail in landscape / top block in portrait
  const bx = AX(p, 1150, 60);
  const by = AX(p, 186, 170);
  const bw = AX(p, 660, 960);
  const bh = AX(p, 250, 220);
  // chat card slot
  const cx = AX(p, 110, 60);
  const cy = AX(p, 186, 410);
  const cw = AX(p, 970, 960);
  const ch = AX(p, 760, 650);

  return (
    <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, color: C.ink, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(980px 720px at 76% 28%, ${C.clayTint} 0%, rgba(251,250,248,0) 68%)` }} />

      <div style={{ position: 'absolute', inset: 0, opacity: main }}>
        {/* header */}
        <div style={{ position: 'absolute', left: AX(p, 110, 60), right: AX(p, 110, 60), top: AX(p, 62, 78), display: 'flex', alignItems: 'center', gap: 18 }}>
          <Wordmark h={AX(p, 34, 32)} />
          <div style={{ width: 1, height: 26, background: C.line }} />
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.16em', color: C.clay, textTransform: 'uppercase' }}>Group chat</div>
          <div style={{ marginLeft: 'auto' }}><DemoTag /></div>
        </div>

        {/* cold broadcast contrast */}
        <div style={{
          position: 'absolute', left: bx, top: by, width: bw, height: bh,
          background: C.gBg, border: `1px solid ${C.gLine}`, borderRadius: 20,
          padding: AX(p, 24, 20), opacity: cold,
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.18em', color: C.gMuted, textTransform: 'uppercase' }}>Broadcast</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 18, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: C.gLine, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ height: 9, borderRadius: 6, background: C.gLine, width: '72%' }} />
              <div style={{ height: 9, borderRadius: 6, background: C.gSoft, width: '46%', marginTop: 9 }} />
            </div>
          </div>
          <div style={{ height: 9, borderRadius: 6, background: C.gSoft, width: '92%', marginTop: 20 }} />
          <div style={{ height: 9, borderRadius: 6, background: C.gSoft, width: '58%', marginTop: 9 }} />
          <div style={{ fontSize: AX(p, 16, 18), color: C.gMuted, marginTop: 18, borderTop: `1px solid ${C.gLine}`, paddingTop: 13 }}>
            Posted. Heard nothing back.
          </div>
        </div>

        {/* warm turn */}
        <div style={{ position: 'absolute', left: bx, top: by + (p ? 8 : 12), width: bw, ...rise(warm, 20) }}>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.16em', color: C.clay, textTransform: 'uppercase', ...rise(workP, 14) }}>
            Work is a team sport
          </div>
          <div style={{ fontSize: AX(p, 56, 60), fontWeight: 650, lineHeight: 1.06, letterSpacing: '-0.045em', marginTop: 14, ...rise(hookP, 22) }}>
            Not a stage.
          </div>
          <div style={{ fontSize: AX(p, 56, 60), fontWeight: 650, lineHeight: 1.06, letterSpacing: '-0.045em', color: C.clay, ...rise(warm, 22) }}>
            A room where someone answers.
          </div>
        </div>

        {/* the thread */}
        <div style={{
          position: 'absolute', left: cx, top: cy, width: cw, height: ch,
          background: C.paper, border: `1px solid ${C.line}`, borderRadius: 26,
          boxShadow: '0 20px 60px rgba(20,19,16,0.08)', overflow: 'hidden', opacity: warm,
        }}>
          <div style={{ height: AX(p, 92, 76), padding: `0 ${AX(p, 28, 20)}px`, borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {['priya', 'kwame', 'ada'].map((k, i) => (
                <div key={k} style={{ marginLeft: i ? -14 : 0 }}>
                  <Avatar seed={PEOPLE[k].seed} size={AX(p, 44, 36)} ring={C.paper} />
                </div>
              ))}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: AX(p, 21, 18), fontWeight: 650, letterSpacing: '-0.02em' }}>Priya's question</div>
              <div style={{ fontSize: AX(p, 15, 14), color: C.muted }}>Ada, Kwame and Tom are here</div>
            </div>
            <div style={{ marginLeft: 'auto' }}><Tag type="Ask" small /></div>
          </div>

          <div style={{ padding: AX(p, '30px', '20px'), display: 'flex', flexDirection: 'column', gap: AX(p, 18, 13) }}>
            <div style={{ ...rise(askP, 18) }}>
              <div style={{ fontSize: AX(p, 17, 15), color: C.muted, marginBottom: 7 }}>{PEOPLE.priya.name} · {PEOPLE.priya.role}</div>
              <div style={{
                background: C.soft, borderRadius: '18px 18px 18px 5px', padding: AX(p, '16px 20px', '13px 16px'),
                fontSize: AX(p, 25, 23), lineHeight: 1.38, letterSpacing: '-0.01em', maxWidth: 820,
              }}>
                {POSTS[0].text}
              </div>
            </div>

            {REPLIES.map((a, i) => (
              <div key={a.who} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, ...rise(answers[i], 18) }}>
                <Avatar seed={PEOPLE[a.who].seed} size={AX(p, 48, 40)} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: AX(p, 16, 15), color: C.muted, marginBottom: 5 }}>
                    {PEOPLE[a.who].name} · {a.role}
                  </div>
                  <div style={{
                    background: a.bg, borderRadius: '18px 18px 18px 5px', padding: AX(p, '13px 18px', '11px 15px'),
                    fontSize: AX(p, 22, 20), lineHeight: 1.34, letterSpacing: '-0.01em',
                  }}>
                    {a.text}
                  </div>
                </div>
              </div>
            ))}

            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginTop: AX(p, 10, 6),
              paddingTop: AX(p, 12, 10), borderTop: `1px solid ${C.line}`,
              fontSize: AX(p, 20, 18), color: C.muted, ...rise(proofP, 14),
            }}>
              <Heart filled size={AX(p, 18, 17)} />
              <span>No thought leadership. Just the work.</span>
            </div>
          </div>
        </div>

        {/* the other post types snap in */}
        <div style={{ position: 'absolute', left: bx, top: AX(p, 1075, 520), width: bw }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: C.muted, textTransform: 'uppercase', marginBottom: AX(p, 12, 18), ...rise(enter('types', 0.1), 14) }}>
            Then it's not just questions
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: AX(p, 12, 14) }}>
            {MORE.map((type, i) => {
              const q = enter('types', 0.35 + i * 0.2);
              const tint = TINTS[type];
              return (
                <div key={type} style={{
                  background: tint.bg, color: tint.fg, borderRadius: AX(p, 16, 18),
                  height: AX(p, 72, 92), display: 'grid', placeItems: 'center',
                  fontSize: AX(p, 34, 38), fontWeight: 650, letterSpacing: '-0.03em',
                  ...chipPop(q, i % 2 ? 6 : -6),
                }}>
                  {type}
                </div>
              );
            })}
          </div>
        </div>

        {/* sign in + pay on the card */}
        <div style={{
          position: 'absolute', left: bx, top: AX(p, 1290, 760), width: bw,
          background: C.paper, border: `1px solid ${C.line}`, borderRadius: 18,
          padding: AX(p, 16, 20), ...rise(detailP, 20),
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ background: C.ink, color: C.paper, borderRadius: 999, padding: '8px 16px', fontSize: AX(p, 20, 18), fontWeight: 650 }}>
              6 digits · no password
            </span>
            <span style={{ fontSize: AX(p, 18, 17), color: C.muted }}>Email code. That's the sign in.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: AX(p, 14, 16), paddingTop: AX(p, 14, 16), borderTop: `1px solid ${C.line}` }}>
            <Avatar seed={PEOPLE.ada.seed} size={AX(p, 48, 44)} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: AX(p, 21, 19), fontWeight: 650, letterSpacing: '-0.01em' }}>Studio Manager · Northlight Studio</div>
              <div style={{ fontSize: AX(p, 16, 15), color: C.muted }}>Pay on the card before you apply.</div>
            </div>
            <PayChip job={JOBS[0]} size={AX(p, 18, 17)} />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{
        position: 'absolute', inset: 0, background: C.paper, opacity: ctaP,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: AX(p, 30, 26), textAlign: 'center', padding: AX(p, '0 60px', '0 200px'),
      }}>
        <div style={{ transform: `scale(${0.9 + 0.1 * ctaP})` }}><Wordmark h={AX(p, 190, 210)} /></div>
        <div style={{ fontSize: AX(p, 56, 66), fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.08 }}>
          Good people and small businesses find each other.
        </div>
        <div style={{ fontSize: AX(p, 30, 32), fontWeight: 650, color: C.clay }}>upfolk.app</div>
        <div style={{ fontSize: AX(p, 24, 26), color: C.muted }}>Join the early testers.</div>
      </div>
    </div>
  );
};

/* ================================================================ RECEIPTS */

export const ReceiptsScene: React.FC<{ t: number; portrait: boolean; L: (k: string) => number; dur: number }> = ({ t, portrait: p, L, dur }) => {
  const enter = (key: string, offset = 0, d = 0.65) =>
    ease(t, L(key) + offset, Math.min(d, Math.max(0.15, dur - L(key))));

  const ctaP = enter('cta', 0.2, 0.7);
  const main = 1 - enter('cta', -0.15, 0.5);
  const hookP = enter('hook', 0.2);
  const madeP = enter('made', 0.25);
  const roles = [enter('roles', 0.25), enter('roles', 0.65), enter('roles', 1.05)];
  const lineP = enter('profile', 0.35);
  const receipts = [enter('made', 0.9), enter('profile', 0.7), enter('profile', 1.4)];
  const types = ['Ask', 'Offer', 'Hiring', 'Launch', 'Win'];
  const chips = types.map((_, i) => enter('types', 0.3 + i * 0.22));
  const jobP = enter('job', 0.3);

  const RECEIPTS: Post[] = [
    { key: 'r-launch', type: 'Launch', who: 'ada', when: 'today', text: 'The reclaimed-oak bench is live in the shop. Built from a fallen tree in Leigh Woods.', likes: 18, replies: 6 },
    { key: 'r-win', type: 'Win', who: 'ada', when: 'this week', text: 'Closed the books for the year. Every invoice paid, every bench delivered.', likes: 24, replies: 9 },
    { key: 'r-offer', type: 'Offer', who: 'ada', when: '2d', text: 'One brand project slot open in January. Portfolio in the comments.', likes: 11, replies: 3 },
  ];
  const ROLES = ['Founder', 'Freelancer', 'Job seeker'];

  // profile sheet
  const sx = AX(p, 110, 60);
  const sy = AX(p, 350, 365);
  const sw = AX(p, 1000, 960);
  // right rail landscape / lower blocks portrait
  const rx = AX(p, 1170, 60);
  const rw = AX(p, 640, 960);

  return (
    <div style={{ position: 'absolute', inset: 0, background: C.paper, fontFamily: FONT, color: C.ink, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(1000px 700px at 24% 22%, ${C.clayTint} 0%, rgba(251,250,248,0) 66%)` }} />

      <div style={{ position: 'absolute', inset: 0, opacity: main }}>
        {/* header */}
        <div style={{ position: 'absolute', left: AX(p, 110, 60), right: AX(p, 110, 60), top: AX(p, 62, 78), display: 'flex', alignItems: 'center', gap: 18 }}>
          <Wordmark h={AX(p, 34, 32)} />
          <div style={{ width: 1, height: 26, background: C.line }} />
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.16em', color: C.clay, textTransform: 'uppercase' }}>Profile</div>
          <div style={{ marginLeft: 'auto' }}><DemoTag /></div>
        </div>

        {/* headline */}
        <div style={{ position: 'absolute', left: AX(p, 110, 60), top: AX(p, 150, 175), right: AX(p, 110, 60) }}>
          <div style={{ fontSize: AX(p, 86, 68), fontWeight: 650, lineHeight: 1.02, letterSpacing: '-0.055em', ...rise(hookP, 30) }}>
            Show the work,
          </div>
          <div style={{ fontSize: AX(p, 86, 68), fontWeight: 650, lineHeight: 1.02, letterSpacing: '-0.055em', color: C.clay, ...rise(hookP, 30) }}>
            not a job title.
          </div>
          <div style={{ fontSize: AX(p, 20, 18), color: C.muted, marginTop: AX(p, 12, 10), ...rise(madeP, 16) }}>
            I made a thing. Here's the thing. Here's who it helped.
          </div>
        </div>

        {/* profile sheet */}
        <div style={{
          position: 'absolute', left: sx, top: sy, width: sw,
          background: C.paper, border: `1px solid ${C.line}`, borderRadius: 24,
          boxShadow: '0 20px 60px rgba(20,19,16,0.08)', overflow: 'hidden',
        }}>
          <div style={{ padding: AX(p, '26px 28px', '22px 20px'), borderBottom: `1px solid ${C.line}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: AX(p, 20, 16) }}>
              <Avatar seed={PEOPLE.ada.seed} size={AX(p, 96, 80)} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: AX(p, 34, 28), fontWeight: 650, letterSpacing: '-0.03em' }}>{PEOPLE.ada.name}</div>
                <div style={{ fontSize: AX(p, 18, 16), color: C.muted }}>Northlight Studio · Bristol</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: AX(p, 16, 12) }}>
              {ROLES.map((role, i) => (
                <span key={role} style={{
                  borderRadius: 999, padding: '6px 13px', fontSize: AX(p, 16, 15), fontWeight: 600,
                  background: i === 0 ? C.ink : 'transparent', color: i === 0 ? C.paper : C.muted,
                  border: `1px solid ${i === 0 ? C.ink : C.line}`,
                  ...chipPop(roles[i], 0),
                }}>
                  {role}
                </span>
              ))}
            </div>
            <div style={{ fontSize: AX(p, 21, 19), color: C.ink, marginTop: AX(p, 14, 12), ...rise(lineP, 14) }}>
              I run a two-person studio making furniture from reclaimed oak.
            </div>
          </div>
          <div style={{ padding: AX(p, '20px 24px', '16px'), display: 'flex', flexDirection: 'column', gap: AX(p, 14, 12) }}>
            {RECEIPTS.map((r, i) => (
              <div key={r.key} style={rise(receipts[i], 18)}>
                <PostCard post={r} t={t} />
              </div>
            ))}
          </div>
        </div>

        {/* five ways to show it */}
        <div style={{ position: 'absolute', left: rx, top: AX(p, 1100, 360), width: rw }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: C.muted, textTransform: 'uppercase', marginBottom: AX(p, 12, 18), ...rise(chips[0], 14) }}>
            Five ways to show the work
          </div>
          <div style={{ display: 'flex', gap: AX(p, 8, 10), flexWrap: 'wrap' }}>
            {types.map((type, i) => {
              const tint = TINTS[type];
              return (
                <span key={type} style={{
                  background: tint.bg, color: tint.fg, borderRadius: 999,
                  padding: AX(p, '11px 18px', '13px 22px'), fontSize: AX(p, 22, 24), fontWeight: 650,
                  letterSpacing: '-0.01em', ...chipPop(chips[i], i % 2 ? 5 : -5),
                }}>
                  {type}
                </span>
              );
            })}
          </div>
        </div>

        {/* the pay card */}
        <div style={{
          position: 'absolute', left: rx, top: AX(p, 1230, 620), width: rw,
          background: C.ink, color: C.paper, borderRadius: 20,
          padding: AX(p, 20, 24), ...rise(jobP, 22),
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.18em', color: C.sand, textTransform: 'uppercase' }}>
            Hiring · pay on the card
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: AX(p, 14, 18) }}>
            <Avatar seed={PEOPLE.ada.seed} size={AX(p, 48, 52)} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: AX(p, 23, 25), fontWeight: 650, letterSpacing: '-0.02em' }}>{JOBS[0].role}</div>
              <div style={{ fontSize: AX(p, 16, 17), color: '#c9c2b6' }}>{JOBS[0].company} · {JOBS[0].place}</div>
            </div>
            <PayChip job={JOBS[0]} size={AX(p, 19, 20)} />
          </div>
          <div style={{ fontSize: AX(p, 18, 19), color: '#d8d1c5', marginTop: AX(p, 14, 18), borderTop: '1px solid #4a463e', paddingTop: AX(p, 12, 14) }}>
            Pay on the card before you apply. A real range — top ≤ 3× the bottom.
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{
        position: 'absolute', inset: 0, background: C.paper, opacity: ctaP,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: AX(p, 28, 24), textAlign: 'center', padding: AX(p, '0 60px', '0 200px'),
      }}>
        <div style={{ transform: `scale(${0.9 + 0.1 * ctaP})` }}><Wordmark h={AX(p, 190, 210)} /></div>
        <div style={{ fontSize: AX(p, 28, 30), color: C.muted }}>Anybody can write a headline.</div>
        <div style={{ fontSize: AX(p, 56, 66), fontWeight: 650, letterSpacing: '-0.045em', lineHeight: 1.08 }}>
          Show the work, find your people.
        </div>
        <div style={{ fontSize: AX(p, 30, 32), fontWeight: 650, color: C.clay }}>upfolk.app · Join the early testers.</div>
      </div>
    </div>
  );
};
