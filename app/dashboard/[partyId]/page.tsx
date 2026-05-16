// app/dashboard/[partyId]/page.tsx — Host dashboard

import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createServiceClient } from '@/lib/supabase/server'
import { appUrl, formatPartyDate, daysUntil } from '@/lib/utils'
import { getTheme } from '@/lib/themeConfig'
import { StatsBar } from '@/components/dashboard/StatsBar'
import { RSVPList } from '@/components/dashboard/RSVPList'
import { PhotoGallery } from '@/components/dashboard/PhotoGallery'
import { QuickActions } from '@/components/dashboard/QuickActions'
import type { Party, RSVP, Photo } from '@/types'

interface Props {
  params: { partyId: string }
}

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('parties')
    .select('child_name')
    .eq('id', params.partyId)
    .single()
  return { title: data ? `${data.child_name}'s Party Dashboard` : 'Dashboard' }
}

export default async function DashboardPage({ params }: Props) {
  const supabase = createServiceClient()

  const [partyRes, rsvpsRes, photosRes] = await Promise.all([
    supabase.from('parties').select('*').eq('id', params.partyId).single(),
    supabase.from('rsvps').select('*').eq('party_id', params.partyId).order('created_at', { ascending: false }),
    supabase.from('photos').select('*').eq('party_id', params.partyId).order('created_at', { ascending: false }),
  ])

  if (partyRes.error || !partyRes.data) notFound()

  const party = partyRes.data as Party
  const rsvps = (rsvpsRes.data as RSVP[]) || []
  const photos = (photosRes.data as Photo[]) || []
  const theme = getTheme(party.theme)

  const attending = rsvps.filter((r) => r.attending)
  const notAttending = rsvps.filter((r) => !r.attending)
  const { label: countdown } = daysUntil(party.date)
  const planAllowsPhotos = ['party', 'premium'].includes(party.plan)
  const planAllowsWall = party.plan === 'premium'

  // Dashboard expiry check
  const isExpired = party.dashboard_expires_at
    ? new Date(party.dashboard_expires_at) < new Date()
    : false

  if (isExpired) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
        style={{ background: '#fff5f9', fontFamily: "'Nunito', sans-serif" }}
      >
        <div
          className="rounded-3xl p-10 max-w-sm w-full"
          style={{
            background: '#fff',
            border: '3px solid rgba(244,114,182,0.18)',
            boxShadow: 'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(219,39,119,0.12), 0 2px 8px rgba(0,0,0,0.06)',
          }}
        >
          <div className="text-6xl mb-4">⏰</div>
          <h1
            className="font-bold text-3xl mb-3 text-slate-800"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Your dashboard has expired
          </h1>
          <p className="text-slate-500 mb-6 font-semibold">
            Upgrade to keep your dashboard active and create more invites.
          </p>
          <a
            href="/create"
            className="inline-block rounded-2xl text-white font-bold px-8 py-3 text-base transition-all active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #DB2777, #EC4899)',
              boxShadow: 'inset -2px -3px 8px rgba(0,0,0,0.12), 0 6px 20px rgba(219,39,119,0.35)',
              fontFamily: "'Fredoka', sans-serif",
            }}
          >
            Upgrade now →
          </a>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#fff5f9', minHeight: '100vh', fontFamily: "'Nunito', sans-serif" }}>
      {/* Header */}
      <header
        className="px-6 py-5 flex items-center justify-between"
        style={{ backgroundColor: theme?.colors.primary || '#ec4899' }}
      >
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🎉</span>
          <span
            className="font-bold text-xl text-white"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Pixvite
          </span>
        </Link>
        <span className="text-white/80 text-sm font-semibold">Host Dashboard</span>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Party title card */}
        <div
          className="rounded-3xl p-6"
          style={{
            background: '#fff',
            border: '3px solid rgba(244,114,182,0.18)',
            boxShadow: 'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(219,39,119,0.12), 0 2px 8px rgba(0,0,0,0.06)',
          }}
        >
          <div className="flex items-center gap-4">
            <span className="text-5xl">{theme?.emoji || '🎉'}</span>
            <div className="flex-1">
              <h1
                className="font-bold text-2xl"
                style={{ color: theme?.colors.text || '#1a1a1a', fontFamily: "'Fredoka', sans-serif" }}
              >
                {party.child_name}'s {theme?.name || 'Birthday'} Party
              </h1>
              <p className="text-slate-600 text-sm mt-0.5 font-semibold">
                {formatPartyDate(party.date)} · {party.time} · {party.location}
              </p>
              <p className="text-sm font-bold mt-1" style={{ color: theme?.colors.primary }}>
                {countdown} · {party.plan.charAt(0).toUpperCase() + party.plan.slice(1)} plan
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <StatsBar
          totalRsvps={rsvps.length}
          attending={attending.length}
          notAttending={notAttending.length}
          photoCount={photos.length}
          partyDate={party.date}
        />

        {/* Quick actions */}
        <QuickActions
          partyId={party.id}
          childName={party.child_name}
          appUrl={appUrl()}
          planAllowsWall={planAllowsWall}
        />

        {/* RSVPs */}
        <div>
          <h2
            className="font-bold text-xl mb-3 text-slate-800"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Guest List
          </h2>
          <RSVPList rsvps={rsvps} />
        </div>

        {/* Photos — gated for free plan */}
        <div>
          <h2
            className="font-bold text-xl mb-3 text-slate-800"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Party Photos
          </h2>
          {!planAllowsPhotos ? (
            <div
              className="rounded-3xl p-10 text-center"
              style={{
                background: '#fff',
                border: '3px dashed rgba(244,114,182,0.35)',
                boxShadow: '0 4px 16px rgba(219,39,119,0.06)',
              }}
            >
              <div className="text-4xl mb-3">📸</div>
              <p className="font-bold text-slate-700 mb-1" style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.05rem' }}>
                Photo uploads are available on the Party plan
              </p>
              <p className="text-sm text-slate-500 mb-5 font-semibold">
                Let guests upload photos from the party and download them all as a ZIP.
              </p>
              <a
                href="/create"
                className="inline-block rounded-2xl text-white font-bold px-6 py-2.5 text-sm transition-all active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, #DB2777, #EC4899)',
                  boxShadow: 'inset -2px -3px 8px rgba(0,0,0,0.1), 0 6px 18px rgba(219,39,119,0.3)',
                  fontFamily: "'Fredoka', sans-serif",
                }}
              >
                Upgrade to Party — $9.99
              </a>
            </div>
          ) : (
            <PhotoGallery
              photos={photos}
              partyId={party.id}
              childName={party.child_name}
              planAllowsPhotos={planAllowsPhotos}
            />
          )}
        </div>

        {/* Live TV Wall — gated for free + party plans */}
        {!planAllowsWall && (
          <div>
            <h2
              className="font-bold text-xl mb-3 text-slate-800"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Live TV Wall
            </h2>
            <div
              className="rounded-3xl p-10 text-center"
              style={{
                background: '#fff',
                border: '3px dashed rgba(196,181,253,0.5)',
                boxShadow: '0 4px 16px rgba(124,58,237,0.06)',
              }}
            >
              <div className="text-4xl mb-3">📺</div>
              <p className="font-bold text-slate-700 mb-1" style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.05rem' }}>
                Live TV Wall is a Premium feature
              </p>
              <p className="text-sm text-slate-500 mb-5 font-semibold">
                Display a live photo slideshow on a TV at your party as guests upload photos.
              </p>
              <a
                href="/create"
                className="inline-block rounded-2xl text-white font-bold px-6 py-2.5 text-sm transition-all active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
                  boxShadow: 'inset -2px -3px 8px rgba(0,0,0,0.1), 0 6px 18px rgba(124,58,237,0.3)',
                  fontFamily: "'Fredoka', sans-serif",
                }}
              >
                Upgrade to Premium — $19.99
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
