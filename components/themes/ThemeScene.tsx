// components/themes/ThemeScene.tsx
//
// Generic animated scene that works for every theme — driven by the theme's
// registry config (colors + floatingEmojis + confettiColors).
//
// Popular themes can override this with their own component for a richer feel.

'use client'

import { useMemo } from 'react'
import type { ThemeConfig } from '@/types'

interface Props {
  theme: ThemeConfig
  /** Show the rich top "stage" — backdrop, gradient orbs. Default true. */
  showStage?: boolean
  /** Density of floating emojis (0–40, default 18). */
  density?: number
  /** Optional className applied to the wrapper. */
  className?: string
}

export function ThemeScene({
  theme,
  showStage = true,
  density = 18,
  className,
}: Props) {
  const emojis = useMemo(
    () => buildFloatingEmojis(theme.scene.floatingEmojis, density),
    [theme.scene.floatingEmojis, density]
  )

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${
        className || ''
      }`}
      aria-hidden="true"
    >
      {/* Solid base */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: theme.colors.background }}
      />

      {showStage && (
        <>
          {/* Soft gradient blobs in primary + secondary */}
          <div
            className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full blur-3xl opacity-50"
            style={{ backgroundColor: theme.colors.primary }}
          />
          <div
            className="absolute -bottom-40 -right-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-40"
            style={{ backgroundColor: theme.colors.secondary }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full blur-3xl opacity-30"
            style={{ backgroundColor: theme.colors.accent }}
          />
        </>
      )}

      {/* Floating emoji decorations */}
      {emojis.map((e, i) => (
        <span
          key={i}
          className="absolute select-none animate-float"
          style={{
            left: `${e.x}%`,
            top: `${e.y}%`,
            fontSize: `${e.size}px`,
            opacity: e.opacity,
            animationDelay: `${e.delay}s`,
            animationDuration: `${e.duration}s`,
          }}
        >
          {e.char}
        </span>
      ))}
    </div>
  )
}

interface FloatingEmoji {
  char: string
  x: number
  y: number
  size: number
  opacity: number
  delay: number
  duration: number
}

function buildFloatingEmojis(
  pool: string[],
  density: number
): FloatingEmoji[] {
  const out: FloatingEmoji[] = []
  // Deterministic-ish with a tiny LCG so SSR + CSR match-ish.
  let seed = 1
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  for (let i = 0; i < density; i++) {
    out.push({
      char: pool[i % pool.length],
      x: rand() * 100,
      y: rand() * 100,
      size: 24 + Math.floor(rand() * 36),
      opacity: 0.45 + rand() * 0.45,
      delay: rand() * 4,
      duration: 5 + rand() * 6,
    })
  }
  return out
}

/**
 * Confetti burst component — fires a wave of falling colored squares using
 * the theme's confettiColors.
 */
export function ConfettiBurst({
  colors,
  count = 80,
}: {
  colors: string[]
  count?: number
}) {
  const dots = useMemo(() => {
    const arr: { left: number; delay: number; color: string; spin: number }[] = []
    for (let i = 0; i < count; i++) {
      arr.push({
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        color: colors[i % colors.length],
        spin: Math.random() > 0.5 ? 1 : -1,
      })
    }
    return arr
  }, [colors, count])

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50"
      aria-hidden="true"
    >
      {dots.map((d, i) => (
        <span
          key={i}
          className="confetti-dot animate-confetti-fall"
          style={{
            left: `${d.left}%`,
            backgroundColor: d.color,
            animationDelay: `${d.delay}s`,
            transform: `rotate(${d.spin * 45}deg)`,
          }}
        />
      ))}
    </div>
  )
}
