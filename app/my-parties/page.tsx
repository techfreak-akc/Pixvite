import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createServerClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/server'
import SignOutButton from '@/components/auth/SignOutButton'
import { PartyCard, type Party } from '@/components/dashboard/PartyCard'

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
              fontFamily: "'Cormorant Garamond', serif",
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
                fontFamily: "'Cormorant Garamond', serif",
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
                fontFamily: "'Cormorant Garamond', serif",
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

