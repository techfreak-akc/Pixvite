// components/themes/Dinosaur.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function DinosaurScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <ThemeScene theme={theme} showStage={false} density={12} />

      {/* Sky → jungle floor split */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, #f8d27a 0%, #e8a020 35%, ${theme.colors.background} 35%, #1a3a1a 100%)`,
        }}
      />

      {/* Volcano */}
      <svg
        viewBox="0 0 800 280"
        preserveAspectRatio="none"
        className="absolute bottom-1/3 left-0 right-0 w-full h-44"
      >
        <polygon points="120,260 250,80 380,260" fill="#5C3D0A" />
        <polygon points="220,150 250,80 280,150" fill="#CC4400" />
        <polygon points="500,260 660,40 820,260" fill="#3A2806" />
      </svg>

      {/* Meteor */}
      <div className="absolute top-10 right-1/4 text-5xl animate-float">
        ☄️
      </div>

      {/* Big dino */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2 text-[12rem] md:text-[16rem] animate-wiggle"
        style={{ filter: 'drop-shadow(0 8px 0 rgba(0,0,0,0.25))' }}
      >
        🦖
      </div>
    </div>
  )
}
