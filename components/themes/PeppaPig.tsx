// components/themes/PeppaPig.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function PeppaPigScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <ThemeScene theme={theme} showStage={false} density={14} />

      {/* Sky → grass split */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${theme.colors.secondary} 0%, ${theme.colors.secondary} 55%, ${theme.colors.background} 55%, ${theme.colors.background} 100%)`,
        }}
      />

      {/* Sun */}
      <div
        className="absolute top-10 right-12 w-24 h-24 rounded-full animate-spin-slow"
        style={{
          backgroundColor: theme.colors.accent,
          boxShadow: `0 0 60px 12px ${theme.colors.accent}55`,
        }}
      />

      {/* Hills */}
      <svg
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
        className="absolute bottom-1/2 left-0 right-0 w-full h-40"
      >
        <ellipse cx="180" cy="220" rx="280" ry="120" fill="#5BA84A" />
        <ellipse cx="620" cy="240" rx="320" ry="140" fill="#4A973A" />
      </svg>

      {/* Clouds */}
      <Cloud x="14%" y="14%" size={1.0} delay={0} />
      <Cloud x="62%" y="22%" size={1.4} delay={1.2} />
      <Cloud x="36%" y="32%" size={0.8} delay={2.4} />

      {/* Big floating Peppa */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[10rem] md:text-[14rem] animate-wiggle drop-shadow-xl"
        style={{ filter: 'drop-shadow(0 8px 0 rgba(0,0,0,0.1))' }}
      >
        🐷
      </div>
    </div>
  )
}

function Cloud({
  x,
  y,
  size = 1,
  delay = 0,
}: {
  x: string
  y: string
  size?: number
  delay?: number
}) {
  return (
    <div
      className="absolute animate-float"
      style={{
        left: x,
        top: y,
        animationDelay: `${delay}s`,
        animationDuration: '12s',
      }}
    >
      <div
        className="bg-white rounded-full"
        style={{
          width: 80 * size,
          height: 36 * size,
          boxShadow: `${20 * size}px ${-12 * size}px 0 -6px white, ${
            -22 * size
          }px ${-8 * size}px 0 -8px white`,
        }}
      />
    </div>
  )
}
