/**
 * Theme Runtime Types
 *
 * These extend the base ThemeConfig (in types/index.ts) with everything the
 * animation engine needs. Components only ever import from here — they never
 * read raw ThemeConfig directly.
 *
 * Separation of concerns:
 *   ThemeConfig   → static data (colors, fonts, copy, scene assets)
 *   ThemeRuntime  → ThemeConfig + resolved motion preset + personality layer
 *
 * No component should hard-code stiffness values, particle shapes, or character
 * voices. All of that lives here and flows into components via useTheme().
 */

import type { ThemeConfig } from '@/types'
import type { MotionPreset, MotionPresetName } from './vocabulary'

// ─────────────────────────────────────────────────────────────────────────────
// PERSONALITY — the character's voice and emotional arc
// ─────────────────────────────────────────────────────────────────────────────

/**
 * How a theme "speaks" at each emotional beat in the invite flow.
 * These override the generic copy in ThemeConfig.copy where a more character-
 * specific line would land better.
 */
export interface ThemePersonality {
  // One-word descriptor used for animation selection hints
  temperament: 'energetic' | 'dreamy' | 'powerful' | 'graceful' | 'mischievous' | 'playful' | 'fierce' | 'precise' | 'joyful'

  // Burst overlay text when the theme is selected in ThemePicker
  selectionExclamation: string   // e.g. "ROAAAAAR!", "Oink Oink!", "To infinity!"

  // Success screen copy variants (yes / no paths)
  yesReaction: {
    headline: string             // Big excited headline
    subline: string              // Supportive second line
    confirmLine: string          // Bottom confirmation pill text
  }
  noReaction: {
    headline: string             // Gentle sad headline (gets guestName appended)
    subline: string              // Warm consolation line
    confirmLine: string          // Bottom confirmation pill text
  }

  // The "vibe" adjective used in UI microcopy (e.g. loading states)
  vibeWord: string               // e.g. "prehistoric", "magical", "intergalactic"
}

// ─────────────────────────────────────────────────────────────────────────────
// MOTION CONFIG — per-theme motion wiring
// ─────────────────────────────────────────────────────────────────────────────

export interface ThemeMotionConfig {
  // Which named preset drives this theme's physics
  preset: MotionPresetName

  // Override individual particle color palette (falls back to scene.confettiColors)
  particleColors?: string[]

  // Should the character entrance loop or play once?
  characterLoops: boolean

  // How many confetti particles to fire on RSVP YES (density)
  confettiCount: 'sparse' | 'normal' | 'dense'  // 24 / 48 / 72
}

// ─────────────────────────────────────────────────────────────────────────────
// THEME RUNTIME — the fully resolved theme object consumed by components
// ─────────────────────────────────────────────────────────────────────────────

export interface ThemeRuntime extends ThemeConfig {
  // Resolved motion preset (never undefined — stomp is the fallback)
  motion: MotionPreset

  // Per-theme motion wiring
  motionConfig: ThemeMotionConfig

  // Character voice and emotional copy
  personality: ThemePersonality
}

// ─────────────────────────────────────────────────────────────────────────────
// THEME REGISTRATION — what the registry stores per theme
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The thin registry entry for one theme. Merged with ThemeConfig at runtime
 * to produce a ThemeRuntime. Keeping this separate from ThemeConfig means the
 * static config file never needs to change — only the registry grows.
 */
export interface ThemeRegistryEntry {
  motionConfig: ThemeMotionConfig
  personality: ThemePersonality
}
