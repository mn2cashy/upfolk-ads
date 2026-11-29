// Ported from landing/src/app/app/_components/character.tsx (web app, warm paper theme).
// Flat, warm, colour illustrated people. Every trait comes from the seed.
import React from 'react';

const SKIN = ['#F7D7C0', '#EFC09A', '#DDA373', '#BF8457', '#946039', '#5E3B24'];
const HAIR = ['#1E1A17', '#3B2618', '#6A4228', '#A0522D', '#D6A75C', '#9B9690', '#2A2A3A'];
const BG = ['#F3E3D3', '#E5EBDF', '#E1E7EF', '#F1E0E3', '#F0E7CC', '#E7E1EF', '#DCEAE7'];
const SHIRT = ['#AD4F28', '#141310', '#3E5C4A', '#2F4A6D', '#D9A441', '#EDE7DC', '#7A3E52', '#5B6B7A'];
const INK = '#1E1A17';

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function shade(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c * (1 - amount))));
  return `#${[f(n >> 16), f((n >> 8) & 255), f(n & 255)].map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

type Traits = {
  bg: string; skin: string; hair: string; shirt: string;
  hairStyle: number; eyes: number; mouth: number; neck: number;
  glasses: number; beard: number; earrings: boolean; blush: boolean;
};

function traitsFor(seed: string): Traits {
  const pick = (trait: string, n: number) => hash(`${seed}|${trait}`) % n;
  const hairStyle = pick('hair', 10);
  return {
    bg: BG[pick('bg', BG.length)],
    skin: SKIN[pick('skin', SKIN.length)],
    hair: HAIR[pick('hairc', pick('grey', 9) === 0 ? HAIR.length : HAIR.length - 2)],
    shirt: SHIRT[pick('shirt', SHIRT.length)],
    hairStyle,
    eyes: pick('eyes', 3),
    mouth: pick('mouth', 4),
    neck: pick('neck', 3),
    glasses: pick('glasses', 8),
    beard: hairStyle === 3 || hairStyle === 7 || hairStyle === 4 ? 9 : pick('beard', 5),
    earrings: pick('ear', 4) === 0,
    blush: pick('blush', 3) !== 0,
  };
}

function HairBack({ t }: { t: Traits }) {
  switch (t.hairStyle) {
    case 3:
      return <path d="M27,46 C25,24 38,17 50,17 C63,17 75,24 73,46 L75,78 C68,84 32,84 25,78 Z" fill={t.hair} />;
    case 4:
      return <path d="M28,44 C27,25 38,19 50,19 C62,19 73,25 72,44 L73,64 C66,68 34,68 27,64 Z" fill={t.hair} />;
    case 5:
      return (
        <g fill={t.hair}>
          {[[31, 40, 9], [69, 40, 9], [30, 53, 8], [70, 53, 8]].map(([x, y, r]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      );
    case 7:
      return <path d="M60,26 C80,22 84,40 78,60 C76,48 72,40 64,36 Z" fill={t.hair} />;
    default:
      return null;
  }
}

function HairFront({ t }: { t: Traits }) {
  const h = t.hair;
  switch (t.hairStyle) {
    case 0:
      return <path d="M32,45 C30,27 40,21 51,21 C63,21 71,28 68,45 C66,37 61,32 54,31 C47,35 39,35 33,41 Z" fill={h} />;
    case 1:
      return <path d="M32,46 C30,27 41,20 52,21 C63,22 70,29 68,44 C64,34 52,30 44,30 C38,33 34,38 32,46 Z" fill={h} />;
    case 2:
      return <path d="M33,41 C33,27 41,23 50,23 C59,23 67,27 67,41 C62,33 38,33 33,41 Z" fill={h} opacity={0.9} />;
    case 3:
      return <path d="M32,50 C31,29 41,22 50,22 C59,22 69,29 68,50 C66,37 58,29 50,28 C42,29 34,37 32,50 Z" fill={h} />;
    case 4:
      return <path d="M32,44 C32,28 41,22 50,22 C59,22 68,28 68,44 L68,39 C60,34 40,34 32,39 Z" fill={h} />;
    case 5:
      return (
        <g fill={h}>
          {[[36, 32, 8], [44, 26, 8.5], [53, 24, 8.5], [62, 28, 8], [67, 35, 6.5], [33, 39, 6.5]].map(([x, y, r]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      );
    case 6:
      return <rect x="33" y="13" width="34" height="27" rx="9" fill={h} />;
    case 7:
      return <path d="M32,44 C31,27 42,21 51,21 C61,21 69,27 68,42 C62,32 46,29 32,44 Z" fill={h} />;
    case 8:
      return <path d="M33,41 C29,23 44,14 56,17 C66,19 71,28 67,41 C61,30 45,29 33,41 Z" fill={h} />;
    default:
      return null;
  }
}

function Face({ t }: { t: Traits }) {
  const skinShade = shade(t.skin, 0.14);
  return (
    <g>
      <ellipse cx="33" cy="49" rx="3.5" ry="4.5" fill={skinShade} />
      <ellipse cx="67" cy="49" rx="3.5" ry="4.5" fill={skinShade} />
      {t.earrings && (
        <g fill="#D9A441">
          <circle cx="33" cy="55" r="1.6" />
          <circle cx="67" cy="55" r="1.6" />
        </g>
      )}
      <path
        d="M33,46 C33,30 40,25 50,25 C60,25 67,30 67,46 C67,60 59,68 50,68 C41,68 33,60 33,46 Z"
        fill={t.skin}
        stroke={t.skin === SKIN[0] ? skinShade : 'none'}
        strokeWidth="0.8"
      />
      {t.beard === 1 && <path d="M35,54 C37,64 43,68 50,68 C57,68 63,64 65,54 C60,60 40,60 35,54 Z" fill={t.hair} opacity={0.28} />}
      {t.beard === 0 && <path d="M34,50 C35,64 42,70 50,70 C58,70 65,64 66,50 C63,57 58,58 50,58 C42,58 37,57 34,50 Z" fill={t.hair} />}
      <g stroke={t.hairStyle === 9 && t.beard > 1 ? INK : t.hair} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M39.5,41 Q43,39.4 46.5,40.6" />
        <path d="M53.5,40.6 Q57,39.4 60.5,41" />
      </g>
      {t.eyes === 1 ? (
        <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M40.5,47.5 Q43,45 45.5,47.5" />
          <path d="M54.5,47.5 Q57,45 59.5,47.5" />
        </g>
      ) : (
        <g>
          <ellipse cx="43" cy="47" rx={t.eyes === 2 ? 2.4 : 2} ry={t.eyes === 2 ? 2.8 : 2.4} fill={INK} />
          <ellipse cx="57" cy="47" rx={t.eyes === 2 ? 2.4 : 2} ry={t.eyes === 2 ? 2.8 : 2.4} fill={INK} />
          <circle cx="43.8" cy="46.1" r="0.7" fill="#fff" />
          <circle cx="57.8" cy="46.1" r="0.7" fill="#fff" />
        </g>
      )}
      {t.blush && (
        <g fill="#E07A6A" opacity={0.28}>
          <ellipse cx="39" cy="54" rx="3.4" ry="2" />
          <ellipse cx="61" cy="54" rx="3.4" ry="2" />
        </g>
      )}
      <path d="M50,49 Q48.4,53.6 50.6,54" stroke={skinShade} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {t.mouth === 0 && <path d="M45.5,58.5 Q50,62.5 54.5,58.5" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />}
      {t.mouth === 1 && <path d="M45,58 Q50,64.5 55,58 Z" fill={INK} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />}
      {t.mouth === 2 && <path d="M46.5,59.5 Q50,61 53.5,59.5" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />}
      {t.mouth === 3 && <path d="M45,58.4 Q50,63.6 55,58.4" stroke="#B5483C" strokeWidth="2.6" strokeLinecap="round" fill="none" />}
      {t.glasses === 0 && (
        <g stroke={INK} strokeWidth="1.6" fill="#fff" fillOpacity={0.15}>
          <circle cx="43" cy="47" r="5.2" />
          <circle cx="57" cy="47" r="5.2" />
          <path d="M48.2,46.6 L51.8,46.6" />
        </g>
      )}
      {t.glasses === 1 && (
        <g stroke={INK} strokeWidth="1.6" fill="#fff" fillOpacity={0.15}>
          <rect x="37" y="42.5" width="11.5" height="9" rx="2.5" />
          <rect x="51.5" y="42.5" width="11.5" height="9" rx="2.5" />
          <path d="M48.5,46 L51.5,46" />
        </g>
      )}
    </g>
  );
}

function Body({ t }: { t: Traits }) {
  const skinShade = shade(t.skin, 0.14);
  const dark = shade(t.shirt, 0.18);
  return (
    <g>
      <path d="M44,62 L56,62 L56,74 L44,74 Z" fill={skinShade} />
      <path d="M14,102 C14,82 26,73 40,72 L60,72 C74,73 86,82 86,102 Z" fill={t.shirt} />
      {t.neck === 0 && <path d="M42,72 Q50,79 58,72" stroke={dark} strokeWidth="2" fill="none" strokeLinecap="round" />}
      {t.neck === 1 && <path d="M43,72 L50,81 L57,72 Z" fill={skinShade} />}
      {t.neck === 2 && (
        <g fill={dark}>
          <path d="M40,72 L50,78 L45,83 Z" />
          <path d="M60,72 L50,78 L55,83 Z" />
        </g>
      )}
    </g>
  );
}

export function Character({ seed, size = 44, round = true }: { seed: string; size?: number; round?: boolean }) {
  const t = traitsFor(seed);
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ flexShrink: 0, borderRadius: round ? '50%' : 14, display: 'block' }}
    >
      <rect width="100" height="100" fill={t.bg} />
      <HairBack t={t} />
      <Body t={t} />
      <Face t={t} />
      <HairFront t={t} />
    </svg>
  );
}
