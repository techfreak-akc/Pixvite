'use client'

import { useState } from 'react'
import type { Party, ThemeConfig } from '@/types'
import { getSceneComponent } from '@/components/themes'
import { RSVPForm } from '@/components/invite/RSVPForm'
import { SuccessScreen } from '@/components/invite/SuccessScreen'
import { formatPartyDate } from '@/lib/utils'

interface StorybookLayoutProps {
  party: Party
  theme: ThemeConfig
}

type Chapter = 'cover' | 'details' | 'rsvp'

export function StorybookLayout({ party, theme }: StorybookLayoutProps) {
  const [chapter, setChapter] = useState<Chapter>('cover')
  const [rsvpDone, setRsvpDone] = useState(false)
  const [guestName, setGuestName] = useState('')
  const [attending, setAttending] = useState(false)

  const SceneComponent = getSceneComponent(theme.id)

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

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: theme.colors.background }}
    >
      {/* Book header strip */}
      <div
        className="px-6 py-4 flex items-center gap-3 border-b-4"
        style={{ backgroundColor: theme.colors.primary, borderColor: theme.colors.accent }}
      >
        <span className="text-3xl">{theme.emoji}</span>
        <span className="font-display font-extrabold text-xl text-white">
          {party.child_name}'s Birthday Story
        </span>
      </div>

      {/* Chapter tabs */}
      <div className="flex border-b-2" style={{ borderColor: theme.colors.primary + '33' }}>
        {(['cover', 'details', 'rsvp'] as Chapter[]).map((ch, i) => (
          <button
            key={ch}
            onClick={() => setChapter(ch)}
            className="flex-1 py-3 text-sm font-bold transition-colors"
            style={{
              backgroundColor: chapter === ch ? theme.colors.primary : 'transparent',
              color: chapter === ch ? '#fff' : theme.colors.text,
            }}
          >
            Chapter {i + 1}{' '}
            <span className="opacity-70">
              {ch === 'cover' ? '· The Invitation' : ch === 'details' ? '· The Details' : '· Your RSVP'}
            </span>
          </button>
        ))}
      </div>

      {/* Chapter content */}
      <div className="flex-1 relative overflow-hidden">
        {chapter === 'cover' && (
          <div className="relative min-h-[60vh] flex flex-col items-center justify-center px-6 py-12 text-center">
            <SceneComponent theme={theme} />
            <div className="relative z-10">
              <div className="text-8xl mb-4 animate-wiggle">{theme.emoji}</div>
              <p
                className="font-display font-bold text-xl mb-2"
                style={{ color: theme.colors.accent, textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
              >
                {theme.copy.tagline}
              </p>
              <h1
                className="font-display font-extrabold text-4xl text-white leading-tight"
                style={{ textShadow: '0 3px 12px rgba(0,0,0,0.5)' }}
              >
                {party.child_name} is turning{' '}
                {party.age === 1 ? 'one' : party.age}!
              </h1>
              <p className="text-white text-lg mt-3 opacity-90">
                And you're invited to the celebration!
              </p>
              <button
                onClick={() => setChapter('details')}
                className="mt-8 rounded-2xl px-8 py-4 font-bold text-lg transition-all active:scale-95 shadow-lg"
                style={{ backgroundColor: theme.colors.accent, color: theme.colors.text }}
              >
                Read on → 📖
              </button>
            </div>
          </div>
        )}

        {chapter === 'details' && (
          <div className="px-6 py-10 max-w-md mx-auto">
            <h2
              className="font-display font-extrabold text-2xl mb-6"
              style={{ color: theme.colors.primary }}
            >
              📖 Chapter 2: The Details
            </h2>
            <div className="space-y-5">
              <StoryCard
                icon="🎂"
                title="The Birthday Star"
                body={`${party.child_name} is turning ${party.age}! It's going to be the most magical day!`}
                theme={theme}
              />
              <StoryCard
                icon="📅"
                title="Save The Date"
                body={formatPartyDate(party.date)}
                theme={theme}
              />
              <StoryCard
                icon="⏰"
                title="Party Time"
                body={party.time}
                theme={theme}
              />
              <StoryCard
                icon="📍"
                title="The Adventure Location"
                body={party.location}
                theme={theme}
              />
              {party.message && (
                <StoryCard
                  icon="💌"
                  title="A Message from the Host"
                  body={party.message}
                  theme={theme}
                />
              )}
            </div>
            <button
              onClick={() => setChapter('rsvp')}
              className="mt-8 w-full rounded-2xl py-4 font-bold text-white text-lg transition-all active:scale-95"
              style={{ backgroundColor: theme.colors.primary }}
            >
              RSVP Now 🎊
            </button>
          </div>
        )}

        {chapter === 'rsvp' && (
          <div className="px-6 py-10 max-w-sm mx-auto">
            <h2
              className="font-display font-extrabold text-2xl mb-6"
              style={{ color: theme.colors.primary }}
            >
              📖 Chapter 3: Your RSVP
            </h2>
            <RSVPForm
              theme={theme}
              partyId={party.id}
              childName={party.child_name}
              onSuccess={(name, att) => {
                setGuestName(name)
                setAttending(att)
                setRsvpDone(true)
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

function StoryCard({
  icon,
  title,
  body,
  theme,
}: {
  icon: string
  title: string
  body: string
  theme: ThemeConfig
}) {
  return (
    <div
      className="rounded-2xl p-5 border-l-4"
      style={{
        backgroundColor: theme.colors.cardBg,
        borderColor: theme.colors.primary,
      }}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <div className="font-bold text-sm text-slate-500 uppercase tracking-wide mb-1">
            {title}
          </div>
          <div className="font-semibold" style={{ color: theme.colors.text }}>
            {body}
          </div>
        </div>
      </div>
    </div>
  )
}
