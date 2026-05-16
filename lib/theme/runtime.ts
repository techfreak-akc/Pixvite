/**
 * Theme Runtime Resolver
 *
 * The single entry point for getting a fully-resolved ThemeRuntime.
 * Components call resolveTheme(id) and get back everything they need —
 * motion physics, particle configs, personality copy — with no branching
 * logic inside the component itself.
 *
 * Usage:
 *   const runtime = resolveTheme('dinosaur')
 *   runtime.motion.spring.stiffness  // → 700
 *   runtime.personality.selectionExclamation  // → 'ROAAAAAR! 🦖'
 *   runtime.motionConfig.confettiCount  // → 'dense'
 */

import { THEMES } from '@/lib/themeConfig'
import type { ThemeConfig } from '@/types'
import { getMotionPreset } from './vocabulary'
import { getThemeRegistryEntry } from './registry'
import type { ThemeRuntime } from './types'

// Internal cache — themes don't change at runtime, no need to resolve twice
const runtimeCache = new Map<string, ThemeRuntime>()

/**
 * Resolve a theme ID into a fully-typed ThemeRuntime.
 * Falls back to the first theme in the list if the ID is unknown.
 * Results are cached after the first resolution.
 */
export function resolveTheme(themeId: string): ThemeRuntime {
  if (runtimeCache.has(themeId)) {
    return runtimeCache.get(themeId)!
  }

  const baseConfig = findThemeConfig(themeId)
  const registryEntry = getThemeRegistryEntry(themeId)
  const motionPreset = getMotionPreset(registryEntry.motionConfig.preset)

  const runtime: ThemeRuntime = {
    ...baseConfig,
    motion: motionPreset,
    motionConfig: registryEntry.motionConfig,
    personality: registryEntry.personality,
  }

  runtimeCache.set(themeId, runtime)
  return runtime
}

/**
 * Find a ThemeConfig by ID with fallback to the first available theme.
 * Separating this from resolveTheme keeps the resolver readable.
 */
function findThemeConfig(themeId: string): ThemeConfig {
  const found = THEMES.find((t) => t.id === themeId)
  if (found) return found

  console.warn(
    `[ThemeRuntime] Unknown theme ID "${themeId}". Falling back to "${THEMES[0]?.id}".`
  )
  return THEMES[0]
}

/**
 * Resolve multiple theme IDs at once.
 * Useful for gallery pages that render many themes.
 */
export function resolveThemes(themeIds: string[]): ThemeRuntime[] {
  return themeIds.map(resolveTheme)
}

/**
 * Resolve all available themes.
 * Useful for the theme picker grid.
 */
export function resolveAllThemes(): ThemeRuntime[] {
  return THEMES.map((t) => resolveTheme(t.id))
}

/**
 * Clear the runtime cache.
 * Only needed in tests or hot-reload scenarios.
 */
export function clearRuntimeCache(): void {
  runtimeCache.clear()
}

/**
 * Derive the concrete confetti particle count from the density setting.
 * Use this in animation components instead of hard-coding numbers.
 */
export function confettiCountToNumber(density: 'sparse' | 'normal' | 'dense'): number {
  switch (density) {
    case 'sparse': return 24
    case 'normal': return 48
    case 'dense': return 72
  }
}
