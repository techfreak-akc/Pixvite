// components/themes/Bluey.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function BlueyScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <ThemeScene theme={theme} showStage={false} density={14} />

      {/* Sky → grass split */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, #cdeafe 0%, #cdeafe 60%, ${theme.colors.background} 60%, ${theme.colors.background} 100%)`,
        }}
      />

      {/* Big tropical sun */}
      <div
        className="absolute top-12 right-16 w-28 h-28 rounded-full animate-spin-slow"
        style={{
          backgroundColor: theme.colors.secondary,
          boxShadow: `0 0 60px 18px ${theme.colors.secondary}66`,
        }}
      />

      {/* Hills */}
      <svg
        viewBox="0 0 800 220"
        preserveAspectRatio="none"
        className="absolute bottom-1/3 left-0 right-0 w-full h-40"
      >
        <ellipse cx="200" cy="220" rx="280" ry="100" fill="#54B264" />
        <ellipse cx="660" cy="240" rx="320" ry="120" fill="#48A158" />
      </svg>

      {/* Floating paw badges */}
      <div className="absolute top-24 left-12 text-7xl animate-float">🐾</div>
      <div
        className="absolute bottom-1/3 right-12 text-7xl animate-float"
        style={{ animationDelay: '2s' }}
      >
        🦴
      </div>

      {/* Dog */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[10rem] md:text-[14rem] animate-wiggle"
        style={{ filter: 'drop-shadow(0 8px 0 rgba(0,0,0,0.15))' }}
      >
        🐕
      </div>
    </div>
  )
}
