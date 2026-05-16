// components/themes/Mermaid.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function MermaidScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Underwater gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #20B2AA 0%, #006994 60%, #001A33 100%)',
        }}
      />

      {/* Light rays from above */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, transparent 60%)',
        }}
      />

      <ThemeScene theme={theme} showStage={false} density={14} />

      {/* Bubbles */}
      {[8, 22, 38, 52, 68, 82, 90].map((left, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/30 animate-float"
          style={{
            left: `${left}%`,
            bottom: `${10 + (i % 3) * 12}%`,
            width: 16 + (i % 4) * 8,
            height: 16 + (i % 4) * 8,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${4 + (i % 3)}s`,
          }}
        />
      ))}

      {/* Mermaid */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[12rem] md:text-[16rem] animate-wiggle"
        style={{ filter: 'drop-shadow(0 0 30px rgba(255, 215, 0, 0.5))' }}
      >
        🧜
      </div>
    </div>
  )
}
