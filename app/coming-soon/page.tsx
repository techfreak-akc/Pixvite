// app/coming-soon/page.tsx
// Coming Soon — Future event types + photo sharing + live TV wall
// Design system: Cormorant Garamond + DM Sans · stone/amber · #F9F8F6 bg

'use client'

import { useState } from 'react'
import Link from 'next/link'

/* ── Upcoming event categories ──────────────────────────────── */
const FUTURE_EVENTS = [
  {
    emoji: '💍',
    name: 'Weddings',
    description: 'Elegant digital invitations for your big day — RSVP tracking, dietary preferences, and a live photo wall at the reception.',
    accent: '#C084FC',
    bg: '#FAF5FF',
    border: '#E9D5FF',
  },
  {
    emoji: '🍼',
    name: 'Baby Showers',
    description: 'Soft, beautiful invites with gift registry integration and a shared memory wall for your loved ones to upload photos.',
    accent: '#34D399',
    bg: '#F0FDF4',
    border: '#BBF7D0',
  },
  {
    emoji: '🎓',
    name: 'Graduations',
    description: 'Celebrate the milestone with stylish invitations, guest RSVPs, and a live photo slideshow during the party.',
    accent: '#60A5FA',
    bg: '#EFF6FF',
    border: '#BFDBFE',
  },
  {
    emoji: '🏢',
    name: 'Corporate Events',
    description: 'Professional invites for team celebrations, product launches, and company milestones — with branded themes.',
    accent: '#F97316',
    bg: '#FFF7ED',
    border: '#FED7AA',
  },
  {
    emoji: '🎉',
    name: 'Anniversaries',
    description: 'Mark the years with beautiful photo-filled invites and a live wall where guests can post their favorite memories.',
    accent: '#F43F5E',
    bg: '#FFF1F2',
    border: '#FECDD3',
  },
  {
    emoji: '🌸',
    name: 'Bridal Showers',
    description: 'Floral, romantic invitations with RSVP tracking, game ideas, and a photo gallery your bride will treasure forever.',
    accent: '#EC4899',
    bg: '#FDF2F8',
    border: '#FBCFE8',
  },
]

/* ── Coming-soon feature cards ──────────────────────────────── */
const FEATURES = [
  {
    icon: '📺',
    title: 'Live TV Wall',
    subtitle: 'Your party on the big screen',
    description:
      'Cast a live slideshow of guest photos directly to any TV at the venue. Photos appear the moment guests upload them — everyone watches the memories roll in together.',
    details: ['Cast from any browser to TV', 'Real-time display as guests upload', 'Elegant animated transitions', 'Themed to match your invite'],
    status: 'Coming soon',
    statusColor: '#7C3AED',
    statusBg: '#F5F3FF',
    statusBorder: '#DDD6FE',
  },
  {
    icon: '🤖',
    title: 'AI Custom Themes',
    subtitle: 'Any theme your child can dream of',
    description:
      'Want Bluey, Minecraft, or a K-Pop star? Just type the theme and AI generates a completely bespoke animated invite — no generic templates, totally unique.',
    details: ['Type any theme — AI does the rest', 'Custom characters & colors', 'Unique to your child', 'Available on Party plan'],
    status: 'Coming soon',
    statusColor: '#7C3AED',
    statusBg: '#F5F3FF',
    statusBorder: '#DDD6FE',
  },
  {
    icon: '🎊',
    title: 'More Event Types',
    subtitle: 'Beyond birthdays',
    description:
      'Weddings, baby showers, graduations, anniversaries — Pixvite is expanding to cover every big moment in your life with the same beautiful animated invites.',
    details: ['Weddings & bridal showers', 'Baby showers & graduations', 'Corporate events & anniversaries', 'Same WhatsApp · Email · SMS sharing'],
    status: 'Coming soon',
    statusColor: '#7C3AED',
    statusBg: '#F5F3FF',
    statusBorder: '#DDD6FE',
  },
]

/* ── Email waitlist component ────────────────────────────────── */
function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setLoading(true)
    // Simulate a brief delay (replace with real API call later)
    await new Promise((r) => setTimeout(r, 700))
    setSubmitted(true)
    setLoading(false)
  }

  if (submitted) {
    return (
      <div
        className="text-center py-6 px-8"
        style={{
          background: '#FFFBEB',
          borderRadius: 14,
          border: '1.5px solid #FDE68A',
          maxWidth: 440,
          margin: '0 auto',
        }}
      >
        <div style={{ fontSize: '2rem', marginBottom: 10 }}>🎉</div>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontSize: '1.1rem',
            color: '#1C1917',
            marginBottom: 6,
          }}
        >
          You&apos;re on the list!
        </p>
        <p style={{ fontSize: '0.88rem', color: '#78716C' }}>
          We&apos;ll email you at <strong style={{ color: '#1C1917' }}>{email}</strong> as soon as these features go live.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 480, margin: '0 auto' }}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        required
        style={{
          flex: '1 1 220px',
          padding: '12px 18px',
          borderRadius: 10,
          border: '1.5px solid #EDE9E3',
          background: '#FFFFFF',
          fontSize: '0.9rem',
          color: '#1C1917',
          outline: 'none',
          fontFamily: "'DM Sans', sans-serif",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: '12px 26px',
          borderRadius: 10,
          background: loading ? '#D6D3D1' : '#B45309',
          color: '#FFFFFF',
          fontWeight: 700,
          fontSize: '0.9rem',
          border: 'none',
          cursor: loading ? 'default' : 'pointer',
          boxShadow: loading ? 'none' : '0 4px 18px rgba(180,83,9,0.28)',
          fontFamily: "'DM Sans', sans-serif",
          transition: 'all 150ms',
          letterSpacing: '0.01em',
          whiteSpace: 'nowrap',
        }}
      >
        {loading ? 'Joining…' : 'Notify me →'}
      </button>
    </form>
  )
}

/* ── Main page ───────────────────────────────────────────────── */
export default function ComingSoonPage() {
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
            href="/create"
            style={{
              background: '#1C1917',
              color: '#fff',
              borderRadius: 8,
              padding: '8px 20px',
              fontSize: '0.875rem',
              fontWeight: 600,
              textDecoration: 'none',
              letterSpacing: '0.01em',
            }}
          >
            Create birthday invite →
          </Link>
        </div>
      </header>

      {/* ── HERO ── */}
      <section
        className="text-center px-6 pt-20 pb-16 max-w-3xl mx-auto"
      >
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#FFFBEB',
            border: '1.5px solid #FDE68A',
            borderRadius: 100,
            padding: '6px 18px',
            marginBottom: 28,
          }}
        >
          <span style={{ fontSize: '0.85rem' }}>🚀</span>
          <span
            style={{
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#B45309',
            }}
          >
            What&apos;s coming next
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            color: '#1C1917',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            marginBottom: 18,
          }}
        >
          Pixvite is just getting{' '}
          <span style={{ fontStyle: 'italic', color: '#B45309' }}>started.</span>
        </h1>

        <p
          style={{
            fontSize: '1.05rem',
            color: '#78716C',
            lineHeight: 1.7,
            maxWidth: 560,
            margin: '0 auto 36px',
          }}
        >
          Animated birthday invites and guest photo sharing are live today.
          Next up: a live TV wall at the party, AI custom themes, and invites for every occasion beyond birthdays.
        </p>

        {/* CTA strip */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/create"
            style={{
              background: '#B45309',
              color: '#FFFFFF',
              borderRadius: 10,
              padding: '12px 28px',
              fontWeight: 700,
              fontSize: '0.9rem',
              textDecoration: 'none',
              boxShadow: '0 4px 18px rgba(180,83,9,0.28)',
              letterSpacing: '0.01em',
            }}
          >
            🎂 Create a birthday invite today
          </Link>
        </div>
      </section>

      {/* ── LIVE TODAY BANNER ── */}
      <section className="max-w-4xl mx-auto px-4 pb-10">
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            border: '1px solid #EDE9E3',
            padding: '20px 28px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
          }}
        >
          <div>
            <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#16A34A', marginBottom: 4 }}>
              ✓ Live today
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1rem', color: '#1C1917', marginBottom: 4 }}>
              Animated birthday invites + guest photo sharing
            </p>
            <p style={{ fontSize: '0.82rem', color: '#78716C' }}>
              10 free animated themes · Share via WhatsApp, Email or SMS · RSVP collection · Photo uploads on Party plan
            </p>
          </div>
          <Link
            href="/create"
            style={{
              background: '#B45309',
              color: '#FFFFFF',
              borderRadius: 8,
              padding: '10px 22px',
              fontWeight: 700,
              fontSize: '0.85rem',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(180,83,9,0.25)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            Try it free →
          </Link>
        </div>
      </section>

      {/* ── FEATURES COMING SOON ── */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="text-center mb-10">
          <p
            style={{
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#B45309',
              marginBottom: 8,
            }}
          >
            Features in development
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              color: '#1C1917',
              letterSpacing: '-0.015em',
            }}
          >
            What we&apos;re building for you
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              style={{
                background: '#FFFFFF',
                borderRadius: 16,
                border: '1px solid #EDE9E3',
                boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 0,
              }}
            >
              {/* Status badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  background: feat.statusBg,
                  border: `1.5px solid ${feat.statusBorder}`,
                  borderRadius: 100,
                  padding: '3px 12px',
                  marginBottom: 16,
                  width: 'fit-content',
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: feat.statusColor,
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: feat.statusColor,
                  }}
                >
                  {feat.status}
                </span>
              </div>

              <div style={{ fontSize: '2.4rem', marginBottom: 12 }}>{feat.icon}</div>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 700,
                  fontSize: '1.15rem',
                  color: '#1C1917',
                  marginBottom: 4,
                }}
              >
                {feat.title}
              </p>
              <p
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#A8A29E',
                  marginBottom: 14,
                }}
              >
                {feat.subtitle}
              </p>
              <p style={{ fontSize: '0.88rem', color: '#78716C', lineHeight: 1.65, marginBottom: 18 }}>
                {feat.description}
              </p>

              {/* Detail list */}
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {feat.details.map((d) => (
                  <li
                    key={d}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.82rem', color: '#57534E' }}
                  >
                    <span style={{ color: '#B45309', flexShrink: 0, marginTop: 1 }}>✓</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── FUTURE EVENTS ── */}
      <section
        style={{ background: '#FFFFFF', borderTop: '1px solid #EDE9E3', borderBottom: '1px solid #EDE9E3' }}
        className="py-16"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <p
              style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#B45309',
                marginBottom: 8,
              }}
            >
              Expanding beyond birthdays
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                color: '#1C1917',
                letterSpacing: '-0.015em',
                marginBottom: 12,
              }}
            >
              Every occasion, beautifully invited
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#78716C', maxWidth: 460, margin: '0 auto' }}>
              We&apos;re bringing the same magic to every celebration in your life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FUTURE_EVENTS.map((event) => (
              <div
                key={event.name}
                style={{
                  background: event.bg,
                  borderRadius: 14,
                  border: `1.5px solid ${event.border}`,
                  padding: '22px 20px',
                  display: 'flex',
                  gap: 16,
                  alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: '#FFFFFF',
                    border: `1.5px solid ${event.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    flexShrink: 0,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  }}
                >
                  {event.emoji}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: '#1C1917',
                      marginBottom: 5,
                    }}
                  >
                    {event.name}
                    <span
                      style={{
                        marginLeft: 8,
                        fontSize: '0.55rem',
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: event.accent,
                        verticalAlign: 'middle',
                        background: '#FFFFFF',
                        border: `1.5px solid ${event.border}`,
                        borderRadius: 100,
                        padding: '2px 8px',
                      }}
                    >
                      Soon
                    </span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#57534E', lineHeight: 1.6 }}>
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WAITLIST SECTION ── */}
      <section className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>✉️</div>
        <p
          style={{
            fontSize: '0.65rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#B45309',
            marginBottom: 12,
          }}
        >
          Be first to know
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
            color: '#1C1917',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            marginBottom: 14,
          }}
        >
          Get early access when we launch
        </h2>
        <p style={{ fontSize: '0.95rem', color: '#78716C', maxWidth: 420, margin: '0 auto 32px', lineHeight: 1.7 }}>
          Drop your email and we&apos;ll reach out the moment the live TV wall, AI custom themes, and new event types go live — plus an exclusive early-bird discount.
        </p>

        <WaitlistForm />

        <p style={{ fontSize: '0.78rem', color: '#A8A29E', marginTop: 16 }}>
          No spam. Unsubscribe any time.
        </p>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{ borderTop: '1px solid #EDE9E3', background: '#FFFFFF' }}
        className="py-10"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: '1.1rem',
              color: '#1C1917',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            Pixvite
          </Link>
          <p style={{ fontSize: '0.8rem', color: '#A8A29E' }}>
            © 2025 Pixvite · Beautiful birthday invitations
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link href="/create" style={{ fontSize: '0.82rem', color: '#78716C', textDecoration: 'none', fontWeight: 500 }}>
              Create invite
            </Link>
            <Link href="/" style={{ fontSize: '0.82rem', color: '#78716C', textDecoration: 'none', fontWeight: 500 }}>
              Home
            </Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
