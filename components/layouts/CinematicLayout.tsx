'use client'

import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import type { Party, ThemeConfig } from '@/types'
import { RSVPForm } from '@/components/invite/RSVPForm'
import { SuccessScreen } from '@/components/invite/SuccessScreen'
import { getCharacter } from '@/components/themes/characters'
import { formatPartyDate } from '@/lib/utils'
import { resolveTheme } from '@/lib/theme'
import type { MotionPreset } from '@/lib/theme'

interface Props {
  party: Party
  theme: ThemeConfig
}

function ordinal(n: number) {
  if (n === 1) return '1st'
  if (n === 2) return '2nd'
  if (n === 3) return '3rd'
  return `${n}th`
}

export function CinematicLayout({ party, theme }: Props) {
  const [rsvpDone, setRsvpDone] = useState(false)
  const [guestName, setGuestName] = useState('')
  const [attending, setAttending] = useState(false)

  const runtime = useMemo(() => resolveTheme(party.theme), [party.theme])

  function handleSuccess(name: string, att: boolean) {
    setGuestName(name)
    setAttending(att)
    setRsvpDone(true)
  }

  if (rsvpDone) {
    return (
      <SuccessScreen
        theme={theme}
        guestName={guestName}
        childName={party.child_name}
        attending={attending}
      />
    )
  }

  const age = party.age ? Number(party.age) : null
  const CharacterSVG = getCharacter(party.theme)

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: `${party.child_name}'s Birthday Party!`, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center relative overflow-x-hidden"
      style={{ backgroundColor: theme.colors.cardBg, fontFamily: "'Quicksand', 'Nunito Sans', sans-serif" }}
    >
      {/* Floating emoji particles — speed from theme preset */}
      <FloatingParticles theme={theme} preset={runtime.motion} />

      {/* ── Fixed top bar ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 h-14 shadow-md"
        style={{ backgroundColor: theme.colors.primary }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{theme.emoji}</span>
          <span
            className="font-extrabold text-sm tracking-wide text-white truncate max-w-[200px]"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {party.child_name}&apos;s {age ? `${ordinal(age)} ` : ''}Birthday
          </span>
        </div>
        <button
          onClick={handleShare}
          className="text-white/80 hover:text-white transition-colors p-1"
          aria-label="Share invite"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
        </button>
      </header>

      {/* ── Phone card ── */}
      <div className="relative z-10 w-full max-w-[420px] px-4 pt-20 pb-10">
        <div
          className="rounded-[24px] overflow-hidden"
          style={{
            backgroundColor: '#fff',
            boxShadow: `0 8px 20px ${theme.colors.primary}14, 0 2px 8px rgba(0,0,0,0.06)`,
          }}
        >
          {/* ── Header ── */}
          <div
            className="relative pt-8 pb-0 px-6 text-center"
            style={{ backgroundColor: theme.colors.primary }}
          >
            {/* Character — motion driven by theme preset */}
            <CharacterFloat preset={runtime.motion}>
              {CharacterSVG ? (
                <CharacterSVG />
              ) : (
                <span className="text-[7rem] leading-none block">{theme.emoji}</span>
              )}
            </CharacterFloat>

            {/* "You're invited to" label */}
            <p
              className="text-[0.6rem] font-extrabold tracking-[0.25em] uppercase mb-2"
              style={{ color: 'rgba(255,255,255,0.8)', fontFamily: "'Quicksand', sans-serif" }}
            >
              ✦ You&apos;re Invited To ✦
            </p>

            {/* Party title */}
            <h1
              className="font-extrabold leading-tight mb-1 text-white"
              style={{
                fontSize: 'clamp(1.45rem, 6vw, 2rem)',
                textShadow: '0 2px 8px rgba(0,0,0,0.15)',
                fontFamily: "'Quicksand', sans-serif",
              }}
            >
              {party.child_name}&apos;s{' '}
              {age ? `${ordinal(age)} ` : ''}Birthday Party!
            </h1>

            {/* Subtitle */}
            <p
              className="text-sm font-bold mb-5"
              style={{ color: 'rgba(255,255,255,0.85)', fontFamily: "'Nunito Sans', sans-serif" }}
            >
              {party.child_name} is turning {age ?? '?'}! {theme.emoji}
            </p>

            {/* Wave divider — smoother Stitch-style curve */}
            <svg
              viewBox="0 0 500 50"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full block"
              preserveAspectRatio="none"
              style={{ height: 40, marginBottom: -1 }}
            >
              <path
                d="M0.00,24.98 C124.99,75.00 291.00,-24.98 500.00,24.98 L500.00,50.00 L0.00,50.00 Z"
                fill="white"
              />
            </svg>
          </div>

          {/* ── Body ── */}
          <div className="px-5 pt-5 pb-6 space-y-4">

            {/* Pill detail chips — Stitch style */}
            <div className="grid grid-cols-2 gap-2.5">
              <PillChip
                emoji="📅"
                label="WHEN"
                value={formatPartyDate(party.date)}
                primary={theme.colors.primary}
              />
              <PillChip
                emoji="⏰"
                label="TIME"
                value={party.time}
                primary={theme.colors.primary}
              />
              <div className="col-span-2">
                <PillChip
                  emoji="📍"
                  label="WHERE"
                  value={party.location}
                  primary={theme.colors.primary}
                  wide
                />
              </div>
            </div>

            {/* Host message */}
            {party.message && (
              <div
                className="rounded-2xl px-4 py-3 text-sm leading-relaxed border-2 border-dashed text-center font-semibold"
                style={{
                  backgroundColor: theme.colors.primary + '0d',
                  borderColor: theme.colors.primary + '40',
                  color: theme.colors.primary,
                  fontFamily: "'Quicksand', sans-serif",
                }}
              >
                {party.message}
              </div>
            )}

            {/* RSVP form */}
            <RSVPForm
              theme={theme}
              partyId={party.id}
              childName={party.child_name}
              onSuccess={handleSuccess}
            />
          </div>

        </div>
      </div>
    </div>
  )
}

/* ── Pill Chip (Stitch-inspired) ── */
function PillChip({
  emoji, label, value, primary, wide = false,
}: {
  emoji: string
  label: string
  value: string
  primary: string
  wide?: boolean
}) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl`}
      style={{
        backgroundColor: primary + '12',
        border: `1.5px solid ${primary}30`,
      }}
    >
      <span className="text-xl flex-shrink-0">{emoji}</span>
      <div className="flex flex-col min-w-0">
        <span
          className="text-[0.55rem] font-extrabold uppercase tracking-widest leading-none mb-0.5"
          style={{ color: primary, fontFamily: "'Quicksand', sans-serif" }}
        >
          {label}
        </span>
        <span
          className="text-sm font-bold text-slate-700 leading-snug"
          style={{ fontFamily: "'Nunito Sans', sans-serif" }}
        >
          {value}
        </span>
      </div>
    </div>
  )
}

// ── CharacterFloat ──────────────────────────────────────────────────────────
// Each preset name maps to a visually DISTINCT animation pattern.
// The motion style is immediately obvious — not just faster/slower floating.

type CharacterAnim = {
  animate: Record<string, number[]>
  transition: {
    duration: number
    ease: string | number[]
    repeat: number
    repeatType: 'loop' | 'reverse' | 'mirror'
    times?: number[]
  }
}

function buildCharacterAnim(preset: MotionPreset): CharacterAnim {
  switch (preset.name) {

    // STOMP — Dinosaur / Pirate / Construction
    // Heavy lift, then SLAM down hard. Squish on impact. Like a T-Rex footstep.
    case 'stomp':
      return {
        animate: {
          y:      [0, -28, -30, 4, -6, 0],
          scaleY: [1,  1.1,  1.1, 0.78, 1.05, 1],
          scaleX: [1,  0.93, 0.93, 1.18, 0.96, 1],
          rotate: [0,  2,    2,   -1,   1,    0],
        },
        transition: { duration: 1.6, ease: 'easeIn', repeat: Infinity, repeatType: 'loop', times: [0, 0.3, 0.45, 0.6, 0.8, 1] },
      }

    // SQUISHY — Peppa Pig / Puppy
    // Rubber-band overshoot. Squishes wide on landing, tall on rising.
    // The body visibly deforms — pure cartoon physics.
    case 'squishy':
      return {
        animate: {
          y:      [0, -24, -26, -10, 2, 0],
          scaleX: [1,  0.88, 0.86, 1.14, 0.96, 1],
          scaleY: [1,  1.14, 1.16, 0.84, 1.04, 1],
          rotate: [-3, 3,   4,   -2,  1,   0],
        },
        transition: { duration: 1.1, ease: [0.36, 0, 0.66, 1.4], repeat: Infinity, repeatType: 'loop', times: [0, 0.35, 0.45, 0.65, 0.85, 1] },
      }

    // DRIFT — Unicorn / Woodland / Tropical / Ocean / Fairy Forest
    // Ultra-slow side-to-side sway. Barely touches ground. Weightless.
    case 'drift':
      return {
        animate: {
          y:      [0, -6, -12, -6, 0],
          rotate: [-5, -2, 0,  2,  5],
          scaleY: [1,  1.02, 1.04, 1.02, 1],
        },
        transition: { duration: 6, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' },
      }

    // ORBITAL — Space
    // Slow continuous rotation + lazy Y drift. Like floating in zero gravity.
    case 'orbital':
      return {
        animate: {
          y:      [0, -8, -14, -8, 0],
          rotate: [-8, -4, 0,  4,  8],
          scale:  [1,  1.03, 1.05, 1.03, 1],
        },
        transition: { duration: 5, ease: 'linear', repeat: Infinity, repeatType: 'mirror' },
      }

    // SNAPPY — Superhero / Pokemon / Gaming
    // Quick BURST upward then snaps back instantly. Confident. No wobble.
    case 'snappy':
      return {
        animate: {
          y:      [0, -22, -24, 0, 2, 0],
          scaleY: [1,  1.08, 1.1, 0.95, 1, 1],
          rotate: [0,  -3,  -4,  1,  0, 0],
        },
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatType: 'loop', times: [0, 0.2, 0.3, 0.6, 0.8, 1] },
      }

    // REGAL — Princess / Mermaid
    // Graceful slow curtsy-like sway. Side lean, no vertical bounce.
    // Dignified — the character breathes, doesn't jump.
    case 'regal':
      return {
        animate: {
          y:      [0, -4, -8, -4, 0],
          rotate: [-3, -1, 0,  1,  3],
          scaleX: [1,  1.02, 1.03, 1.02, 1],
        },
        transition: { duration: 5, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' },
      }

    // WILD — Safari / Farm / Paw Patrol / Bluey
    // Chaotic energetic bounce with big rotation swings. Like an excited animal.
    case 'wild':
      return {
        animate: {
          y:      [0, -20, -5, -26, -8, 0],
          rotate: [0,  -8, 4,  10, -3, 0],
          scaleX: [1,  0.92, 1.04, 0.9, 1.03, 1],
          scaleY: [1,  1.1,  0.96, 1.12, 0.97, 1],
        },
        transition: { duration: 1.4, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop', times: [0, 0.2, 0.4, 0.65, 0.85, 1] },
      }

    // SPARKLE — Rainbow / Carnival / First Birthday / Mickey / Glow Party
    // Happy spinning twirl with a bounce. Joyful rotation.
    case 'sparkle':
      return {
        animate: {
          y:      [0, -14, -16, -14, 0],
          rotate: [-8, -4, 0,   4,  8],
          scale:  [1,  1.08, 1.1, 1.08, 1],
        },
        transition: { duration: 2.2, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' },
      }

    // TACTICAL — Ninja / Racing / Science
    // Near-static. Tiny controlled vibration. Barely moves.
    // Racing: rapid side-to-side engine shake. Ninja: disciplined stillness.
    case 'tactical':
      return {
        animate: {
          x:      [0, -3, 3, -2, 2, 0],
          y:      [0, -2, -1, -3, -1, 0],
          rotate: [0, -1, 1, -0.5, 0.5, 0],
        },
        transition: { duration: 0.5, ease: 'linear', repeat: Infinity, repeatType: 'loop', times: [0, 0.2, 0.4, 0.6, 0.8, 1] },
      }

    default:
      return {
        animate: { y: [0, -12, 0] },
        transition: { duration: 3.5, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' },
      }
  }
}

function CharacterFloat({ preset, children }: { preset: MotionPreset; children: React.ReactNode }) {
  const { animate, transition } = buildCharacterAnim(preset)

  return (
    <motion.div
      className="inline-block mb-2 select-none"
      style={{ filter: 'drop-shadow(0 12px 28px rgba(0,0,0,0.25))' }}
      animate={animate}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}

// ── Floating emoji particles ─────────────────────────────────────────────────
function FloatingParticles({ theme, preset }: { theme: ThemeConfig; preset: MotionPreset }) {
  const emojis = theme.scene.floatingEmojis
  // Drift speed comes from the preset's ambient config
  const baseDuration = preset.ambient.floatSpeed === 'slow' ? 18
    : preset.ambient.floatSpeed === 'fast' ? 9
    : 13

  const particles = Array.from({ length: 14 }, (_, i) => ({
    emoji: emojis[i % emojis.length],
    left: `${((i * 7.3) % 95) + 1}%`,
    duration: `${baseDuration + ((i * 2.9) % 9)}s`,
    delay: `${(i * 1.4) % 12}s`,
    size: `${1.0 + ((i * 0.17) % 0.9)}rem`,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 select-none"
          style={{
            left: p.left,
            fontSize: p.size,
            animation: `particleDrift ${p.duration} ${p.delay} linear infinite`,
            opacity: 0,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  )
}
