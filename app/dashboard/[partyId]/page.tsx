// app/dashboard/[partyId]/page.tsx — Host dashboard
// Design system: Cormorant Garamond + DM Sans · stone/amber · #F9F8F6 bg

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

interface Props { params: { partyId: string } }

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('parties')
    .select('child_name')
    .eq('id', params.partyId)
    .single()
  return { title: data ? `${data.child_name}'s Party Dashboard · Pixvite` : 'Dashboard · Pixvite' }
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
  const planAllowsPhotos = party.plan === 'party'

  // Dashboard expiry disabled — re-enable when plan gating is ready
  // const isExpired = party.dashboard_expires_at
  //   ? new Date(party.dashboard_expires_at) < new Date()
  //   : false

  if (false) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
        style={{ background: 'transparent', fontFamily: "'DM Sans', sans-serif" }}
      >
        <div
          className="p-10 max-w-sm w-full"
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            border: '1px solid #EDE9E3',
            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          }}
        >
          <div className="text-5xl mb-5">⏰</div>
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1.6rem', color: '#1C1917', marginBottom: 10 }}
          >
            Dashboard expired
          </h1>
          <p style={{ color: '#78716C', marginBottom: 24, fontSize: '0.95rem', lineHeight: 1.6 }}>
            Upgrade to keep your dashboard active and create more invites.
          </p>
          <a
            href="/create"
            className="inline-block font-semibold transition-all hover:scale-[1.02] active:scale-95"
            style={{
              background: '#B45309',
              color: '#FFFFFF',
              borderRadius: 8,
              padding: '11px 28px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              boxShadow: '0 4px 18px rgba(180,83,9,0.28)',
            }}
          >
            Upgrade now →
          </a>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── NAV ── */}
      <header
        style={{
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid #EDE9E3',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div className="px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
          <Link
            href="/"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: '1.2rem',
              color: '#1C1917',
              letterSpacing: '-0.01em',
              textDecoration: 'none',
            }}
          >
            Pixvite
          </Link>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#A8A29E', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Host Dashboard
          </span>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

        {/* ── PARTY TITLE CARD ── */}
        <div
          className="p-6"
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            border: '1px solid #EDE9E3',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          }}
        >
          <div className="flex items-center gap-5">
            <span style={{ fontSize: '3rem' }}>{theme?.emoji || '🎉'}</span>
            <div className="flex-1">
              <p
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#B45309',
                  marginBottom: 5,
                }}
              >
                {party.plan.charAt(0).toUpperCase() + party.plan.slice(1)} plan
              </p>
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 700,
                  fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                  color: '#1C1917',
                  lineHeight: 1.2,
                  letterSpacing: '-0.015em',
                }}
              >
                {party.child_name}&apos;s {theme?.name || 'Birthday'} Party
              </h1>
              <p style={{ color: '#78716C', fontSize: '0.9rem', marginTop: 4 }}>
                {formatPartyDate(party.date)} · {party.time} · {party.location}
              </p>
              <p style={{ color: '#B45309', fontSize: '0.85rem', fontWeight: 600, marginTop: 4 }}>
                {countdown}
              </p>
            </div>
          </div>
        </div>

        {/* ── STATS ── */}
        <StatsBar
          totalRsvps={rsvps.length}
          attending={attending.length}
          notAttending={notAttending.length}
          photoCount={photos.length}
          partyDate={party.date}
        />

        {/* ── QUICK ACTIONS ── */}
        <QuickActions
          partyId={party.id}
          childName={party.child_name}
          appUrl={appUrl()}
          plan={party.plan}
        />

        {/* ── GUEST LIST ── */}
        <section>
          <SectionHeading>Guest List</SectionHeading>
          <RSVPList rsvps={rsvps} />
        </section>

        {/* ── PHOTOS ── */}
        <section>
          <SectionHeading>Party Photos</SectionHeading>
          {!planAllowsPhotos ? (
            <UpgradeGate
              icon="📸"
              title="Photo uploads are a Party plan feature"
              body="Let guests upload photos and download them all as a ZIP after the party."
              cta="Upgrade to Party — $9.99"
            />
          ) : (
            <PhotoGallery
              photos={photos}
              partyId={party.id}
              childName={party.child_name}
              planAllowsPhotos={planAllowsPhotos}
            />
          )}
        </section>

        {/* ── LIVE WALL ── */}
        <section>
          <SectionHeading>Live TV Wall</SectionHeading>
          <div
            className="p-8 text-center"
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              border: '1.5px dashed #DDD6FE',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <div style={{ fontSize: '2.4rem', marginBottom: 12 }}>📺</div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 700,
                fontSize: '1rem',
                color: '#1C1917',
                marginBottom: 6,
              }}
            >
              Live TV Wall is coming soon
            </p>
            <p style={{ fontSize: '0.88rem', color: '#78716C', maxWidth: 360, margin: '0 auto 16px' }}>
              Cast a live photo slideshow to any TV at your party as guests upload photos in real time.
            </p>
            <a
              href="/coming-soon"
              style={{
                display: 'inline-block',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#7C3AED',
                textDecoration: 'none',
                background: '#F5F3FF',
                border: '1.5px solid #DDD6FE',
                borderRadius: 100,
                padding: '6px 18px',
              }}
            >
              🚀 See what&apos;s coming →
            </a>
          </div>
        </section>

      </div>
    </div>
  )
}

/* ── Shared sub-components ──────────────────────────────────── */

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 700,
        fontSize: '1.15rem',
        color: '#1C1917',
        marginBottom: 12,
        letterSpacing: '-0.01em',
      }}
    >
      {children}
    </h2>
  )
}

function UpgradeGate({ icon, title, body, cta }: {
  icon: string; title: string; body: string; cta: string
}) {
  return (
    <div
      className="p-10 text-center"
      style={{
        background: '#FFFFFF',
        borderRadius: 14,
        border: '1.5px dashed #EDE9E3',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      <div style={{ fontSize: '2.4rem', marginBottom: 14 }}>{icon}</div>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
          fontSize: '1rem',
          color: '#1C1917',
          marginBottom: 8,
        }}
      >
        {title}
      </p>
      <p style={{ fontSize: '0.88rem', color: '#78716C', marginBottom: 20, maxWidth: 360, margin: '0 auto 20px' }}>
        {body}
      </p>
      <a
        href="/create"
        className="inline-block font-semibold transition-all hover:scale-[1.02] active:scale-95"
        style={{
          background: '#B45309',
          color: '#FFFFFF',
          borderRadius: 8,
          padding: '10px 24px',
          textDecoration: 'none',
          fontSize: '0.88rem',
          boxShadow: '0 4px 16px rgba(180,83,9,0.26)',
        }}
      >
        {cta}
      </a>
    </div>
  )
}
