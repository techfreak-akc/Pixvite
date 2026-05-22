'use client'

// ─────────────────────────────────────────────────────────────────────────────
// CelebrationBackground
// Full-bleed animated layer: balloons rising, confetti falling, streamers drifting.
// Opacity is carefully tuned so the hero text above always wins.
// All elements are pointer-events:none and aria-hidden.
// ─────────────────────────────────────────────────────────────────────────────

const BALLOONS: Array<{
  color: string; sheen: string; x: number; delay: number
  size: number; duration: number; sway: number
}> = [
  { color: '#FF5252', sheen: '#FF8A80', x: 5,  delay: 0,  size: 58, duration: 20, sway: 18 },
  { color: '#40C4FF', sheen: '#80D8FF', x: 14, delay: 5,  size: 46, duration: 24, sway: -22 },
  { color: '#FFD740', sheen: '#FFE57F', x: 26, delay: 9,  size: 64, duration: 18, sway: 16 },
  { color: '#69F0AE', sheen: '#B9F6CA', x: 38, delay: 2,  size: 50, duration: 22, sway: -14 },
  { color: '#EA80FC', sheen: '#F8BBD9', x: 50, delay: 7,  size: 56, duration: 21, sway: 20 },
  { color: '#FF6D00', sheen: '#FFAB40', x: 61, delay: 12, size: 44, duration: 25, sway: -18 },
  { color: '#F48FB1', sheen: '#FCE4EC', x: 72, delay: 3,  size: 60, duration: 19, sway: 12 },
  { color: '#18FFFF', sheen: '#84FFFF', x: 82, delay: 8,  size: 48, duration: 23, sway: -20 },
  { color: '#CCFF90', sheen: '#F0FFF0', x: 91, delay: 1,  size: 42, duration: 26, sway: 15 },
  { color: '#FF5252', sheen: '#FF8A80', x: 44, delay: 15, size: 54, duration: 20, sway: -16 },
  { color: '#FFD740', sheen: '#FFE57F', x: 20, delay: 11, size: 40, duration: 28, sway: 22 },
  { color: '#40C4FF', sheen: '#80D8FF', x: 95, delay: 6,  size: 52, duration: 17, sway: -12 },
]

const CONFETTI_COLORS = [
  '#FF5252', '#FF6D00', '#FFD740', '#AEEA00',
  '#40C4FF', '#EA80FC', '#F48FB1', '#69F0AE',
  '#18FFFF', '#FFAB40', '#CCFF90', '#FF4081',
]

const CONFETTI = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  x: (i * 1.84) % 100,
  delay: (i * 0.18) % 12,
  w: 5 + (i % 7),
  h: 10 + (i % 10),
  duration: 5 + (i % 5),
  spin: i % 2 === 0 ? 540 : -360,
  drift: (i % 3 === 0 ? 1 : -1) * (8 + (i % 14)),
}))

const STREAMERS = [
  { color: '#FF5252', x: 8,  delay: 0,  duration: 14, angle: -12 },
  { color: '#40C4FF', x: 22, delay: 4,  duration: 17, angle:  8 },
  { color: '#FFD740', x: 35, delay: 2,  duration: 12, angle: -6 },
  { color: '#69F0AE', x: 52, delay: 7,  duration: 16, angle:  10 },
  { color: '#EA80FC', x: 67, delay: 1,  duration: 13, angle: -14 },
  { color: '#F48FB1', x: 80, delay: 5,  duration: 18, angle:  5 },
  { color: '#FF6D00', x: 91, delay: 3,  duration: 15, angle: -8 },
]

function Balloon({ color, sheen, size }: { color: string; sheen: string; size: number }) {
  const s = size
  const kx = s * 0.5
  const ky = s * 0.97
  return (
    <svg
      width={s}
      height={s * 1.55}
      viewBox={`0 0 ${s} ${s * 1.55}`}
      fill="none"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <radialGradient id={`bg-${color.replace('#','')}`} cx="38%" cy="32%" r="62%">
          <stop offset="0%" stopColor={sheen} stopOpacity="0.9"/>
          <stop offset="55%" stopColor={color} stopOpacity="0.85"/>
          <stop offset="100%" stopColor={color} stopOpacity="0.6"/>
        </radialGradient>
      </defs>
      {/* Body */}
      <ellipse
        cx={kx} cy={s * 0.46}
        rx={s * 0.45} ry={s * 0.47}
        fill={`url(#bg-${color.replace('#','')})`}
      />
      {/* Shine */}
      <ellipse
        cx={kx * 0.72} cy={s * 0.28}
        rx={s * 0.12} ry={s * 0.1}
        fill="white" opacity="0.35"
      />
      {/* Knot */}
      <polygon
        points={`${kx - 4},${ky - 4} ${kx},${ky + 3} ${kx + 4},${ky - 4}`}
        fill={color} opacity="0.8"
      />
      {/* String */}
      <path
        d={`M${kx},${ky + 3} Q${kx - 8},${s * 1.15} ${kx + 6},${s * 1.32} Q${kx - 4},${s * 1.45} ${kx},${s * 1.52}`}
        stroke={color} strokeWidth="1.2" strokeOpacity="0.45" fill="none"
      />
    </svg>
  )
}

export function CelebrationBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* ── BALLOONS ── */}
      {BALLOONS.map((b, i) => (
        <div
          key={`balloon-${i}`}
          style={{
            position: 'absolute',
            left: `${b.x}%`,
            bottom: '-15%',
            animation: `balloonRise ${b.duration}s ease-in-out ${b.delay}s infinite`,
            opacity: 0,
            '--sway': `${b.sway}px`,
          } as React.CSSProperties}
        >
          <Balloon color={b.color} sheen={b.sheen} size={b.size} />
        </div>
      ))}

      {/* ── CONFETTI ── */}
      {CONFETTI.map((c) => (
        <div
          key={`conf-${c.id}`}
          style={{
            position: 'absolute',
            left: `${c.x}%`,
            top: -20,
            width: c.w,
            height: c.h,
            borderRadius: c.id % 4 === 0 ? '50%' : 2,
            background: c.color,
            opacity: 0,
            animation: `confettiFall ${c.duration}s ease-in ${c.delay}s infinite`,
            '--drift': `${c.drift}px`,
            '--spin': `${c.spin}deg`,
          } as React.CSSProperties}
        />
      ))}

      {/* ── STREAMERS ── */}
      {STREAMERS.map((st, i) => (
        <div
          key={`streamer-${i}`}
          style={{
            position: 'absolute',
            left: `${st.x}%`,
            top: -80,
            width: 3,
            height: 120 + (i * 18),
            background: `linear-gradient(180deg, transparent, ${st.color}88, ${st.color}66, transparent)`,
            borderRadius: 2,
            opacity: 0,
            transformOrigin: 'top center',
            animation: `streamerFall ${st.duration}s ease-in ${st.delay}s infinite`,
            '--angle': `${st.angle}deg`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
