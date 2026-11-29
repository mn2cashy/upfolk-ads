import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT } from './theme';
import { Avatar, Wordmark, UMark, DemoTag, Tag, clamp, ease } from './ui';

const pop = (t: number, from: number, dur = 0.5) =>
  interpolate(t, [from, from + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.3)) });

const rise = (t: number, from: number, y = 24) => ({
  opacity: ease(t, from), transform: `translateY(${(1 - ease(t, from)) * y}px)`,
});
import { PEOPLE, POSTS, JOBS } from './data';

// Flagship ad: "Name one." — a dramatic, polished 47s ad.
// Dark hook -> grey problem -> warm turn -> rapid proof beats -> CTA.

export const FLAGSHIP_TOTAL = 48;

const hook = 0;
const problem = 4.0;
const turn = 9.0;
const proof = 16.0;
const cta = 40.0;

const bg = (t: number) =>
  interpolateColors(t, [0, problem, turn], ['#0a0a0a', C.gBg, C.paper]);

const ProofBeat: React.FC<{
  t: number; from: number; head: string; sub?: string; children: React.ReactNode; accent?: string;
}> = ({ t, from, head, sub, children, accent = C.clay }) => {
  const p = pop(t, from, 0.5);
  const subP = pop(t, from + 0.6, 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 120px', gap: 80 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 72, fontWeight: 650, letterSpacing: '-0.045em', lineHeight: 1.0, color: C.ink, opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
          {head}
        </div>
        {sub && (
          <div style={{ fontSize: 26, color: '#3a3a37', marginTop: 20, lineHeight: 1.4, opacity: subP, transform: `translateY(${(1 - subP) * 20}px)` }}>
            {sub}
          </div>
        )}
      </div>
      <div style={{ width: 520, flexShrink: 0, opacity: p, transform: `translateY(${(1 - p) * 20}px) scale(${0.92 + p * 0.08})` }}>
        {children}
      </div>
    </div>
  );
};

export const FlagshipAd: React.FC<{ format?: 'land' | 'port' }> = ({ format = 'land' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const portrait = format === 'port';
  const p = (from: number, dur = 0.5) => pop(t, from, 0.5);

  return (
    <AbsoluteFill style={{ background: bg(t), fontFamily: FONT, color: '#fff', overflow: 'hidden' }}>
      <Audio src={staticFile('audio_flagship.wav')} />

      {/* ---- Hook (0-4s) ---- */}
      {t < problem && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{
            fontSize: portrait ? 180 : 300, fontWeight: 700, letterSpacing: '-0.08em', lineHeight: 0.9,
            color: '#fff',
            opacity: interpolate(t, [0, 0.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * interpolate(t, [2.6, 3.3], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `scale(${interpolate(t, [2.8, 3.5], [1, 1.05], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
          }}>
            5,000
          </div>
          <div style={{ fontSize: portrait ? 36 : 56, fontWeight: 500, color: '#b8b2a8', marginTop: 12, opacity: interpolate(t, [0.6, 1.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * interpolate(t, [2.6, 3.3], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
            connections
          </div>
          <div style={{
            fontSize: portrait ? 56 : 88, fontWeight: 650, color: C.clay, marginTop: portrait ? 60 : 80,
            opacity: interpolate(t, [1.8, 2.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * interpolate(t, [2.6, 3.3], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(t, [1.8, 2.4], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.5)) })}px)`,
          }}>
            Name one.
          </div>
          {/* crack overlay */}
          <div style={{
            position: 'absolute', inset: 0, background: C.paper,
            opacity: interpolate(t, [3.0, 3.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }} />
        </div>
      )}

      {/* ---- Problem (4-9s) ---- */}
      {t >= problem && t < turn && (
        <div style={{ position: 'absolute', inset: 0, background: C.gBg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: portrait ? 24 : 32 }}>
          <div style={{ fontSize: portrait ? 16 : 18, fontWeight: 600, color: C.gMuted, letterSpacing: '0.18em', textTransform: 'uppercase', ...rise(t, problem + 0.2) }}>
            Your network is
          </div>
          {['job titles', 'humblebrags', 'people who reply "blessed"'].map((label, i) => (
            <div key={label} style={{
              fontSize: portrait ? 48 : 72, fontWeight: 650, letterSpacing: '-0.04em', color: C.gInk,
              background: 'rgba(20,19,16,0.08)', borderRadius: 12, padding: '8px 24px',
              ...rise(t, problem + 0.6 + i * 0.5, 28),
            }}>
              {label}
            </div>
          ))}
          <div style={{ fontSize: portrait ? 24 : 32, color: C.gMuted, marginTop: 20, textAlign: 'center', maxWidth: portrait ? 800 : 900, ...rise(t, problem + 2.2) }}>
            Nobody there knows what you can do.
          </div>
        </div>
      )}

      {/* ---- Turn (9-16s) ---- */}
      {t >= turn && t < proof && (
        <div style={{ position: 'absolute', inset: 0, background: C.paper, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: portrait ? 28 : 24 }}>
          <div style={{ transform: `scale(${pop(t, turn)})` }}>
            <Avatar seed={PEOPLE.ada.seed} size={portrait ? 200 : 240} ring={C.paper} />
          </div>
          <div style={{ fontSize: portrait ? 34 : 48, fontWeight: 650, letterSpacing: '-0.03em', marginTop: 8, ...rise(t, turn + 0.5) }}>
            Ada Mensah
          </div>
          <div style={{ fontSize: portrait ? 18 : 22, color: C.muted, ...rise(t, turn + 0.7) }}>Founder · Northlight Studio, Bristol</div>
          <div style={{ marginTop: portrait ? 30 : 40, transform: `scale(${pop(t, turn + 1.2)})` }}>
            <Wordmark h={portrait ? 120 : 150} />
          </div>
          <div style={{ fontSize: portrait ? 36 : 52, fontWeight: 500, letterSpacing: '-0.035em', textAlign: 'center', padding: '0 80px', marginTop: portrait ? 24 : 30, ...rise(t, turn + 2.0) }}>
            A network for people who make things.
          </div>
          <div style={{ display: 'flex', gap: portrait ? 12 : 18, marginTop: portrait ? 24 : 30 }}>
            {['kwame', 'noor', 'tom'].map((k, i) => (
              <div key={k} style={{ ...rise(t, turn + 2.8 + i * 0.2, 30) }}>
                <Avatar seed={PEOPLE[k].seed} size={portrait ? 72 : 90} ring={C.paper} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: portrait ? 8 : 12, marginTop: portrait ? 20 : 28, ...rise(t, turn + 3.6) }}>
            {['Northlight Studio', 'Haddad Ceramics', 'Iverson Joinery'].map((name, i) => (
              <div key={name} style={{
                background: C.paper, border: `1px solid ${C.line}`, borderRadius: 12,
                padding: '8px 14px', fontSize: portrait ? 13 : 16, fontWeight: 600,
              }}>{name}</div>
            ))}
          </div>
        </div>
      )}

      {/* ---- Proof (16-40s) ---- */}
      {t >= proof && t < cta && (
        <div style={{ position: 'absolute', inset: 0, background: C.paper }}>
          {/* Beat 1: Sign-up */}
          {t < proof + 4 && (
            <ProofBeat t={t} from={proof} head="Email. Six digits. No password." sub="Pick a character. One line about what you do.">
              <div style={{ background: C.soft, border: `1px solid ${C.line}`, borderRadius: 18, padding: 24 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.muted, marginBottom: 12 }}>Sign in</div>
                <div style={{ height: 44, border: `1.5px solid ${C.ink}`, borderRadius: 10, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 16, marginBottom: 12 }}>ada@northlight.studio</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {'481529'.split('').map((d, i) => (
                    <div key={i} style={{ width: 36, height: 42, border: `1.5px solid ${C.ink}`, borderRadius: 8, display: 'grid', placeItems: 'center', fontSize: 18, fontWeight: 600 }}>{d}</div>
                  ))}
                </div>
                <div style={{ height: 40, background: C.clay, color: '#fff', borderRadius: 10, display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 600, marginTop: 14 }}>Continue</div>
              </div>
            </ProofBeat>
          )}
          {/* Beat 2: Character + profile */}
          {t >= proof + 4 && t < proof + 8 && (
            <ProofBeat t={t} from={proof + 4} head="Pick a character. One line about you." sub="That's the whole sign-up.">
              <div style={{ background: C.soft, border: `1px solid ${C.line}`, borderRadius: 18, padding: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
                <Avatar seed={PEOPLE.ada.seed} size={80} ring={C.clay} />
                <div>
                  <div style={{ fontSize: 20, fontWeight: 650 }}>Ada Mensah</div>
                  <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>Founder · Northlight Studio</div>
                  <div style={{ marginTop: 8, background: C.clayTint, color: C.clay, borderRadius: 999, padding: '4px 10px', fontSize: 12, fontWeight: 600, display: 'inline-block' }}>You're in.</div>
                </div>
              </div>
            </ProofBeat>
          )}
          {/* Beat 3: Jobs */}
          {t >= proof + 8 && t < proof + 12 && (
            <ProofBeat t={t} from={proof + 8} head="Jobs show the pay. Up front." sub="A real range. Top no more than 3× the bottom.">
              <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 18, padding: 24 }}>
                <div style={{ fontSize: 18, fontWeight: 650 }}>Studio Manager</div>
                <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>Northlight Studio · Bristol</div>
                <div style={{ fontSize: 40, fontWeight: 650, letterSpacing: '-0.04em', marginTop: 16, color: C.clay }}>£38,000 – £52,000</div>
                <div style={{ height: 8, borderRadius: 8, background: C.soft, marginTop: 12, overflow: 'hidden' }}>
                  <div style={{ height: 8, background: C.clay, width: '65%' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.muted, marginTop: 6 }}>
                  <span>£38k</span><span>£52k</span>
                </div>
              </div>
            </ProofBeat>
          )}
          {/* Beat 4: Feed */}
          {t >= proof + 12 && t < proof + 16 && (
            <ProofBeat t={t} from={proof + 12} head="The feed is work. Not thought leadership." sub="Ask. Offer. Hire. Launch. Win.">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {POSTS.slice(0, 3).map((p, i) => (
                  <div key={p.key} style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 14, padding: 14, opacity: 0.5 + i * 0.25 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <Avatar seed={PEOPLE[p.who].seed} size={28} />
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{PEOPLE[p.who].name}</span>
                      <span style={{ marginLeft: 'auto' }}><Tag type={p.type} small /></span>
                    </div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.4 }}>{p.text.slice(0, 60)}…</div>
                  </div>
                ))}
              </div>
            </ProofBeat>
          )}
          {/* Beat 5: Import */}
          {t >= proof + 16 && t < proof + 20 && (
            <ProofBeat t={t} from={proof + 16} head="Bring your profile over. We count your connections." sub="We never take them. Read in your browser.">
              <div style={{ background: C.soft, border: `1px solid ${C.line}`, borderRadius: 18, padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 6, background: C.paper, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center' }}>
                    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth={1.8}><path d="M12 15.5V5.5m0 0L8 9.5m4-4 4 4M4.5 15v3.5h15V15" /></svg>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>linkedin-export.zip</div>
                </div>
                <div style={{ fontSize: 28, fontWeight: 650, letterSpacing: '-0.03em' }}>184</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>connections counted, not copied.</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12 }}>
                  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.clay} strokeWidth={2}><rect x="5" y="10.5" width="14" height="9.5" rx="2.4" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></svg>
                  <span style={{ fontSize: 12, color: C.clay, fontWeight: 600 }}>Read in your browser. Never uploaded.</span>
                </div>
              </div>
            </ProofBeat>
          )}
          {/* Beat 6: CTA bridge */}
          {t >= proof + 20 && t < cta && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
              <div style={{ fontSize: 56, fontWeight: 600, letterSpacing: '-0.04em', textAlign: 'center', ...rise(t, proof + 20) }}>
                That's it. No thought leadership.
              </div>
              <div style={{ fontSize: 28, color: C.muted, ...rise(t, proof + 21.5) }}>
                Just good people and small businesses.
              </div>
            </div>
          )}
        </div>
      )}

      {/* ---- CTA (40-47s) ---- */}
      {t >= cta && (
        <div style={{ position: 'absolute', inset: 0, background: C.paper, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: portrait ? 28 : 24 }}>
          <div style={{ transform: `scale(${pop(t, cta)})` }}><Wordmark h={portrait ? 160 : 200} /></div>
          <div style={{ fontSize: portrait ? 40 : 52, fontWeight: 500, letterSpacing: '-0.035em', textAlign: 'center', padding: '0 80px', ...rise(t, cta + 0.8) }}>
            Good people and small businesses find each other.
          </div>
          <div style={{ background: C.clay, color: '#fff', borderRadius: 999, padding: portrait ? '18px 36px' : '20px 40px', fontSize: portrait ? 22 : 26, fontWeight: 600, ...rise(t, cta + 2.0) }}>
            Join the early testers
          </div>
          <div style={{ fontSize: portrait ? 24 : 28, fontWeight: 600, color: C.muted, ...rise(t, cta + 2.6) }}>upfolk.app</div>
          <div style={{ display: 'flex', gap: portrait ? 12 : 18, marginTop: portrait ? 20 : 28 }}>
            {['ada', 'kwame', 'priya', 'tom', 'noor'].map((k, i) => (
              <div key={k} style={{ ...rise(t, cta + 3.2 + i * 0.15, 30) }}><Avatar seed={PEOPLE[k].seed} size={portrait ? 72 : 90} ring={C.paper} /></div>
            ))}
          </div>
          <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', opacity: interpolate(t, [cta + 5.5, cta + 6.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), display: 'flex', alignItems: 'center', gap: 16 }}>
            <UMark s={portrait ? 72 : 64} />
            <Wordmark h={portrait ? 90 : 100} />
            <span style={{ fontSize: portrait ? 20 : 22, color: C.muted, fontWeight: 600 }}>upfolk.app</span>
          </div>
        </div>
      )}

      {/* persistent elements */}
      {t >= turn && t < cta && (
        <div style={{ position: 'absolute', left: portrait ? 60 : 80, top: portrait ? 40 : 36, opacity: ease(t, turn, 0.4) }}>
          <Wordmark h={28} />
        </div>
      )}
      <div style={{ position: 'absolute', left: portrait ? 0 : 80, right: portrait ? 0 : undefined, bottom: portrait ? 36 : 30, display: 'flex', justifyContent: portrait ? 'center' : 'flex-start' }}>
        <DemoTag />
      </div>
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 4, width: `${(t / FLAGSHIP_TOTAL) * 100}%`, background: C.clay }} />
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.025, pointerEvents: 'none' }}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
