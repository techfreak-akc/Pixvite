// components/themes/Unicorn.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function UnicornScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Pastel rainbow wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #FCE7F3 0%, #F5E1FF 50%, #E4F1FF 100%)',
        }}
      />

      {/* Rainbow arc */}
      <svg
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
        className="absolute -bottom-20 left-0 right-0 w-full h-[60%] opacity-70"
      >
        {[
          ['#FF6B6B', 280],
          ['#FF9F43', 240],
          ['#FFE66D', 200],
          ['#5DBB5A', 160],
          ['#4ECDC4', 120],
          ['#A29BFE', 80],
        ].map(([color, r]) => (
          <circle
            key={String(r)}
            cx={400}
            cy={420}
            r={Number(r)}
            fill="none"
            stroke={String(color)}
            strokeWidth={32}
          />
        ))}
      </svg>

      <ThemeScene theme={theme} showStage={false} density={14} />

      {/* Unicorn */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[12rem] md:text-[16rem] animate-wiggle"
        style={{ filter: 'drop-shadow(0 0 30px rgba(180, 79, 212, 0.4))' }}
      >
        🦄
      </div>
    </div>
  )
}
