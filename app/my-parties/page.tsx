import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createServerClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/server'
import { inviteUrl, dashboardUrl } from '@/lib/utils'
import SignOutButton from '@/components/auth/SignOutButton'

// Theme emoji map for display
const THEME_EMOJI: Record<string, string> = {
  dinosaur: '🦕',
  unicorn: '🦄',
  mermaid: '🧜',
  princess: '👸',
  space: '🚀',
  superhero: '🦸',
  rainbow: '🌈',
  gaming: '🕹️',
  sports: '⚽',
  'first-birthday': '🎂',
  pirate: '🏴‍☠️',
  fairy: '🧚',
  dragon: '🐉',
  safari: '🦁',
  ocean: '🌊',
  circus: '🎪',
  'ice-cream': '🍦',
  butterfly: '🦋',
  'outer-space': '🌌',
  halloween: '🎃',
  christmas: '🎄',
  'under-the-sea': '🐠',
  jungle: '🌿',
  cars: '🏎️',
}

const PLAN_LABELS: Record<string, string> = {
  free: 'Free',
  party: 'Party',
  premium: 'Premium',
}

type Party = {
  id: string
  child_name: string
  age: number | null
  theme: string
  party_date: string | null
  plan: string
  rsvp_count: number
  created_at: string
}

export default async function MyPartiesPage() {
  // Check auth
  const supabase = createServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch parties for this user
  const service = createServiceClient()
  const { data: parties } = await service
    .from('parties')
    .select('id, child_name, age, theme, party_date, plan, rsvp_count, created_at')
    .eq('host_email', user.email)
    .order('created_at', { ascending: false })

  const partyList: Party[] = parties ?? []

  return (
    <main
      style={{
        minHeight: '100vh',
        fontFamily: "'DM Sans', sans-serif",
        color: '#1A1827',
        background: 'transparent',
      }}
    >
      {/* Nav */}
      <header
        style={{
          background: 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(28px) saturate(160%)',
          WebkitBackdropFilter: 'blur(28px) saturate(160%)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          boxShadow: '0 1px 0 rgba(255,255,255,0.9)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          className="max-w-6xl mx-auto px-6 py-4"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: '1.25rem',
              color: '#1A1827',
              letterSpacing: '-0.01em',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            Pixvite
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <span
              style={{
                fontSize: '0.82rem',
                color: 'rgba(42,37,48,0.55)',
                fontWeight: 400,
                maxWidth: 200,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      {/* Page content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Title row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          <div>
            <p
              style={{
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#C85A08',
                marginBottom: 8,
              }}
            >
              My Parties
            </p>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                color: '#1A1827',
                letterSpacing: '-0.025em',
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              Your Parties
            </h1>
          </div>

          <Link
            href="/create"
            className="liquid-glass-btn liquid-glass-btn-primary"
            style={{ fontSize: '0.88rem', padding: '11px 28px', flexShrink: 0 }}
          >
            {/* Plus icon */}
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Create new invite
          </Link>
        </div>

        {/* Empty state */}
        {partyList.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 24px',
              background: 'rgba(255,255,255,0.58)',
              border: '1px solid rgba(255,255,255,0.88)',
              backdropFilter: 'blur(24px)',
              borderRadius: 20,
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.95), 0 6px 28px rgba(0,0,0,0.06)',
            }}
          >
            {/* Balloon icon */}
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: 'rgba(200,90,8,0.08)',
                border: '1px solid rgba(200,90,8,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: '2.2rem',
              }}
              aria-hidden="true"
            >
              🎈
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: '1.4rem',
                color: '#1A1827',
                marginBottom: 10,
              }}
            >
              No parties yet
            </h2>
            <p
              style={{
                color: 'rgba(42,37,48,0.55)',
                fontSize: '0.9rem',
                marginBottom: 28,
                lineHeight: 1.6,
                maxWidth: 320,
                margin: '0 auto 28px',
              }}
            >
              Create your first animated birthday invite — it only takes 60 seconds.
            </p>
            <Link href="/create" className="liquid-glass-btn liquid-glass-btn-primary">
              Create your first invite →
            </Link>
          </div>
        ) : (
          /* Party grid */
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3"
            style={{ gap: 20 }}
          >
            {partyList.map((party) => (
              <PartyCard key={party.id} party={party} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

/* ── Party card ────────────────────────────────────────────── */

function PartyCard({ party }: { party: Party }) {
  const emoji = THEME_EMOJI[party.theme] ?? '🎉'
  const planLabel = PLAN_LABELS[party.plan] ?? party.plan
  const isPaid = party.plan === 'party' || party.plan === 'premium'

  const dateLabel = party.party_date
    ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(
        new Date(party.party_date)
      )
    : 'Date TBD'

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.58)',
        border: '1px solid rgba(255,255,255,0.88)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderRadius: 18,
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.95), 0 6px 28px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
        overflow: 'hidden',
        transition: 'transform 220ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 220ms ease',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(-3px)'
        el.style.boxShadow =
          'inset 0 1px 0 rgba(255,255,255,0.95), 0 12px 36px rgba(0,0,0,0.09), 0 4px 12px rgba(0,0,0,0.06)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(0)'
        el.style.boxShadow =
          'inset 0 1px 0 rgba(255,255,255,0.95), 0 6px 28px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)'
      }}
    >
      {/* Card header strip */}
      <div
        style={{
          background: 'rgba(255,255,255,0.45)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
          padding: '20px 22px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: 'rgba(200,90,8,0.08)',
            border: '1px solid rgba(200,90,8,0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          {emoji}
        </div>
        <div style={{ minWidth: 0 }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: '1.05rem',
              color: '#1A1827',
              letterSpacing: '-0.01em',
              marginBottom: 2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {party.child_name}
            {party.age != null ? `'s ${party.age}${ordinal(party.age)} Birthday` : "'s Party"}
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'rgba(42,37,48,0.55)', marginBottom: 0 }}>
            {dateLabel}
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ padding: '14px 22px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* RSVP count */}
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: '0.8rem',
                color: 'rgba(42,37,48,0.65)',
                background: 'rgba(0,0,0,0.04)',
                borderRadius: 100,
                padding: '3px 10px',
                fontWeight: 500,
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              {party.rsvp_count ?? 0} RSVPs
            </span>
          </div>

          {/* Plan badge */}
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: isPaid ? '#C85A08' : 'rgba(42,37,48,0.50)',
              background: isPaid ? 'rgba(200,90,8,0.09)' : 'rgba(0,0,0,0.05)',
              border: `1px solid ${isPaid ? 'rgba(200,90,8,0.18)' : 'rgba(0,0,0,0.08)'}`,
              borderRadius: 100,
              padding: '3px 9px',
            }}
          >
            {planLabel}
          </span>
        </div>

        {/* Action links */}
        <div style={{ display: 'flex', gap: 8 }}>
          <Link
            href={inviteUrl(party.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-btn liquid-glass-btn-sm"
            style={{ flex: 1, fontSize: '0.8rem', padding: '8px 0', justifyContent: 'center' }}
          >
            View invite
          </Link>
          <Link
            href={dashboardUrl(party.id)}
            className="liquid-glass-btn liquid-glass-btn-sm liquid-glass-btn-primary"
            style={{ flex: 1, fontSize: '0.8rem', padding: '8px 0', justifyContent: 'center' }}
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ── Helpers ───────────────────────────────────────────────── */

function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return String(n) + (s[(v - 20) % 10] || s[v] || s[0])
}
