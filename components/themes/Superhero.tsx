// components/themes/Superhero.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function SuperheroScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <ThemeScene theme={theme} showStage={false} density={10} />

      {/* Comic burst rays */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `repeating-conic-gradient(from 0deg at 50% 50%, ${theme.colors.primary} 0deg 12deg, transparent 12deg 24deg)`,
        }}
      />

      {/* City silhouette */}
      <svg
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-44"
      >
        <polygon
          points="0,200 0,140 50,140 60,80 110,80 120,140 180,140 200,60 240,60 260,140 340,140 360,90 410,90 430,140 510,140 530,70 580,70 600,140 700,140 720,100 780,100 790,140 800,140 800,200"
          fill="#0a0a23"
        />
        {/* Windows */}
        {Array.from({ length: 30 }, (_, i) => (
          <rect
            key={i}
            x={(i * 27 + 12) % 800}
            y={140 + Math.sin(i) * 12}
            width="3"
            height="3"
            fill="#FFE040"
            opacity={0.6 + (i % 4) * 0.1}
          />
        ))}
      </svg>

      {/* Hero */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[12rem] md:text-[16rem] animate-float"
        style={{ filter: 'drop-shadow(0 0 30px rgba(255, 224, 64, 0.5))' }}
      >
        🦸
      </div>
    </div>
  )
}
