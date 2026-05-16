'use client'

import { useState } from 'react'
import { InviteRenderer } from '@/components/invite/InviteRenderer'
import type { Party } from '@/types'

const DEMO_THEMES: Array<{ id: string; emoji: string; label: string; name: string }> = [
  { id: 'dinosaur',      emoji: '🦕', label: 'Dino',     name: "Liam's Dino Party"    },
  { id: 'unicorn',       emoji: '🦄', label: 'Unicorn',  name: "Sophia's Unicorn Party" },
  { id: 'space',         emoji: '🚀', label: 'Space',    name: "Noah's Space Party"    },
  { id: 'princess',      emoji: '👸', label: 'Princess', name: "Mia's Royal Party"     },
  { id: 'first-birthday',emoji: '🎂', label: '1st Bday', name: "Ella's 1st Birthday"   },
]

function makeSampleParty(themeId: string, childName: string): Party {
  return {
    id: 'demo',
    child_name: childName,
    age: 5,
    theme: themeId,
    layout: 'cinematic',
    date: '2025-07-19',
    time: '3:00 PM',
    location: '42 Sunshine Lane, Willow Park',
    message: 'Bring your dancing shoes! 🎶',
    host_name: 'Sarah',
    host_email: 'sarah@example.com',
    host_phone: null,
    plan: 'party',
    stripe_paid: true,
    stripe_session: null,
    created_at: new Date().toISOString(),
    party_date: null,
    dashboard_expires_at: null,
    rsvp_count: 0,
  }
}

export function HeroInvitePreview() {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = DEMO_THEMES[activeIdx]
  const party = makeSampleParty(active.id, active.name.split("'")[0])

  return (
    <div className="flex flex-col items-center">
      {/* Phone shell */}
      <div
        style={{
          width: 290,
          borderRadius: 40,
          background: '#1a1a2e',
          padding: '12px 8px 16px',
          boxShadow:
            '0 40px 100px rgba(219,39,119,0.25), 0 12px 32px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,255,255,0.15)',
          position: 'relative',
        }}
      >
        {/* Notch */}
        <div
          style={{
            width: 80,
            height: 18,
            background: '#1a1a2e',
            borderRadius: '0 0 12px 12px',
            margin: '0 auto 8px',
          }}
        />

        {/* Screen */}
        <div
          style={{
            borderRadius: 28,
            overflow: 'hidden',
            height: 520,
            position: 'relative',
          }}
        >
          {/* Scaled invite inside */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              overflowY: 'hidden',
              overflowX: 'hidden',
            }}
          >
            <div
              key={active.id}
              style={{
                transform: 'scale(0.745)',
                transformOrigin: 'top left',
                width: '134.2%',   // 1 / 0.745
                minHeight: '100%',
              }}
            >
              <InviteRenderer party={party} />
            </div>
          </div>
        </div>

        {/* Home bar */}
        <div
          style={{
            width: 90,
            height: 4,
            background: 'rgba(255,255,255,0.25)',
            borderRadius: 2,
            margin: '10px auto 0',
          }}
        />
      </div>

      {/* Theme switcher */}
      <div className="flex gap-2 mt-5">
        {DEMO_THEMES.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setActiveIdx(i)}
            title={t.label}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: i === activeIdx
                ? '3px solid #DB2777'
                : '3px solid rgba(219,39,119,0.2)',
              background: i === activeIdx ? '#fdf2f8' : '#fff',
              fontSize: '1.2rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: i === activeIdx
                ? '0 4px 14px rgba(219,39,119,0.3)'
                : '0 2px 6px rgba(0,0,0,0.06)',
              transform: i === activeIdx ? 'scale(1.15)' : 'scale(1)',
            }}
          >
            {t.emoji}
          </button>
        ))}
      </div>
      <p
        className="mt-2 text-xs font-semibold"
        style={{ color: '#94a3b8', fontFamily: "'Nunito', sans-serif" }}
      >
        Tap to preview different themes
      </p>
    </div>
  )
}
