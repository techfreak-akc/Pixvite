'use client'

import { useRef, useCallback } from 'react'

const CARDS = [
  {
    emoji: '🦕',
    name: "Liam's Dino Party",
    date: 'Jul 19 · 3:00 PM',
    bg: 'linear-gradient(145deg, #16a34a 0%, #15803d 100%)',
    rsvpBg: '#15803d',
    left: 0,
    top: 60,
    zIndex: 1,
    rotY: -18,
    rotX: 7,
    translateZ: 0,
    animDuration: '5.5s',
    animDelay: '0s',
  },
  {
    emoji: '🦄',
    name: "Sophia's Unicorn Party",
    date: 'Aug 3 · 4:00 PM',
    bg: 'linear-gradient(145deg, #9333ea 0%, #7c3aed 100%)',
    rsvpBg: '#7c3aed',
    left: 70,
    top: 15,
    zIndex: 2,
    rotY: -4,
    rotX: 2,
    translateZ: 40,
    animDuration: '4s',
    animDelay: '0.8s',
  },
  {
    emoji: '🚀',
    name: "Noah's Space Party",
    date: 'Sep 14 · 5:00 PM',
    bg: 'linear-gradient(145deg, #1e40af 0%, #1d4ed8 100%)',
    rsvpBg: '#1d4ed8',
    left: 135,
    top: -20,
    zIndex: 3,
    rotY: 12,
    rotX: -5,
    translateZ: 80,
    animDuration: '3.2s',
    animDelay: '1.4s',
  },
]

export function HeroCards3D() {
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    el.style.setProperty('--mx', String(x))
    el.style.setProperty('--my', String(y))
  }, [])

  const handleMouseLeave = useCallback(() => {
    const el = containerRef.current
    if (!el) return
    el.style.setProperty('--mx', '0')
    el.style.setProperty('--my', '0')
  }, [])

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        width: 360,
        height: 340,
        perspective: '900px',
        perspectiveOrigin: '50% 40%',
        flexShrink: 0,
        '--mx': '0',
        '--my': '0',
      } as React.CSSProperties}
    >
      {CARDS.map((card) => (
        <div
          key={card.name}
          style={{
            position: 'absolute',
            left: card.left,
            top: card.top,
            zIndex: card.zIndex,
            width: 200,
            borderRadius: 18,
            overflow: 'hidden',
            boxShadow: '0 24px 48px rgba(0,0,0,0.22), 0 8px 16px rgba(0,0,0,0.12)',
            transform: `rotateY(calc(${card.rotY}deg + var(--mx) * 6deg)) rotateX(calc(${card.rotX}deg + var(--my) * -4deg)) translateZ(${card.translateZ}px)`,
            transition: 'transform 0.2s ease',
            animation: `heroCardFloat ${card.animDuration} ease-in-out ${card.animDelay} infinite`,
          }}
        >
          {/* Card header */}
          <div
            style={{
              background: card.bg,
              padding: '18px 16px 14px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '2.4rem', marginBottom: 6 }}>{card.emoji}</div>
            <div
              style={{
                fontSize: '0.45rem',
                fontWeight: 800,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.65)',
                marginBottom: 3,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              ✦ You&apos;re Invited ✦
            </div>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 800,
                fontSize: '0.85rem',
                color: '#fff',
                lineHeight: 1.25,
              }}
            >
              {card.name}
            </div>
          </div>

          {/* Card body */}
          <div style={{ background: '#fff', padding: '12px 14px 14px' }}>
            <div
              style={{
                fontSize: '0.65rem',
                fontWeight: 600,
                color: '#374151',
                marginBottom: 10,
                fontFamily: "'DM Sans', sans-serif",
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              📅 {card.date}
            </div>
            <div
              style={{
                background: card.bg,
                borderRadius: 100,
                padding: '7px 0',
                textAlign: 'center',
                fontSize: '0.6rem',
                fontWeight: 800,
                color: '#fff',
                letterSpacing: '0.06em',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              RSVP Now 🎉
            </div>
          </div>
        </div>
      ))}

      <style>{`
        @keyframes heroCardFloat {
          0%, 100% { margin-top: 0px; }
          50%       { margin-top: -12px; }
        }
      `}</style>
    </div>
  )
}
