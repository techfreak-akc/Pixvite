/**
 * Motion Vocabulary System
 *
 * Named presets that describe how a theme *feels*, not just how it looks.
 * Themes reference a preset by name. Components read the preset to drive
 * Framer Motion values — no magic numbers live in components.
 *
 * Add a new preset here to create a new animation personality.
 * Themes compose presets; they never define raw animation values directly.
 */

export type MotionPresetName =
  | 'stomp'    // Dinosaur: heavy, impactful, ground-shaking
  | 'squishy'  // Peppa Pig: rubber-band, puddle-like, bouncy chaos
  | 'drift'    // Unicorn / Frozen: dreamy, floaty, magical
  | 'orbital'  // Space: low-gravity, inertia, cinematic
  | 'snappy'   // Superhero: fast, powerful, confident
  | 'regal'    // Princess / Mermaid: graceful, elegant, slow reveal
  | 'wild'     // Safari / Animals: unpredictable, energetic
  | 'sparkle'  // Rainbow / Carnival: bright, bubbly, celebratory
  | 'tactical' // Ninja / Racing: precise, swift, controlled

export interface SpringTokens {
  stiffness: number
  damping: number
  mass: number
}

export interface DurationTokens {
  instant: number   // micro-feedback (0.1s range)
  fast: number      // quick transitions
  normal: number    // default interactions
  slow: number      // dramatic reveals
  enter: number     // character/scene entrance
  exit: number      // departure
}

export interface MotionPreset {
  name: MotionPresetName

  // Spring physics — controls how elements feel when they move
  spring: SpringTokens

  // Duration tokens in seconds
  duration: DurationTokens

  // Easing curve for non-spring animations
  ease: [number, number, number, number] | 'easeIn' | 'easeOut' | 'easeInOut' | 'linear'

  // Character entrance style drives the big emoji pop-in animation
  character: {
    entrance: 'stomp' | 'bounce' | 'float' | 'rocket' | 'spin' | 'drop' | 'slide'
    // Keyframe sequence: [initial, overshoot, settle, final]
    scaleKeyframes: number[]
    rotateKeyframes: number[]
    yKeyframes: number[]
    // Does the screen shake on landing?
    impactShake: boolean
    // Does the character squish on impact?
    squishOnLand: boolean
  }

  // Particle behavior for confetti/burst effects
  particles: {
    // How fast particles move outward (multiplier on distance)
    speed: number
    // Gravity: positive = fall down, negative = float up, 0 = drift
    gravity: number
    // How long particles survive (seconds)
    lifetime: number
    // Do particles spin aggressively?
    spin: boolean
    // Shape hint (components use this to choose particle shape)
    shape: 'circle' | 'star' | 'heart' | 'snowflake' | 'leaf' | 'bubble' | 'sparkle'
  }

  // Background ambient animation style
  ambient: {
    // Speed of floating background elements
    floatSpeed: 'slow' | 'normal' | 'fast'
    // Float path shape
    floatPath: 'linear' | 'sine' | 'orbit' | 'drift'
    // Opacity of background elements
    opacity: number
  }

  // Gallery photo transition style
  gallery: {
    transition: 'slide' | 'zoom' | 'fade' | 'flip'
    stagger: number  // delay between grid items appearing (seconds)
    lightboxEnter: 'zoom' | 'slide-up' | 'fade' | 'warp'
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// PRESET DEFINITIONS
// ─────────────────────────────────────────────────────────────────────────────

export const MOTION_PRESETS: Record<MotionPresetName, MotionPreset> = {

  // ── STOMP ─────────────────────────────────────────────────────────────────
  // Dinosaur feel: heavy mass, overshoots hard, impacts with force.
  // High stiffness = fast snap. Low damping = bouncy recoil.
  stomp: {
    name: 'stomp',
    spring: { stiffness: 700, damping: 14, mass: 1.8 },
    duration: { instant: 0.08, fast: 0.18, normal: 0.4, slow: 0.9, enter: 0.65, exit: 0.2 },
    ease: [0.34, 1.56, 0.64, 1],
    character: {
      entrance: 'stomp',
      scaleKeyframes: [0, 1.6, 0.8, 1.12, 0.95, 1],
      rotateKeyframes: [-8, 5, -3, 2, 0],
      yKeyframes: [80, -15, 6, -2, 0],
      impactShake: true,
      squishOnLand: true,
    },
    particles: {
      speed: 1.4,
      gravity: 0.6,
      lifetime: 1.4,
      spin: true,
      shape: 'circle',
    },
    ambient: {
      floatSpeed: 'normal',
      floatPath: 'sine',
      opacity: 0.25,
    },
    gallery: {
      transition: 'slide',
      stagger: 0.04,
      lightboxEnter: 'zoom',
    },
  },

  // ── SQUISHY ───────────────────────────────────────────────────────────────
  // Peppa Pig feel: rubber-band physics, overshoot in both axes,
  // squash-and-stretch like a cartoon. Low damping = lots of wobble.
  squishy: {
    name: 'squishy',
    spring: { stiffness: 380, damping: 7, mass: 0.7 },
    duration: { instant: 0.1, fast: 0.2, normal: 0.5, slow: 0.85, enter: 0.7, exit: 0.22 },
    ease: [0.68, -0.55, 0.265, 1.55],
    character: {
      entrance: 'bounce',
      scaleKeyframes: [0, 1.3, 0.75, 1.15, 0.92, 1.04, 1],
      rotateKeyframes: [-12, 8, -5, 3, -1, 0],
      yKeyframes: [0, -20, 5, -8, 2, 0],
      impactShake: false,
      squishOnLand: true,
    },
    particles: {
      speed: 1.1,
      gravity: -0.2,
      lifetime: 1.1,
      spin: false,
      shape: 'bubble',
    },
    ambient: {
      floatSpeed: 'fast',
      floatPath: 'sine',
      opacity: 0.3,
    },
    gallery: {
      transition: 'zoom',
      stagger: 0.05,
      lightboxEnter: 'zoom',
    },
  },

  // ── DRIFT ─────────────────────────────────────────────────────────────────
  // Unicorn / Frozen feel: low stiffness = slow, dreamy, weightless.
  // Elements float in like clouds, never rush, always elegant.
  drift: {
    name: 'drift',
    spring: { stiffness: 70, damping: 18, mass: 0.5 },
    duration: { instant: 0.15, fast: 0.35, normal: 0.8, slow: 1.4, enter: 1.1, exit: 0.7 },
    ease: [0.25, 0.46, 0.45, 0.94],
    character: {
      entrance: 'float',
      scaleKeyframes: [0.7, 1.05, 0.98, 1],
      rotateKeyframes: [10, -3, 1, 0],
      yKeyframes: [40, -8, 3, 0],
      impactShake: false,
      squishOnLand: false,
    },
    particles: {
      speed: 0.7,
      gravity: -0.8,
      lifetime: 1.8,
      spin: false,
      shape: 'sparkle',
    },
    ambient: {
      floatSpeed: 'slow',
      floatPath: 'sine',
      opacity: 0.2,
    },
    gallery: {
      transition: 'fade',
      stagger: 0.08,
      lightboxEnter: 'fade',
    },
  },

  // ── ORBITAL ───────────────────────────────────────────────────────────────
  // Space feel: things have inertia and momentum. Entries from far away,
  // slow deceleration. Rotational. Low gravity. Cinematic scale.
  orbital: {
    name: 'orbital',
    spring: { stiffness: 100, damping: 22, mass: 1.3 },
    duration: { instant: 0.12, fast: 0.28, normal: 0.65, slow: 1.2, enter: 1.0, exit: 0.5 },
    ease: [0.22, 1, 0.36, 1],
    character: {
      entrance: 'rocket',
      scaleKeyframes: [0, 0.6, 1.1, 0.97, 1],
      rotateKeyframes: [-360, -180, -20, 5, 0],
      yKeyframes: [120, 40, -10, 3, 0],
      impactShake: false,
      squishOnLand: false,
    },
    particles: {
      speed: 1.0,
      gravity: -0.1,
      lifetime: 2.0,
      spin: true,
      shape: 'star',
    },
    ambient: {
      floatSpeed: 'slow',
      floatPath: 'orbit',
      opacity: 0.15,
    },
    gallery: {
      transition: 'zoom',
      stagger: 0.06,
      lightboxEnter: 'warp',
    },
  },

  // ── SNAPPY ────────────────────────────────────────────────────────────────
  // Superhero feel: extremely fast entry, confident, no hesitation.
  // High stiffness + high damping = quick with almost no oscillation.
  snappy: {
    name: 'snappy',
    spring: { stiffness: 1200, damping: 40, mass: 0.6 },
    duration: { instant: 0.06, fast: 0.12, normal: 0.28, slow: 0.6, enter: 0.35, exit: 0.15 },
    ease: [0.16, 1, 0.3, 1],
    character: {
      entrance: 'slide',
      scaleKeyframes: [0.5, 1.08, 0.97, 1],
      rotateKeyframes: [0, 3, -1, 0],
      yKeyframes: [0, 0, 0, 0],
      impactShake: false,
      squishOnLand: false,
    },
    particles: {
      speed: 1.6,
      gravity: 0.2,
      lifetime: 0.9,
      spin: true,
      shape: 'star',
    },
    ambient: {
      floatSpeed: 'fast',
      floatPath: 'linear',
      opacity: 0.2,
    },
    gallery: {
      transition: 'slide',
      stagger: 0.025,
      lightboxEnter: 'slide-up',
    },
  },

  // ── REGAL ─────────────────────────────────────────────────────────────────
  // Princess / Mermaid feel: graceful, slow, dignified. Nothing rushes.
  // Medium stiffness, high damping = smooth, no oscillation.
  regal: {
    name: 'regal',
    spring: { stiffness: 160, damping: 28, mass: 0.9 },
    duration: { instant: 0.15, fast: 0.3, normal: 0.65, slow: 1.1, enter: 0.9, exit: 0.55 },
    ease: [0.4, 0, 0.2, 1],
    character: {
      entrance: 'drop',
      scaleKeyframes: [0.8, 1.06, 0.97, 1],
      rotateKeyframes: [-5, 2, -1, 0],
      yKeyframes: [-50, 5, -2, 0],
      impactShake: false,
      squishOnLand: false,
    },
    particles: {
      speed: 0.8,
      gravity: -0.4,
      lifetime: 2.2,
      spin: false,
      shape: 'heart',
    },
    ambient: {
      floatSpeed: 'slow',
      floatPath: 'sine',
      opacity: 0.18,
    },
    gallery: {
      transition: 'fade',
      stagger: 0.09,
      lightboxEnter: 'slide-up',
    },
  },

  // ── WILD ──────────────────────────────────────────────────────────────────
  // Safari / Animals feel: energetic, unpredictable, alive.
  wild: {
    name: 'wild',
    spring: { stiffness: 500, damping: 10, mass: 1.0 },
    duration: { instant: 0.09, fast: 0.18, normal: 0.42, slow: 0.9, enter: 0.6, exit: 0.2 },
    ease: [0.34, 1.56, 0.64, 1],
    character: {
      entrance: 'bounce',
      scaleKeyframes: [0, 1.4, 0.8, 1.1, 0.96, 1],
      rotateKeyframes: [15, -10, 6, -2, 0],
      yKeyframes: [0, -25, 8, -4, 0],
      impactShake: false,
      squishOnLand: true,
    },
    particles: {
      speed: 1.2,
      gravity: 0.3,
      lifetime: 1.2,
      spin: true,
      shape: 'leaf',
    },
    ambient: {
      floatSpeed: 'normal',
      floatPath: 'sine',
      opacity: 0.22,
    },
    gallery: {
      transition: 'zoom',
      stagger: 0.04,
      lightboxEnter: 'zoom',
    },
  },

  // ── SPARKLE ───────────────────────────────────────────────────────────────
  // Rainbow / Carnival: bright, celebratory, pure joy. Lots of particles.
  sparkle: {
    name: 'sparkle',
    spring: { stiffness: 320, damping: 12, mass: 0.7 },
    duration: { instant: 0.1, fast: 0.22, normal: 0.5, slow: 1.0, enter: 0.65, exit: 0.3 },
    ease: [0.34, 1.4, 0.64, 1],
    character: {
      entrance: 'spin',
      scaleKeyframes: [0, 1.25, 0.88, 1.08, 0.97, 1],
      rotateKeyframes: [-360, -180, -20, 5, 0],
      yKeyframes: [20, -10, 4, -1, 0],
      impactShake: false,
      squishOnLand: false,
    },
    particles: {
      speed: 1.0,
      gravity: -0.5,
      lifetime: 1.6,
      spin: false,
      shape: 'sparkle',
    },
    ambient: {
      floatSpeed: 'normal',
      floatPath: 'sine',
      opacity: 0.28,
    },
    gallery: {
      transition: 'fade',
      stagger: 0.05,
      lightboxEnter: 'zoom',
    },
  },

  // ── TACTICAL ──────────────────────────────────────────────────────────────
  // Ninja / Racing: precise, controlled, minimal movement.
  tactical: {
    name: 'tactical',
    spring: { stiffness: 900, damping: 35, mass: 0.8 },
    duration: { instant: 0.07, fast: 0.14, normal: 0.3, slow: 0.65, enter: 0.4, exit: 0.18 },
    ease: [0.16, 1, 0.3, 1],
    character: {
      entrance: 'slide',
      scaleKeyframes: [0.7, 1.04, 0.98, 1],
      rotateKeyframes: [0, 2, -1, 0],
      yKeyframes: [-30, 2, -1, 0],
      impactShake: false,
      squishOnLand: false,
    },
    particles: {
      speed: 1.8,
      gravity: 0.1,
      lifetime: 0.7,
      spin: true,
      shape: 'star',
    },
    ambient: {
      floatSpeed: 'fast',
      floatPath: 'linear',
      opacity: 0.15,
    },
    gallery: {
      transition: 'slide',
      stagger: 0.03,
      lightboxEnter: 'slide-up',
    },
  },
}

/** Get a motion preset by name, with stomp as fallback */
export function getMotionPreset(name: MotionPresetName): MotionPreset {
  return MOTION_PRESETS[name] ?? MOTION_PRESETS.stomp
}
