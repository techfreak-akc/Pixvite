// components/themes/Space.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function SpaceScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Deep space gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at top, #1a1a4e 0%, #050510 60%, #000 100%)',
        }}
      />

      {/* Star layers */}
      <div className="absolute inset-0 starfield opacity-100" />
      <div
        className="absolute inset-0 starfield opacity-70"
        style={{ backgroundSize: '320px 320px' }}
      />

      {/* Galaxy swirl */}
      <div
        className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: theme.colors.secondary }}
      />

      <ThemeScene theme={theme} showStage={false} density={10} />

      {/* Planet */}
      <div
        className="absolute bottom-12 right-12 w-32 h-32 rounded-full animate-spin-slow"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${theme.colors.primary}, #1a1a4e)`,
          boxShadow: `inset -8px -10px 18px rgba(0,0,0,0.6), 0 0 40px ${theme.colors.primary}55`,
        }}
      />

      {/* Rocket */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[12rem] md:text-[16rem] animate-float"
        style={{ filter: 'drop-shadow(0 0 30px rgba(255, 215, 0, 0.5))' }}
      >
        🚀
      </div>
    </div>
  )
}
