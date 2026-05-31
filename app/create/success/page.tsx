// app/create/success/page.tsx
// Design system: Cormorant Garamond + DM Sans · stone/amber · #F9F8F6 bg

import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LayoutDashboard, ExternalLink } from 'lucide-react'
import { createServiceClient } from '@/lib/supabase/server'
import { SharePanel } from '@/components/share/SharePanel'
import { getTheme } from '@/lib/themeConfig'
import { appUrl, formatPartyDate, dashboardUrl, inviteUrl } from '@/lib/utils'
import { InviteRenderer } from '@/components/invite/InviteRenderer'
import { PersonalLinkCopy } from '@/components/share/PersonalLinkCopy'
import type { Party } from '@/types'

interface Props {
  searchParams: { partyId?: string; session_id?: string; accessToken?: string }
}

export const dynamic = 'force-dynamic'

export default async function SuccessPage({ searchParams }: Props) {
  const partyId = searchParams.partyId
  const accessToken = searchParams.accessToken ?? null
  if (!partyId) redirect('/create')

  const supabase = createServiceClient()
  const { data: party } = await supabase
    .from('parties')
    .select('*')
    .eq('id', partyId)
    .single()

  if (!party) redirect('/create')

  const theme = getTheme(party.theme)

  return (
    <main
      style={{
        background: 'transparent',
        minHeight: '100vh',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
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
        <div className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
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
          <Link
            href={dashboardUrl(party.id)}
            className="flex items-center gap-2 hover:scale-[1.02] transition-transform"
            style={{
              background: '#1C1917',
              color: '#fff',
              borderRadius: 8,
              padding: '8px 18px',
              fontSize: '0.85rem',
              fontWeight: 600,
              textDecoration: 'none',
              letterSpacing: '0.01em',
            }}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
        </div>
      </header>

      {/* ── SUCCESS BANNER ── */}
      <div className="text-center pt-10 pb-6 px-6">
        {/* Amber check badge */}
        <div className="flex justify-center mb-4">
          <div
            style={{
              background: '#FFFBEB',
              border: '2px solid #FDE68A',
              borderRadius: '50%',
              width: 68,
              height: 68,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.2rem',
              boxShadow: '0 4px 16px rgba(180,83,9,0.12)',
            }}
          >
            🎉
          </div>
        </div>

        <p
          style={{
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#B45309',
            marginBottom: 10,
          }}
        >
          All done
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            color: '#1C1917',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: 10,
          }}
        >
          Your invite is ready!
        </h1>
        <p style={{ color: '#78716C', fontSize: '1rem', maxWidth: 440, margin: '0 auto' }}>
          Here&apos;s exactly what your guests will see when they open the link.
        </p>
      </div>

      {/* ── TWO-COLUMN LAYOUT ── */}
      <div className="max-w-6xl mx-auto px-4 pb-24 flex flex-col lg:flex-row gap-8 items-start mt-6">

        {/* LEFT — Phone preview */}
        <div className="w-full lg:w-[400px] flex-shrink-0 flex flex-col items-center">
          {/* Phone shell */}
          <div
            style={{
              width: 320,
              borderRadius: 36,
              background: '#1C1917',
              padding: '12px 8px',
              boxShadow: '0 32px 64px rgba(0,0,0,0.28), inset 0 2px 4px rgba(255,255,255,0.08)',
            }}
          >
            {/* Notch */}
            <div
              style={{
                width: 80,
                height: 18,
                background: '#1C1917',
                borderRadius: '0 0 12px 12px',
                margin: '0 auto 8px',
              }}
            />
            {/* Screen */}
            <div
              style={{
                borderRadius: 26,
                overflow: 'hidden',
                height: 540,
                position: 'relative',
                background: theme?.colors.background || '#fff',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  overflowY: 'auto',
                  scrollbarWidth: 'none',
                  transform: 'scale(0.82)',
                  transformOrigin: 'top left',
                  width: '122%',
                }}
              >
                <InviteRenderer party={party as Party} />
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

          <a
            href={inviteUrl(party.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center gap-1.5 text-sm font-semibold hover:underline"
            style={{ color: '#B45309', textDecoration: 'none' }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open full invite
          </a>
        </div>

        {/* RIGHT — Actions */}
        <div className="flex-1 w-full flex flex-col gap-4">

          {/* Party recap */}
          <div
            className="p-5"
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              border: '1px solid #EDE9E3',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            }}
          >
            <div className="flex items-center gap-4">
              <span style={{ fontSize: '2.6rem' }}>{theme?.emoji || '🎉'}</span>
              <div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: '#1C1917',
                  }}
                >
                  {party.child_name}&apos;s {theme?.name || 'Birthday'} Party
                </div>
                <div style={{ fontSize: '0.87rem', color: '#78716C', marginTop: 3 }}>
                  {formatPartyDate(party.date)} · {party.time} · {party.location}
                </div>
              </div>
            </div>
          </div>

          {/* Share panel */}
          <div
            className="p-5"
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              border: '1px solid #EDE9E3',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            }}
          >
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1.1rem', color: '#1C1917', marginBottom: 4 }}
            >
              Share with your guests
            </h2>
            <p style={{ fontSize: '0.87rem', color: '#78716C', marginBottom: 20 }}>
              Tap WhatsApp to send straight to your guests.
            </p>
            <SharePanel
              partyId={party.id}
              childName={party.child_name}
              theme={party.theme}
              appUrl={appUrl()}
            />
          </div>

          {/* Personal access link */}
          {accessToken && (
            <div
              className="p-5"
              style={{
                background: 'rgba(255,255,255,0.72)',
                backdropFilter: 'blur(24px)',
                borderRadius: 14,
                border: '1.5px solid rgba(200,90,8,0.18)',
                boxShadow: '0 2px 12px rgba(200,90,8,0.06)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(200,90,8,0.09)',
                    border: '1px solid rgba(200,90,8,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '1.4rem',
                  }}
                  aria-hidden="true"
                >
                  🔖
                </div>
                <div>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1rem', color: '#1A1827', marginBottom: 3 }}>
                    Your personal link
                  </h2>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(42,37,48,0.60)', lineHeight: 1.5 }}>
                    Bookmark this to access all your parties anytime — no login needed.
                  </p>
                </div>
              </div>
              <PersonalLinkCopy token={accessToken} appUrl={appUrl()} />
            </div>
          )}

          {/* Dashboard CTA */}
          <Link
            href={dashboardUrl(party.id)}
            className="p-5 flex items-center gap-4 transition-all hover:shadow-md hover:scale-[1.01]"
            style={{
              background: '#FFFBEB',
              borderRadius: 14,
              border: '1.5px solid #FDE68A',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                background: '#B45309',
                borderRadius: 12,
                width: 48,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 4px 14px rgba(180,83,9,0.3)',
              }}
            >
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1rem', color: '#1C1917' }}>
                Go to your dashboard →
              </div>
              <div style={{ fontSize: '0.85rem', color: '#78716C', marginTop: 2 }}>
                Track RSVPs, manage photos &amp; more
              </div>
            </div>
          </Link>

        </div>
      </div>
    </main>
  )
}
