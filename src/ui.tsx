import React from 'react';
import { interpolate, spring, staticFile, useVideoConfig, Easing } from 'remotion';
import { C, FONT, TINTS, shortMoney } from './theme';
import { Character } from './Character';
import { PEOPLE, type Job, type Post } from './data';

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export function ease(t: number, from: number, dur = 0.5) {
  return interpolate(t, [from, from + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
}

export function usePop(t: number, from: number, cfg = { damping: 15, stiffness: 170, mass: 0.7 }) {
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, (t - from) * fps), fps, config: cfg });
}

export const Reveal: React.FC<{
  t: number; from: number; children: React.ReactNode; y?: number; style?: React.CSSProperties;
}> = ({ t, from, children, y = 22, style }) => {
  const p = usePop(t, from);
  return (
    <div style={{ opacity: Math.min(1, p * 1.7), transform: `translateY(${(1 - p) * y}px)`, ...style }}>
      {children}
    </div>
  );
};

export const Wordmark: React.FC<{ h?: number; white?: boolean; style?: React.CSSProperties }> = ({ h = 40, white, style }) => (
  <img
    src={staticFile(`brand/upfolk-wordmark-${white ? 'white' : 'black'}.png`)}
    style={{ height: h, width: 'auto', display: 'block', ...style }}
  />
);

export const UMark: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 64, style }) => (
  <img src={staticFile('brand/upfolk-u-mark.png')} style={{ width: s, height: s, display: 'block', ...style }} />
);

export const Avatar: React.FC<{ seed: string; size?: number; ring?: string }> = ({ seed, size = 40, ring }) => (
  <div
    style={{
      width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0,
      boxShadow: ring ? `0 0 0 2.5px ${C.paper}, 0 0 0 4px ${ring}` : undefined,
    }}
  >
    <Character seed={seed} size={size} />
  </div>
);

export const Tag: React.FC<{ type: string; small?: boolean }> = ({ type, small }) => {
  const t = TINTS[type] ?? TINTS.Update;
  return (
    <span
      style={{
        background: t.bg, color: t.fg, borderRadius: 999, fontWeight: 600,
        fontSize: small ? 11 : 12, letterSpacing: '0.02em',
        padding: small ? '3px 9px' : '4px 11px', lineHeight: 1.2, whiteSpace: 'nowrap',
      }}
    >
      {type}
    </span>
  );
};

export const PayChip: React.FC<{ job: Job; size?: number }> = ({ job, size = 13 }) => (
  <span
    style={{
      display: 'inline-flex', alignItems: 'baseline', gap: 3,
      background: C.clayTint, color: C.clay, borderRadius: 8,
      padding: '4px 9px', fontSize: size, fontWeight: 650, letterSpacing: '-0.01em', whiteSpace: 'nowrap',
    }}
  >
    {shortMoney(job.min)}–{shortMoney(job.max)}
  </span>
);

export const AppBar: React.FC<{ active?: string; me?: string; right?: React.ReactNode }> = ({ active = 'Feed', me = 'ada-mensah', right }) => (
  <div style={{ height: 58, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', borderBottom: `1px solid ${C.line}`, background: C.paper }}>
    <Wordmark h={22} />
    <div style={{ display: 'flex', gap: 20, fontSize: 13.5, fontWeight: 500, color: C.muted }}>
      {['Feed', 'Jobs', 'People'].map((n) => (
        <span key={n} style={{ color: n === active ? C.ink : C.muted, position: 'relative' }}>
          {n}
          {n === active && <span style={{ position: 'absolute', left: 0, right: 0, bottom: -20, height: 2, background: C.clay, borderRadius: 2 }} />}
        </span>
      ))}
    </div>
    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
      {right}
      <Avatar seed={me} size={30} />
    </div>
  </div>
);

export const Screen: React.FC<{ children: React.ReactNode; bg?: string; style?: React.CSSProperties }> = ({ children, bg = C.paper, style }) => (
  <div style={{ width: 960, height: 680, background: bg, position: 'relative', overflow: 'hidden', fontFamily: FONT, color: C.ink, ...style }}>
    {children}
  </div>
);

export const PostCard: React.FC<{
  post: Post; t: number; active?: number; likes?: number; style?: React.CSSProperties; dim?: boolean;
}> = ({ post, t, active = 0, likes = 0, style, dim }) => {
  const p = PEOPLE[post.who];
  return (
    <div
      style={{
        background: C.paper, border: `1px solid ${active > 0 ? C.clay : C.line}`,
        borderRadius: 16, padding: 16, fontFamily: FONT,
        boxShadow: active > 0 ? '0 12px 30px rgba(173,79,40,0.13)' : '0 1px 0 rgba(20,19,16,0.03)',
        opacity: dim ? 0.45 : 1,
        transform: `scale(${1 + active * 0.012})`,
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar seed={p.seed} size={38} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 650, letterSpacing: '-0.01em' }}>{p.name}</div>
          <div style={{ fontSize: 11.5, color: C.muted, marginTop: 1 }}>{p.role} · {post.when}</div>
        </div>
        <div style={{ marginLeft: 'auto' }}><Tag type={post.type} small /></div>
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.45, marginTop: 10, color: C.ink, letterSpacing: '-0.005em' }}>{post.text}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, fontSize: 11.5, color: C.muted }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Heart filled={likes > 0} />
          {post.likes + likes}
        </span>
        <span>{post.replies} replies</span>
        <span style={{ marginLeft: 'auto', color: C.muted }}>Reply</span>
      </div>
    </div>
  );
};

export const Heart: React.FC<{ filled?: boolean; size?: number; color?: string }> = ({ filled, size = 13, color = C.clay }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} stroke={filled ? color : 'currentColor'} strokeWidth={1.9} strokeLinejoin="round">
    <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.9 1.2-1.8 2.8-2.9 4.8-2.9 3.3 0 5.6 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" />
  </svg>
);

export const DemoTag: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(20,19,16,0.06)',
      color: C.muted, borderRadius: 999, padding: '5px 11px', fontSize: 11, fontWeight: 500,
      letterSpacing: '0.02em', fontFamily: FONT, ...style,
    }}
  >
    <span style={{ width: 5, height: 5, borderRadius: 99, background: C.clay, display: 'block' }} />
    Demo data shown
  </div>
);
