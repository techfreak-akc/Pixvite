// app/party/[partyId]/page.tsx
//
// The universal party URL. Behaviour changes based on the date:
//   before party  → animated invite + RSVP form
//   party day     → photo upload
//   after party   → photo gallery

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { createServiceClient } from '@/lib/supabase/server'
import { getPartyMode } from '@/lib/utils'
import { getTheme } from '@/lib/themeConfig'
import { InviteRenderer } from '@/components/invite/InviteRenderer'
import { PhotoUpload } from '@/components/photos/PhotoUpload'
import { PhotoGallery } from '@/components/dashboard/PhotoGallery'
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
  const mode = getPartyMode(party.date)
  const theme = getTheme(party.theme)
  const isFree = party.plan === 'free'
  const rsvpFull = isFree && (party.rsvp_count ?? 0) >= 20

  if (mode === 'invite') {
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

  if (mode === 'photos') {
    const showPhotoUpload = ['party', 'premium'].includes(party.plan)
    return (
      <div className="relative min-h-screen" style={{ backgroundColor: theme?.colors.background || '#fff' }}>
        <div className="px-6 py-4 flex items-center gap-3" style={{ backgroundColor: theme?.colors.primary || '#ec4899' }}>
          <span className="text-3xl">{theme?.emoji || '🎉'}</span>
          <div>
            <div className="font-display font-extrabold text-white text-lg">{party.child_name}'s Party</div>
            <div className="text-white/80 text-sm">{showPhotoUpload ? 'Share your photos! 📸' : 'Thanks for coming! 🎉'}</div>
          </div>
        </div>
        {showPhotoUpload && theme ? (
          <PhotoUpload partyId={party.id} childName={party.child_name} theme={theme} />
        ) : (
          <div className="flex items-center justify-center py-20 px-6 text-center">
            <div>
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="font-display font-extrabold text-2xl mb-2">Thanks for coming!</h2>
              <p className="text-slate-600">We hope you had an amazing time.</p>
            </div>
          </div>
        )}
        {isFree && <Watermark />}
      </div>
    )
  }

  // Gallery mode
  const { data: photos } = await supabase
    .from('photos')
    .select('*')
    .eq('party_id', party.id)
    .order('created_at', { ascending: false })

  return (
    <div className="relative min-h-screen bg-slate-50">
      <div className="px-6 py-5 flex items-center gap-3" style={{ backgroundColor: theme?.colors.primary || '#ec4899' }}>
        <span className="text-3xl">{theme?.emoji || '🎉'}</span>
        <div>
          <div className="font-display font-extrabold text-white text-xl">{party.child_name}'s Party Memories 📸</div>
          <div className="text-white/80 text-sm">{photos?.length || 0} photos captured</div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <PhotoGallery
          photos={photos || []}
          partyId={party.id}
          childName={party.child_name}
          planAllowsPhotos={['party', 'premium'].includes(party.plan)}
        />
      </div>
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
