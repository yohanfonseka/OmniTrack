import { useState } from 'react';

/**
 * Photo slots for the landing page. Each one loads /images/<name>.jpg if it exists
 * (drop your own photos into public/images/), and falls back to a drawn scene.
 */
export type SceneName = 'hero' | 'food' | 'fashion' | 'travel' | 'brand' | 'community' | 'studio';

export function Photo({ name, alt, className = '' }: { name: SceneName; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {failed ? (
        <Scene name={name} label={alt} />
      ) : (
        <img src={`/images/${name}.jpg`} alt={alt} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  );
}

// Skin, hair and clothing tones used by the drawn people.
const SKIN = ['#8d5a3b', '#a8714a', '#6f4429', '#c08a5f'];
const HAIR = '#1d1418';

interface PersonProps { x: number; y: number; s?: number; skin: string; top: string; hair?: 'long' | 'short' | 'bun'; flip?: boolean; prop?: 'phone' | 'bowl' | 'bag' | 'none' }

/** A simple stylised person from the waist up, standing on (x, y), scaled by s. */
function Person({ x, y, s = 1, skin, top, hair = 'long', flip, prop = 'none' }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {hair === 'long' && <path d="M-34 -150 C-40 -205 40 -205 34 -150 L38 -95 L-38 -95 Z" fill={HAIR} />}
      <path d="M-70 0 C-70 -60 -45 -88 0 -88 C45 -88 70 -60 70 0 Z" fill={top} />
      <path d="M-14 -96 L14 -96 L12 -80 C6 -74 -6 -74 -12 -80 Z" fill={skin} />
      <ellipse cx="0" cy="-130" rx="27" ry="32" fill={skin} />
      {hair === 'long' && <path d="M-29 -132 C-32 -170 30 -172 29 -136 C18 -150 -6 -154 -29 -132 Z" fill={HAIR} />}
      {hair === 'short' && <path d="M-28 -128 C-34 -172 34 -172 28 -128 C24 -146 -24 -148 -28 -128 Z" fill={HAIR} />}
      {hair === 'bun' && (
        <>
          <circle cx="0" cy="-170" r="15" fill={HAIR} />
          <path d="M-28 -128 C-32 -168 32 -168 28 -128 C20 -150 -20 -150 -28 -128 Z" fill={HAIR} />
        </>
      )}
      <path d="M-9 -118 Q0 -111 9 -118" stroke="#3a2418" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {prop === 'phone' && (
        <>
          <path d="M40 -20 C48 -60 58 -90 50 -118" stroke={skin} strokeWidth="16" fill="none" strokeLinecap="round" />
          <rect x="38" y="-160" width="26" height="46" rx="5" fill="#1f1d2b" />
          <rect x="41" y="-156" width="20" height="36" rx="3" fill="#8b5cf6" />
        </>
      )}
      {prop === 'bowl' && (
        <>
          <path d="M-46 -24 C-30 -40 30 -40 46 -24" stroke={skin} strokeWidth="15" fill="none" strokeLinecap="round" />
          <path d="M-42 -44 L42 -44 C38 -16 -38 -16 -42 -44 Z" fill="#f5f3ff" />
          <ellipse cx="0" cy="-46" rx="40" ry="7" fill="#eb6834" />
          <circle cx="-12" cy="-52" r="6" fill="#1baf7a" /><circle cx="10" cy="-53" r="5" fill="#f4c542" />
        </>
      )}
      {prop === 'bag' && <path d="M-60 -70 L-30 -78 L-24 -10 L-58 -6 Z" fill="#5b21b6" opacity=".9" />}
    </g>
  );
}

/** Drawn stand-ins used until real photos are added. */
export function Scene({ name, label }: { name: SceneName; label: string }) {
  const common = { role: 'img', 'aria-label': label, preserveAspectRatio: 'xMidYMax slice', className: 'absolute inset-0 h-full w-full' } as const;
  switch (name) {
    case 'hero':
      return (
        <svg viewBox="0 0 400 480" {...common}>
          <defs>
            <linearGradient id="hero-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ede9fe" /><stop offset="1" stopColor="#c4b5fd" /></linearGradient>
          </defs>
          <rect width="400" height="480" fill="url(#hero-bg)" />
          <circle cx="300" cy="120" r="62" fill="none" stroke="#fff" strokeWidth="14" opacity=".9" />
          <line x1="300" y1="182" x2="300" y2="480" stroke="#1f1d2b" strokeWidth="5" />
          <path d="M0 400 C80 370 160 390 240 380 C320 370 360 390 400 380 L400 480 L0 480 Z" fill="#a78bfa" opacity=".6" />
          <Person x={190} y={480} s={1.45} skin={SKIN[0]} top="#6d28d9" hair="long" prop="phone" />
        </svg>
      );
    case 'food':
      return (
        <svg viewBox="0 0 400 300" {...common}>
          <rect width="400" height="300" fill="#fde7d9" />
          <rect x="0" y="230" width="400" height="70" fill="#f3c7a8" />
          <circle cx="330" cy="70" r="34" fill="#eb6834" opacity=".25" />
          <Person x={200} y={300} s={1.15} skin={SKIN[1]} top="#eb6834" hair="bun" prop="bowl" />
        </svg>
      );
    case 'fashion':
      return (
        <svg viewBox="0 0 400 300" {...common}>
          <rect width="400" height="300" fill="#f5f3ff" />
          <rect x="40" y="40" width="120" height="200" rx="60" fill="#ddd6fe" />
          <rect x="240" y="30" width="6" height="270" fill="#c4b5fd" />
          <Person x={200} y={300} s={1.15} skin={SKIN[2]} top="#d62976" hair="long" flip prop="phone" />
        </svg>
      );
    case 'travel':
      return (
        <svg viewBox="0 0 400 300" {...common}>
          <rect width="400" height="300" fill="#d7f2e6" />
          <path d="M0 220 L90 110 L160 190 L240 90 L400 230 L400 300 L0 300 Z" fill="#1baf7a" opacity=".55" />
          <path d="M0 260 C100 230 300 250 400 240 L400 300 L0 300 Z" fill="#128a5f" />
          <circle cx="320" cy="60" r="22" fill="#f4c542" />
          <Person x={190} y={300} s={1.1} skin={SKIN[3]} top="#2a78d6" hair="short" prop="bag" />
        </svg>
      );
    case 'brand':
      return (
        <svg viewBox="0 0 480 320" {...common}>
          <rect width="480" height="320" fill="#ede9fe" />
          <rect x="40" y="40" width="160" height="96" rx="10" fill="#fff" />
          {[30, 52, 44, 70].map((h, i) => <rect key={i} x={60 + i * 32} y={120 - h} width="20" height={h} rx="3" fill="#8b5cf6" />)}
          <Person x={150} y={320} s={1.05} skin={SKIN[1]} top="#1f1d2b" hair="short" />
          <Person x={330} y={320} s={1.05} skin={SKIN[0]} top="#7c3aed" hair="long" flip />
          <rect x="170" y="250" width="140" height="70" rx="6" fill="#d4d4d8" />
          <rect x="182" y="232" width="116" height="20" rx="3" fill="#a1a1aa" />
        </svg>
      );
    case 'studio':
      return (
        <svg viewBox="0 0 480 320" {...common}>
          <rect width="480" height="320" fill="#fde7d9" />
          <rect x="300" y="50" width="130" height="90" rx="8" fill="#fff" />
          <path d="M315 120 L345 95 L370 110 L415 70" stroke="#eb6834" strokeWidth="5" fill="none" strokeLinecap="round" />
          <line x1="110" y1="110" x2="110" y2="320" stroke="#1f1d2b" strokeWidth="4" />
          <rect x="96" y="70" width="28" height="48" rx="5" fill="#1f1d2b" />
          <Person x={250} y={320} s={1.05} skin={SKIN[2]} top="#1baf7a" hair="short" />
          <rect x="170" y="265" width="160" height="55" rx="6" fill="#52525b" />
          <rect x="185" y="245" width="130" height="22" rx="3" fill="#3f3f46" />
        </svg>
      );
    case 'community':
      return (
        <svg viewBox="0 0 600 260" {...common} preserveAspectRatio="xMidYMax meet">
          <rect width="600" height="260" fill="#5b21b6" />
          {[
            [70, SKIN[3], '#eb6834', 'bun'], [170, SKIN[0], '#2a78d6', 'short'], [270, SKIN[1], '#ddd6fe', 'long'],
            [370, SKIN[2], '#1baf7a', 'short'], [470, SKIN[0], '#f4c542', 'long'], [560, SKIN[1], '#d62976', 'bun'],
          ].map(([x, skin, top, hair], i) => (
            <Person key={i} x={x as number} y={260} s={i % 2 ? 0.95 : 0.85} skin={skin as string} top={top as string} hair={hair as PersonProps['hair']} flip={i % 2 === 1} />
          ))}
        </svg>
      );
  }
}
