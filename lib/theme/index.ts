/**
 * Theme Runtime Engine — Public API
 *
 * Import from here. Don't import from sub-files directly in components.
 *
 *   import { ThemeProvider, useTheme, resolveTheme } from '@/lib/theme'
 */

// Context + hooks (client-side)
export {
  ThemeProvider,
  useTheme,
  useThemeSafe,
  useMotionPreset,
  useSpring,
  useDuration,
  useCharacterEntrance,
  useParticles,
  usePersonality,
  useMotionConfig,
} from './context'

// Runtime resolver (works server-side too)
export {
  resolveTheme,
  resolveThemes,
  resolveAllThemes,
  clearRuntimeCache,
  confettiCountToNumber,
} from './runtime'

// Vocabulary (motion presets)
export {
  MOTION_PRESETS,
  getMotionPreset,
} from './vocabulary'

// Registry
export { THEME_REGISTRY, getThemeRegistryEntry } from './registry'

// Types
export type {
  ThemeRuntime,
  ThemeMotionConfig,
  ThemePersonality,
  ThemeRegistryEntry,
} from './types'

export type {
  MotionPreset,
  MotionPresetName,
  SpringTokens,
  DurationTokens,
} from './vocabulary'
