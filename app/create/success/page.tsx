// app/create/success/page.tsx
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LayoutDashboard } from 'lucide-react'
import { createServiceClient } from '@/lib/supabase/server'
import { SharePanel } from '@/components/share/SharePanel'
import { getTheme } from '@/lib/themeConfig'
import { appUrl, formatPartyDate, dashboardUrl, inviteUrl } from '@/lib/utils'
import { InviteRenderer } from '@/components/invite/InviteRenderer'
import type { Party } from '@/types'

interface Props {
  searchParams: { partyId?: string; session_id?: string }
}

export const dynamic = 'force-dynamic'

export default async function SuccessPage({ searchParams }: Props) {
  const partyId = searchParams.partyId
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
        background: 'linear-gradient(180deg, #fff5f9 0%, #ffffff 60%)',
        minHeight: '100vh',
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🎉</span>
          <span
            className="font-extrabold text-xl"
            style={{ fontFamily: "'Fredoka', sans-serif", color: '#DB2777' }}
          >
            Pixvite
          </span>
        </Link>
        <Link
          href={dashboardUrl(party.id)}
          className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #DB2777, #8B5CF6)',
            color: '#fff',
            fontFamily: "'Nunito', sans-serif",
            boxShadow: '0 4px 14px rgba(219,39,119,0.3)',
          }}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </Link>
      </header>

      {/* Success banner */}
      <div className="text-center pt-6 pb-4 px-6">
        <div className="flex justify-center mb-3">
          <div
            style={{
              background: 'linear-gradient(135deg, #fdf2f8, #fff0f9)',
              border: '3px solid rgba(244,114,182,0.25)',
              borderRadius: '50%',
              width: 64,
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              boxShadow: '0 6px 20px rgba(219,39,119,0.15)',
            }}
          >
            🎉
          </div>
        </div>
        <h1
          className="font-extrabold"
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: 'clamp(1.8rem, 5vw, 2.6rem)',
            background: 'linear-gradient(135deg, #DB2777, #8B5CF6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.2,
          }}
        >
          Your invite is ready!
        </h1>
        <p className="mt-2 text-base" style={{ color: '#64748b' }}>
          Here&apos;s exactly what your guests will see when they open the link.
        </p>
      </div>

      {/* Two-column layout: preview + actions */}
      <div className="max-w-6xl mx-auto px-4 pb-20 flex flex-col lg:flex-row gap-8 items-start mt-4">

        {/* LEFT — Invite preview in a phone frame */}
        <div className="w-full lg:w-[420px] flex-shrink-0 flex flex-col items-center">
          {/* Phone shell */}
          <div
            style={{
              width: 340,
              borderRadius: 40,
              background: '#1e293b',
              padding: '14px 10px',
              boxShadow:
                '0 30px 60px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.1)',
              position: 'relative',
            }}
          >
            {/* Notch */}
            <div
              style={{
                width: 90,
                height: 20,
                background: '#1e293b',
                borderRadius: '0 0 14px 14px',
                margin: '0 auto 8px',
                position: 'relative',
                zIndex: 2,
              }}
            />
            {/* Screen */}
            <div
              style={{
                borderRadius: 28,
                overflow: 'hidden',
                height: 560,
                position: 'relative',
                background: theme?.colors.background || '#fff',
              }}
            >
              {/* Scrollable invite content */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  overflowY: 'auto',
                  scrollbarWidth: 'none',
                  // Scale content to fit phone width (320px screen / real content ~390px)
                  transform: 'scale(0.82)',
                  transformOrigin: 'top left',
                  width: '122%', // compensate for scale
                }}
              >
                <InviteRenderer party={party as Party} />
              </div>
            </div>
            {/* Home bar */}
            <div
              style={{
                width: 100,
                height: 4,
                background: 'rgba(255,255,255,0.3)',
                borderRadius: 2,
                margin: '10px auto 0',
              }}
            />
          </div>

          {/* "See full invite" link below phone */}
          <a
            href={inviteUrl(party.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 text-sm font-bold flex items-center gap-1 transition-all hover:underline"
            style={{ color: '#DB2777' }}
          >
            Open full invite ↗
          </a>
        </div>

        {/* RIGHT — Share actions */}
        <div className="flex-1 w-full flex flex-col gap-4">

          {/* Party recap */}
          <div
            className="p-5"
            style={{
              background: theme?.colors.cardBg || '#fff',
              borderRadius: 24,
              border: '3px solid rgba(244,114,182,0.18)',
              boxShadow:
                'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(219,39,119,0.12)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-4xl">{theme?.emoji || '🎉'}</span>
              <div>
                <div
                  className="font-extrabold text-lg"
                  style={{
                    fontFamily: "'Fredoka', sans-serif",
                    color: theme?.colors.text || '#1e293b',
                  }}
                >
                  {party.child_name}&apos;s {theme?.name || 'Birthday'} Party
                </div>
                <div className="text-sm mt-0.5" style={{ color: '#64748b' }}>
                  {formatPartyDate(party.date)} · {party.time} · {party.location}
                </div>
              </div>
            </div>
          </div>

          {/* Share panel */}
          <div
            className="p-5"
            style={{
              background: '#fff',
              borderRadius: 24,
              border: '3px solid rgba(244,114,182,0.18)',
              boxShadow:
                'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(219,39,119,0.12)',
            }}
          >
            <h2
              className="font-bold text-lg mb-1"
              style={{ fontFamily: "'Fredoka', sans-serif", color: '#1e293b' }}
            >
              Share with your guests
            </h2>
            <p className="text-sm mb-5" style={{ color: '#94a3b8' }}>
              Tap WhatsApp to send straight to your guests.
            </p>
            <SharePanel
              partyId={party.id}
              childName={party.child_name}
              theme={party.theme}
              appUrl={appUrl()}
            />
          </div>

          {/* Dashboard CTA */}
          <Link
            href={dashboardUrl(party.id)}
            className="p-5 flex items-center gap-4 transition-all hover:scale-[1.02]"
            style={{
              background: 'linear-gradient(135deg, #faf5ff, #f0f9ff)',
              borderRadius: 20,
              border: '3px solid rgba(139,92,246,0.18)',
              boxShadow: '0 4px 16px rgba(139,92,246,0.1)',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #6366f1)',
                borderRadius: 14,
                width: 48,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
              }}
            >
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <div
                className="font-bold"
                style={{ fontFamily: "'Fredoka', sans-serif", color: '#1e293b' }}
              >
                Go to your dashboard →
              </div>
              <div className="text-sm" style={{ color: '#64748b' }}>
                Track RSVPs, manage photos &amp; more
              </div>
            </div>
          </Link>
        </div>
      </div>
    </main>
  )
}
