// components/themes/Princess.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function PrincessScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Aurora gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, #5DCFFF 0%, ${theme.colors.background} 50%, #07112E 100%)`,
        }}
      />

      <div className="absolute inset-0 starfield opacity-80" />

      <ThemeScene theme={theme} showStage={false} density={10} />

      {/* Castle silhouette */}
      <svg
        viewBox="0 0 800 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-44"
      >
        <polygon
          points="240,220 240,140 260,140 260,80 280,60 300,80 300,140 360,140 360,40 380,20 400,40 400,140 460,140 460,80 480,60 500,80 500,140 520,140 520,220"
          fill="#162B61"
        />
      </svg>

      {/* Princess */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[12rem] md:text-[16rem] animate-wiggle"
        style={{ filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.5))' }}
      >
        👸
      </div>
    </div>
  )
}
