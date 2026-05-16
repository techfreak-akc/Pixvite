'use client'

/**
 * Theme Runtime Context
 *
 * Provides the resolved ThemeRuntime to any component in the tree.
 * Components call useTheme() to get physics, personality, and particle config —
 * no prop drilling, no conditional logic per-theme inside components.
 *
 * Usage (in a Server Component that has the theme ID):
 *   <ThemeProvider themeId="dinosaur">
 *     <YourPageContent />
 *   </ThemeProvider>
 *
 * Usage (in any Client Component inside the provider):
 *   const runtime = useTheme()
 *   const { spring, duration } = runtime.motion
 *   const { selectionExclamation } = runtime.personality
 */

import React, { createContext, useContext, useMemo } from 'react'
import { resolveTheme } from './runtime'
import type { ThemeRuntime } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// CONTEXT
// ─────────────────────────────────────────────────────────────────────────────

const ThemeContext = createContext<ThemeRuntime | null>(null)

// ─────────────────────────────────────────────────────────────────────────────
// PROVIDER
// ─────────────────────────────────────────────────────────────────────────────

interface ThemeProviderProps {
  themeId: string
  children: React.ReactNode
}

/**
 * Wrap any subtree that needs theme-aware animation with ThemeProvider.
 * The resolved ThemeRuntime is memoized — resolving the same themeId twice
 * returns the cached object from the runtime cache (no re-computation).
 */
export function ThemeProvider({ themeId, children }: ThemeProviderProps) {
  const runtime = useMemo(() => resolveTheme(themeId), [themeId])

  return (
    <ThemeContext.Provider value={runtime}>
      {children}
    </ThemeContext.Provider>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// HOOK
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Access the resolved ThemeRuntime from within a ThemeProvider.
 *
 * Throws a descriptive error if called outside a provider — this catches the
 * common mistake of using themed components without wrapping them.
 */
export function useTheme(): ThemeRuntime {
  const runtime = useContext(ThemeContext)
  if (!runtime) {
    throw new Error(
      '[useTheme] No ThemeProvider found in component tree. ' +
      'Wrap your component with <ThemeProvider themeId="..."> to use theme-aware animations.'
    )
  }
  return runtime
}

/**
 * Safe version of useTheme — returns null instead of throwing.
 * Use this when a component might render both inside and outside a provider.
 */
export function useThemeSafe(): ThemeRuntime | null {
  return useContext(ThemeContext)
}

// ─────────────────────────────────────────────────────────────────────────────
// CONVENIENCE SELECTORS
// ─────────────────────────────────────────────────────────────────────────────
// Tiny hooks that extract a specific slice of the runtime.
// Using these keeps component code terse and readable.

/** Get only the motion preset (spring + duration + ease + character + particles + gallery) */
export function useMotionPreset() {
  return useTheme().motion
}

/** Get only the spring physics tokens */
export function useSpring() {
  return useTheme().motion.spring
}

/** Get only the duration tokens */
export function useDuration() {
  return useTheme().motion.duration
}

/** Get only the character entrance config (keyframes, impactShake, squishOnLand) */
export function useCharacterEntrance() {
  return useTheme().motion.character
}

/** Get only the particle system config */
export function useParticles() {
  return useTheme().motion.particles
}

/** Get only the theme personality (copy variants, temperament, vibeWord) */
export function usePersonality() {
  return useTheme().personality
}

/** Get only the motion config (preset name, confettiCount, characterLoops) */
export function useMotionConfig() {
  return useTheme().motionConfig
}
