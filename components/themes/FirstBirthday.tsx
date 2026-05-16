// components/themes/FirstBirthday.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function FirstBirthdayScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #FFF8E0 0%, #FFE6F0 50%, #E5F1FF 100%)',
        }}
      />

      <ThemeScene theme={theme} showStage={false} density={14} />

      {/* Balloons */}
      {[
        { x: '8%', y: '10%', color: '#FF8FAB', d: '0s' },
        { x: '78%', y: '14%', color: '#FFD700', d: '1.2s' },
        { x: '20%', y: '60%', color: '#87CEEB', d: '2s' },
        { x: '82%', y: '55%', color: '#98FB98', d: '0.6s' },
      ].map((b, i) => (
        <div
          key={i}
          className="absolute animate-float"
          style={{ left: b.x, top: b.y, animationDelay: b.d }}
        >
          <div
            className="w-12 h-16 rounded-full"
            style={{ backgroundColor: b.color }}
          />
          <div
            className="w-px h-12 mx-auto"
            style={{ backgroundColor: '#666' }}
          />
        </div>
      ))}

      {/* Big "1" */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-center">
        <div
          className="text-[12rem] md:text-[16rem] font-display font-extrabold leading-none animate-pop-in"
          style={{
            color: theme.colors.primary,
            textShadow: `4px 4px 0 ${theme.colors.secondary}`,
          }}
        >
          1
        </div>
        <div className="text-5xl mt-4 animate-wiggle">🎂</div>
      </div>
    </div>
  )
}
