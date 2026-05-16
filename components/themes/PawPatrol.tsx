// components/themes/PawPatrol.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function PawPatrolScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <ThemeScene theme={theme} showStage={false} density={14} />

      {/* Sky → grass split */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, #8DC8E6 0%, #8DC8E6 55%, ${theme.colors.background} 55%, ${theme.colors.background} 100%)`,
        }}
      />

      {/* Mountains */}
      <svg
        viewBox="0 0 800 220"
        preserveAspectRatio="none"
        className="absolute bottom-1/2 left-0 right-0 w-full h-40"
      >
        <polygon points="0,220 200,80 400,180 600,60 800,200 800,220" fill="#3a6f9a" />
      </svg>

      {/* Big paw badge */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2">
        <div
          className="w-44 h-44 md:w-56 md:h-56 rounded-full flex items-center justify-center text-7xl md:text-8xl shadow-xl animate-wiggle"
          style={{
            backgroundColor: theme.colors.accent,
            border: `8px solid ${theme.colors.primary}`,
          }}
        >
          🐾
        </div>
      </div>
    </div>
  )
}
