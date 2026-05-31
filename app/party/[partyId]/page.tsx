// app/party/[partyId]/page.tsx
//
// Guest invite page — always shows the animated invite + RSVP form.
// Photo upload lives at /party/[partyId]/photos (separate link shared by host).

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { createServiceClient } from '@/lib/supabase/server'
import { getTheme } from '@/lib/themeConfig'
import { InviteRenderer } from '@/components/invite/InviteRenderer'
import { RSVPLimitMessage } from '@/components/invite/RSVPLimitMessage'
import type { Party } from '@/types'

interface Props {
  params: { partyId: string }
}

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createServiceClient()
  const { data: party } = await supabase
    .from('parties')
    .select('child_name, theme, date, time, location')
    .eq('id', params.partyId)
    .single()

  if (!party) return {}
  const theme = getTheme(party.theme)

  return {
    title: `${party.child_name}'s ${theme?.name || 'Birthday'} Party! 🎉`,
    description: `You're invited! RSVP for ${party.child_name}'s birthday party on ${party.date} at ${party.time} — ${party.location}`,
    openGraph: {
      title: `${party.child_name}'s Birthday Party! 🎉`,
      description: `Tap to RSVP for the party! 🎊`,
    },
  }
}

export default async function PartyPage({ params }: Props) {
  const supabase = createServiceClient()
  const { data: party, error } = await supabase
    .from('parties')
    .select('*')
    .eq('id', params.partyId)
    .single()

  if (error || !party) notFound()

  if (!party.stripe_paid && process.env.NODE_ENV === 'production') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50 px-6">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="font-display font-extrabold text-3xl text-pink-500 mb-3">Invite coming soon!</h1>
          <p className="text-slate-600">This invite is being set up. Check back soon!</p>
        </div>
      </div>
    )
  }

  const partyData = party as Party
  const theme = getTheme(party.theme)
  const isFree = party.plan === 'free'
  const rsvpFull = isFree && (party.rsvp_count ?? 0) >= 20

  if (rsvpFull) {
    return (
      <div className="relative">
        <RSVPLimitMessage childName={party.child_name} theme={theme} />
        {isFree && <Watermark />}
      </div>
    )
  }

  return (
    <div className="relative">
      <InviteRenderer party={partyData} />
      {isFree && <Watermark />}
    </div>
  )
}

function Watermark() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center py-2 bg-white/90 backdrop-blur-sm shadow-[0_-1px_6px_rgba(0,0,0,0.08)]">
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-slate-500 hover:text-pink-500 transition-colors font-medium"
      >
        Made with Pixvite ✨
      </a>
    </div>
  )
}
