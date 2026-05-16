'use client'

/**
 * SuccessScreen
 *
 * Post-RSVP celebration (yes) or gentle consolation (no).
 * Fully theme-aware: physics, particle count/color, character entrance,
 * and all copy come from the Theme Runtime — nothing is hardcoded.
 *
 * YesScreen:  Confetti burst + theme emoji entrance + personality copy
 * NoScreen:   Gentle teardrop rain + sad emoji + neutral consolation copy
 *             (NoScreen stays theme-neutral — sad should feel universal)
 */

import { motion } from 'framer-motion'
import { useMemo } from 'react'
import type { ThemeConfig } from '@/types'
import { resolveTheme, confettiCountToNumber } from '@/lib/theme'

interface SuccessScreenProps {
  theme: ThemeConfig
  guestName: string
  childName: string
  attending: boolean
}

export function SuccessScreen(props: SuccessScreenProps) {
  if (props.attending) {
    return <YesScreen {...props} />
  }
  return <NoScreen {...props} />
}

// ── YES SCREEN ──────────────────────────────────────────────────────────────

interface Particle {
  id: number
  color: string
  angle: number
  distance: number
  size: number
  isStar: boolean
  delay: number
  spin: number
  duration: number
}

function makeParticles(count: number, colors: string[]): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    angle: Math.random() * 360,
    distance: 120 + Math.random() * 200,
    size: 7 + Math.floor(Math.random() * 9),
    isStar: i % 5 === 0,
    delay: i * 0.025 + Math.random() * 0.05,
    spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360),
    duration: 1.2 + Math.random() * 0.6,
  }))
}

function ConfettiParticle({ p, gravity }: { p: Particle; gravity: number }) {
  const rad = (p.angle * Math.PI) / 180
  const tx = Math.cos(rad) * p.distance
  const ty = Math.sin(rad) * p.distance + gravity * 30

  return (
    <motion.div
      initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
      animate={{
        x: tx,
        y: ty,
        scale: [0, 1.4, 1, 0.6, 0],
        opacity: [0, 1, 1, 0.8, 0],
        rotate: p.spin,
      }}
      transition={{
        duration: p.duration,
        delay: p.delay,
        ease: [0.22, 0.68, 0, 1.1],
        opacity: { times: [0, 0.1, 0.45, 0.75, 1], duration: p.duration, delay: p.delay },
        scale: { times: [0, 0.15, 0.4, 0.7, 1], duration: p.duration, delay: p.delay },
      }}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: p.isStar ? 'auto' : p.size,
        height: p.isStar ? 'auto' : p.size,
        marginTop: -p.size / 2,
        marginLeft: -p.size / 2,
        borderRadius: p.isStar ? 0 : '50%',
        background: p.isStar ? 'transparent' : p.color,
        color: p.color,
        fontSize: p.isStar ? p.size + 6 : 0,
        lineHeight: 1,
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {p.isStar ? '★' : null}
    </motion.div>
  )
}

function YesScreen({ theme, guestName, childName }: SuccessScreenProps) {
  // Resolve full theme runtime to get physics + personality
  const runtime = useMemo(() => resolveTheme(theme.id), [theme.id])
  const { motion: preset, personality, motionConfig } = runtime

  // Particle colors: use theme-specific palette, fallback to scene confetti colors
  const particleColors = motionConfig.particleColors ?? theme.scene.confettiColors
  const particleCount = confettiCountToNumber(motionConfig.confettiCount)
  const particles = useMemo(
    () => makeParticles(particleCount, particleColors),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme.id, particleCount]
  )

  // Character entrance from the motion preset
  const { scaleKeyframes, rotateKeyframes, yKeyframes } = preset.character

  // Spring for the title — use the theme's spring physics
  const titleSpring = {
    type: 'spring' as const,
    stiffness: preset.spring.stiffness * 0.4,
    damping: preset.spring.damping + 6,
    delay: preset.duration.normal,
  }

  // Copy from personality — fall back to theme.copy for unknown edge cases
  const headline = personality.yesReaction.headline
  const subline = personality.yesReaction.subline
    .replace('{guestName}', guestName)
    .replace('{childName}', childName)
  const confirmLine = personality.yesReaction.confirmLine

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: preset.duration.fast }}
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center relative overflow-hidden"
      style={{ backgroundColor: theme.colors.background }}
    >
      {/* Floating background emojis — ambient speed from preset */}
      {theme.scene.floatingEmojis.map((emoji, i) => {
        const floatDuration = preset.ambient.floatSpeed === 'slow'
          ? 7 + i * 0.5
          : preset.ambient.floatSpeed === 'fast'
          ? 3 + i * 0.3
          : 5 + i * 0.5

        return (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: preset.ambient.opacity, y: [20, -10, 20] }}
            transition={{
              delay: preset.duration.slow + i * 0.2,
              duration: floatDuration,
              repeat: Infinity,
              ease: preset.ambient.floatPath === 'linear' ? 'linear' : 'easeInOut',
            }}
            className="absolute text-4xl pointer-events-none select-none"
            style={{
              left: `${(i * 23 + 5) % 88}%`,
              top: `${(i * 37 + 10) % 82}%`,
            }}
          >
            {emoji}
          </motion.span>
        )
      })}

      {/* Confetti burst origin */}
      <div className="relative" style={{ zIndex: 10 }}>
        {particles.map((p) => (
          <ConfettiParticle key={p.id} p={p} gravity={preset.particles.gravity} />
        ))}

        {/* Theme emoji — entrance keyframes from character config */}
        <motion.div
          initial={{
            scale: scaleKeyframes[0] ?? 0,
            rotate: rotateKeyframes[0] ?? -15,
            y: yKeyframes[0] ?? 0,
          }}
          animate={{
            scale: scaleKeyframes.length > 1 ? scaleKeyframes : [0, 1.5, 0.9, 1.15, 1],
            rotate: rotateKeyframes.length > 1 ? rotateKeyframes : [-15, 10, -5, 3, 0],
            y: yKeyframes.length > 1 ? yKeyframes : [0, 0, 0, 0],
          }}
          transition={{ duration: preset.duration.enter, type: 'tween' }}
          style={{
            fontSize: '6rem',
            lineHeight: 1,
            marginBottom: '1.25rem',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {theme.emoji}
        </motion.div>
      </div>

      {/* Expanding ring pulse — color matches theme primary */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0.6 }}
        animate={{ scale: 2.5, opacity: 0 }}
        transition={{ delay: preset.duration.instant, duration: preset.duration.normal, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 80,
          height: 80,
          borderRadius: '50%',
          border: `4px solid ${theme.colors.primary}`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Headline — theme personality */}
      <motion.h1
        initial={{ opacity: 0, y: 32, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={titleSpring}
        className="font-extrabold text-3xl md:text-4xl mb-3"
        style={{
          color: theme.colors.primary,
          fontFamily: "'Fredoka', sans-serif",
          zIndex: 2,
          position: 'relative',
        }}
      >
        {headline}
      </motion.h1>

      {/* Sub-line — personality, interpolated */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: preset.duration.normal + preset.duration.fast,
          duration: preset.duration.normal,
          ease: 'easeOut',
        }}
        className="text-lg mb-8 max-w-xs leading-relaxed"
        style={{
          color: theme.colors.text,
          fontFamily: "'Nunito', sans-serif",
          zIndex: 2,
          position: 'relative',
        }}
      >
        {subline}
      </motion.p>

      {/* Confirmation pill */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          delay: preset.duration.normal * 2,
          type: 'spring',
          stiffness: preset.spring.stiffness * 0.35,
          damping: preset.spring.damping + 8,
        }}
        className="rounded-2xl px-6 py-4 text-sm font-semibold"
        style={{
          backgroundColor: theme.colors.cardBg,
          color: theme.colors.text,
          fontFamily: "'Nunito Sans', sans-serif",
          border: `2px solid ${theme.colors.primary}30`,
          boxShadow: `0 4px 20px ${theme.colors.primary}20`,
          zIndex: 2,
          position: 'relative',
        }}
      >
        {confirmLine}
      </motion.div>
    </motion.div>
  )
}

// ── NO SCREEN ───────────────────────────────────────────────────────────────
// Stays theme-neutral — sadness and consolation feel universal.
// The teardrop rain and gentle emoji droop are the same for every theme.

const TEARDROPS = [
  { delay: 0.8, x: '12%' },
  { delay: 1.6, x: '28%' },
  { delay: 2.3, x: '55%' },
  { delay: 0.4, x: '72%' },
  { delay: 3.1, x: '88%' },
  { delay: 1.2, x: '42%' },
]

function Teardrop({ delay, x }: { delay: number; x: string }) {
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: '110vh', opacity: [0, 0.5, 0.5, 0] }}
      transition={{
        duration: 4 + Math.random() * 3,
        delay,
        repeat: Infinity,
        ease: 'easeIn',
        opacity: { times: [0, 0.1, 0.8, 1] },
      }}
      style={{
        position: 'absolute',
        left: x,
        top: 0,
        fontSize: '1.2rem',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {'💧'}
    </motion.div>
  )
}

function NoScreen({ theme, guestName, childName }: SuccessScreenProps) {
  const runtime = useMemo(() => resolveTheme(theme.id), [theme.id])
  const { personality } = runtime

  const headline = personality.noReaction.headline
  const subline = personality.noReaction.subline
    .replace('{guestName}', guestName)
    .replace('{childName}', childName)
  const confirmLine = personality.noReaction.confirmLine

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center relative overflow-hidden"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      {/* Falling teardrops */}
      {TEARDROPS.map((t, i) => (
        <Teardrop key={i} delay={t.delay} x={t.x} />
      ))}

      {/* Sad emoji — droops in from above */}
      <motion.div
        initial={{ y: -60, scale: 1.3, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.9, type: 'spring', stiffness: 120, damping: 18 }}
        style={{ fontSize: '6rem', lineHeight: 1, marginBottom: '1.25rem', position: 'relative', zIndex: 1 }}
      >
        {'😢'}
      </motion.div>

      {/* Headline — personality (guestName appended) */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7, ease: 'easeOut' }}
        className="font-extrabold text-3xl md:text-4xl mb-3"
        style={{ color: '#475569', fontFamily: "'Fredoka', sans-serif", zIndex: 2, position: 'relative' }}
      >
        {headline}{' '}{guestName}!
      </motion.h1>

      {/* Sub-line */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6, ease: 'easeOut' }}
        className="text-lg mb-8 max-w-xs leading-relaxed"
        style={{ color: '#64748b', fontFamily: "'Nunito', sans-serif", zIndex: 2, position: 'relative' }}
      >
        {subline}
      </motion.p>

      {/* Confirmation card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5, ease: 'easeOut' }}
        className="rounded-2xl px-6 py-4 text-sm font-semibold"
        style={{
          backgroundColor: '#fff',
          color: '#64748b',
          fontFamily: "'Nunito Sans', sans-serif",
          border: '1.5px solid #E2E8F0',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          zIndex: 2,
          position: 'relative',
        }}
      >
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ delay: 1.8, duration: 1.2, repeat: Infinity, repeatDelay: 2 }}
          style={{ display: 'inline-block' }}
        >
          {'💛'}
        </motion.span>{' '}
        {confirmLine}
      </motion.div>

      {/* Floating background emojis */}
      {['😔', '💙', '🌧️'].map((emoji, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.15, 0.15, 0], y: [0, -30, -60] }}
          transition={{ delay: 2 + i * 1.2, duration: 5, repeat: Infinity, repeatDelay: 3 }}
          className="absolute text-3xl pointer-events-none select-none"
          style={{ left: `${20 + i * 28}%`, bottom: '10%' }}
        >
          {emoji}
        </motion.span>
      ))}
    </motion.div>
  )
}
