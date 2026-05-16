// components/themes/index.ts
//
// Maps a theme ID to a Scene component.
//
// Themes marked `popular: true` get bespoke scene components for richer
// visuals. Every other theme falls back to the generic ThemeScene which
// reads from registry config (colors, floating emojis) — already gorgeous.

import type { FunctionComponent } from 'react'
import type { ThemeConfig } from '@/types'

import { ThemeScene, ConfettiBurst } from './ThemeScene'
import { PeppaPigScene } from './PeppaPig'
import { BlueyScene } from './Bluey'
import { DinosaurScene } from './Dinosaur'
import { UnicornScene } from './Unicorn'
import { SuperheroScene } from './Superhero'
import { PrincessScene } from './Princess'
import { PawPatrolScene } from './PawPatrol'
import { SpaceScene } from './Space'
import { MermaidScene } from './Mermaid'
import { MickeyScene } from './Mickey'
import { FirstBirthdayScene } from './FirstBirthday'

export type ThemeSceneComponent = FunctionComponent<{ theme: ThemeConfig }>

const SCENES: Record<string, ThemeSceneComponent> = {
  'peppa-pig': PeppaPigScene,
  bluey: BlueyScene,
  dinosaur: DinosaurScene,
  unicorn: UnicornScene,
  superhero: SuperheroScene,
  princess: PrincessScene,
  'paw-patrol': PawPatrolScene,
  space: SpaceScene,
  mermaid: MermaidScene,
  mickey: MickeyScene,
  'first-birthday': FirstBirthdayScene,
}

/**
 * Returns the scene component for a theme. Themes without a bespoke component
 * fall back to the generic ThemeScene, which already reads colors + emojis
 * from the registry and looks great.
 */
export function getSceneComponent(themeId: string): ThemeSceneComponent {
  return SCENES[themeId] || (ThemeScene as ThemeSceneComponent)
}

export { ThemeScene, ConfettiBurst }
