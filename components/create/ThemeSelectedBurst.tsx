'use client'

/**
 * ThemeSelectedBurst
 *
 * The celebration overlay that fires when a user picks a theme.
 * Fully theme-aware: particle colors, spring physics, emoji entrance,
 * exclamation text, and particle count all come from the Theme Runtime.
 *
 * Each theme feels genuinely different:
 *   - Dinosaur: heavy stomp entry, earth-tone particles, "ROAAAAAR!"
 *   - Peppa Pig: squishy rubber-band, pink particles, "Oink Oink!"
 *   - Space: orbital slow drift, nebula particles, rocket launch line
 *   - etc.
 */

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useMemo } from 'react'
import { resolveTheme, confettiCountToNumber } from '@/lib/theme'

interface Particle {
  id: number
  color: string
  angle: number
  distance: number
  size: number
  isStar: boolean
  delay: number
  rotationEnd: number
}

function generateParticles(count: number, colors: string[]): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    angle: Math.random() * 360,
    distance: 90 + Math.random() * 110,
    size: 8 + Math.floor(Math.random() * 8),
    isStar: i % 4 === 0,
    delay: i * 0.025 + Math.random() * 0.04,
    rotationEnd: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 270),
  }))
}

interface ConfettiParticleProps {
  particle: Particle
  preset: ReturnType<typeof resolveTheme>['motion']
}

function ConfettiParticle({ particle, preset }: ConfettiParticleProps) {
  const radians = (particle.angle * Math.PI) / 180
  const x = Math.cos(radians) * particle.distance
  const y = Math.sin(radians) * particle.distance

  // Particle speed and gravity come from the motion preset
  const distanceMult = preset.particles.speed
  const gravityOffset = preset.particles.gravity * 40

  return (
    <motion.div
      initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
      animate={{
        x: x * distanceMult,
        y: y * distanceMult + gravityOffset,
        scale: [0, 1.3, 1, 0.8, 0],
        opacity: [0, 1, 1, 1, 0],
        rotate: particle.rotationEnd,
      }}
      transition={{
        duration: preset.particles.lifetime,
        delay: particle.delay,
        ease: [0.22, 0.68, 0, 1.2],
        opacity: {
          duration: preset.particles.lifetime,
          delay: particle.delay,
          times: [0, 0.1, 0.4, 0.7, 1],
        },
        scale: {
          duration: preset.particles.lifetime,
          delay: particle.delay,
          times: [0, 0.15, 0.4, 0.7, 1],
        },
      }}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: particle.isStar ? 'auto' : particle.size,
        height: particle.isStar ? 'auto' : particle.size,
        marginTop: particle.isStar ? 0 : -particle.size / 2,
        marginLeft: particle.isStar ? 0 : -particle.size / 2,
        borderRadius: particle.isStar ? 0 : '50%',
        backgroundColor: particle.isStar ? 'transparent' : particle.color,
        color: particle.color,
        fontSize: particle.isStar ? particle.size + 4 : undefined,
        lineHeight: particle.isStar ? 1 : undefined,
        transformOrigin: 'center center',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {particle.isStar ? '★' : null}
    </motion.div>
  )
}

interface ThemeSelectedBurstProps {
  themeId: string
  emoji: string
  name: string
  onDone?: () => void
}

export function ThemeSelectedBurst({ themeId, emoji, name, onDone }: ThemeSelectedBurstProps) {
  const calledDone = useRef(false)

  // Resolve the full theme runtime — motion physics + personality
  const runtime = useMemo(() => resolveTheme(themeId), [themeId])
  const { motion: preset, personality, motionConfig } = runtime

  // Particle color palette: use theme-specific colors, fallback to scene confetti colors
  const particleColors = motionConfig.particleColors ?? runtime.scene.confettiColors
  const particleCount = confettiCountToNumber(motionConfig.confettiCount)

  // Stable particle array — regenerated only when the theme or count changes
  const particles = useMemo(
    () => generateParticles(particleCount, particleColors),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [themeId, particleCount]
  )

  // Auto-dismiss after the animation completes
  // Duration is tied to particle lifetime so the overlay exits after the last particle fades
  const dismissMs = Math.ceil(preset.particles.lifetime * 1000) + 300
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!calledDone.current) {
        calledDone.current = true
        onDone?.()
      }
    }, dismissMs)
    return () => clearTimeout(timer)
  }, [dismissMs, onDone])

  // Character entrance keyframes from the motion preset
  const { scaleKeyframes, rotateKeyframes } = preset.character

  // Spring config for the center card (use the theme's spring but loosen it slightly
  // so the card feels like it belongs to the theme without being too extreme)
  const cardSpring = {
    type: 'spring' as const,
    stiffness: Math.min(preset.spring.stiffness * 0.5, 420),
    damping: preset.spring.damping + 4,
    mass: preset.spring.mass * 0.6,
  }

  return (
    <motion.div
      key="burst-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: preset.duration.fast }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        backgroundColor: 'rgba(0,0,0,0.55)',
      }}
    >
      {/* Confetti origin */}
      <div style={{ position: 'relative' }}>
        {particles.map((p) => (
          <ConfettiParticle key={p.id} particle={p} preset={preset} />
        ))}

        {/* Center card — spring physics from theme */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: -10 }}
          transition={cardSpring}
          style={{
            position: 'relative',
            zIndex: 1,
            backgroundColor: '#ffffff',
            borderRadius: '1.5rem',
            padding: '2rem 2.5rem',
            width: 320,
            textAlign: 'center',
            boxShadow: '0 25px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        >
          {/* Big emoji — entrance keyframes from the theme's character config */}
          <motion.div
            initial={{ scale: 0, rotate: rotateKeyframes[0] ?? -15 }}
            animate={{
              scale: scaleKeyframes.length > 0 ? scaleKeyframes : [0, 1.35, 0.92, 1.08, 1],
              rotate: rotateKeyframes.length > 0 ? rotateKeyframes : [-15, 10, -5, 3, 0],
            }}
            transition={{
              duration: preset.duration.enter,
              type: 'tween',
            }}
            style={{ fontSize: '5rem', lineHeight: 1, marginBottom: '0.75rem' }}
          >
            {emoji}
          </motion.div>

          {/* Per-theme exclamation line from personality */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: preset.duration.fast, duration: preset.duration.fast, ease: 'easeOut' }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700,
              fontSize: '1.35rem',
              color: '#1e1b4b',
              lineHeight: 1.25,
              marginBottom: '0.4rem',
            }}
          >
            {personality.selectionExclamation}
          </motion.p>

          {/* Theme name confirmation */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: preset.duration.normal * 0.6, duration: preset.duration.fast, ease: 'easeOut' }}
            style={{
              fontSize: '0.9rem',
              color: '#64748b',
              fontFamily: "'DM Sans', sans-serif",
              marginTop: 0,
            }}
          >
            You picked{' '}
            <span style={{ color: runtime.colors.primary, fontWeight: 600 }}>{name}</span>!
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  )
}
