// components/themes/Mickey.tsx
'use client'

import type { ThemeConfig } from '@/types'
import { ThemeScene } from './ThemeScene'

export function MickeyScene({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{ backgroundColor: theme.colors.background }}
      />
      <div className="absolute inset-0 polkadots opacity-40" />

      <ThemeScene theme={theme} showStage={false} density={12} />

      {/* Mickey silhouette using 3 circles */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2">
        <div
          className="relative w-44 h-44 md:w-56 md:h-56 rounded-full animate-wiggle"
          style={{ backgroundColor: theme.colors.secondary }}
        >
          {/* Ear left */}
          <div
            className="absolute -top-12 -left-8 w-24 h-24 rounded-full"
            style={{ backgroundColor: theme.colors.secondary }}
          />
          {/* Ear right */}
          <div
            className="absolute -top-12 -right-8 w-24 h-24 rounded-full"
            style={{ backgroundColor: theme.colors.secondary }}
          />
          {/* Bow */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 text-3xl">
            🎀
          </div>
          {/* Smile */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-6xl">
            🐭
          </div>
        </div>
      </div>
    </div>
  )
}
