'use client'

import type { Party, LayoutType } from '@/types'
import { getTheme } from '@/lib/themeConfig'
import { CinematicLayout } from '@/components/layouts/CinematicLayout'
import { StorybookLayout } from '@/components/layouts/StorybookLayout'
import { ChatbotLayout } from '@/components/layouts/ChatbotLayout'

interface InviteRendererProps {
  party: Party
}

export function InviteRenderer({ party }: InviteRendererProps) {
  const theme = getTheme(party.theme)

  if (!theme) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="font-display font-extrabold text-3xl text-pink-500 mb-2">
            You're Invited!
          </h1>
          <p className="text-slate-600">
            {party.child_name}'s Birthday Party — {party.date} at {party.time}
          </p>
        </div>
      </div>
    )
  }

  const layout = (party.layout || 'cinematic') as LayoutType

  if (layout === 'storybook') {
    return <StorybookLayout party={party} theme={theme} />
  }

  if (layout === 'chatbot') {
    return <ChatbotLayout party={party} theme={theme} />
  }

  // Default: cinematic
  return <CinematicLayout party={party} theme={theme} />
}
