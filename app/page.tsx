// app/page.tsx — Landing page
// Design: Gallery Editorial · Playfair Display + DM Sans
// Aesthetic: Paperless Post-inspired — card-forward, white space, refined, curated

import Link from 'next/link'
import { HeroInvitePreview } from '@/components/landing/HeroInvitePreview'
import { ScrollReveal } from '@/components/landing/ScrollReveal'
import { CelebrationBackground } from '@/components/landing/CelebrationBackground'

export default function HomePage() {
  return (
    <main
      className="min-h-screen overflow-x-hidden"
      style={{ background: '#FFFFFF', fontFamily: "'DM Sans', sans-serif", color: '#1C1917' }}
    >
      {/* ══════════════════════════════
          NAV
      ══════════════════════════════ */}
      <header
        className="sticky top-0 z-50"
        style={{
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid #EDE9E3',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: '1.25rem',
              color: '#1C1917',
              letterSpacing: '-0.01em',
              textDecoration: 'none',
            }}
          >
            Pixvite
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: '#78716C' }}>
            {[['How it works', '#how-it-works'], ['Themes', '#themes'], ['Pricing', '#pricing']].map(([label, href]) => (
              <a
                key={label}
                href={href}
                style={{ textDecoration: 'none', transition: 'color 150ms' }}
                className="hover:text-stone-900"
              >
                {label}
              </a>
            ))}
          </nav>

          <Link
            href="/create"
            style={{
              background: '#1C1917',
              color: '#fff',
              borderRadius: 8,
              padding: '9px 22px',
              fontWeight: 600,
              fontSize: '0.875rem',
              letterSpacing: '0.01em',
              textDecoration: 'none',
              transition: 'background 150ms',
            }}
            className="hover:bg-stone-700"
          >
            Get started
          </Link>
        </div>
      </header>

      {/* ══════════════════════════════
          HERO — full celebratory background
      ══════════════════════════════ */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          /* Deep festive gradient — balloons and confetti pop against this */
          background: 'linear-gradient(160deg, #0f0528 0%, #1c0d4a 30%, #0e1b55 60%, #0a1228 100%)',
        }}
      >
        {/* Animated balloons + confetti + streamers */}
        <CelebrationBackground />

        {/* Subtle radial glow in center so content area feels lit */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 70% 60% at 50% 55%, rgba(139,92,246,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Content */}
        <div
          className="px-6 py-28 text-center max-w-4xl mx-auto relative"
          style={{ zIndex: 2 }}
        >
          <ScrollReveal>
            {/* Pill badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.22)',
                borderRadius: 100,
                padding: '7px 20px',
                marginBottom: 32,
              }}
            >
              <span style={{ fontSize: '1rem' }}>🎉</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.85)',
                }}
              >
                Invitations for every celebration
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(2.8rem, 7vw, 5.4rem)',
                lineHeight: 1.07,
                letterSpacing: '-0.025em',
                color: '#FFFFFF',
                marginBottom: '1.4rem',
                textShadow: '0 4px 32px rgba(0,0,0,0.5)',
              }}
            >
              Beautiful invitations,
              <br />
              <em style={{ fontStyle: 'italic', color: '#FCD34D' }}>made in minutes.</em>
            </h1>

            <p
              style={{
                color: 'rgba(255,255,255,0.78)',
                fontSize: '1.1rem',
                maxWidth: 500,
                margin: '0 auto 2.8rem',
                lineHeight: 1.75,
                fontWeight: 400,
              }}
            >
              Animated, themed invites for birthdays and every special occasion.
              Share on WhatsApp, collect RSVPs, show photos live at the party.
            </p>

            <div className="flex flex-wrap gap-4 justify-center items-center mb-10">
              <Link
                href="/create"
                style={{
                  background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                  color: '#1C1917',
                  borderRadius: 10,
                  padding: '15px 38px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  textDecoration: 'none',
                  letterSpacing: '0.01em',
                  boxShadow: '0 8px 32px rgba(245,158,11,0.5), 0 2px 8px rgba(0,0,0,0.2)',
                  transition: 'transform 150ms ease, box-shadow 150ms ease',
                }}
                className="hover:scale-[1.04] active:scale-95"
              >
                🎈 Create free invite
              </Link>
              <a
                href="#themes"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(16px)',
                  color: '#fff',
                  borderRadius: 10,
                  padding: '15px 38px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textDecoration: 'none',
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  letterSpacing: '0.01em',
                  transition: 'background 150ms ease',
                }}
                className="hover:bg-white/20"
              >
                Browse themes
              </a>
            </div>

            {/* Social proof strip */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: 'rgba(0,0,0,0.25)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 100,
                padding: '8px 20px',
              }}
            >
              <span style={{ fontSize: '0.88rem', letterSpacing: 1, color: '#FCD34D' }}>★★★★★</span>
              <span style={{ width: 1, height: 14, background: 'rgba(255,255,255,0.2)', display: 'block' }} />
              <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>
                Free to start&nbsp;·&nbsp;No subscription&nbsp;·&nbsp;60-second setup
              </span>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom fade into white */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 140,
            background: 'linear-gradient(to bottom, transparent, #FFFFFF)',
            pointerEvents: 'none',
          }}
        />
      </section>

      {/* ══════════════════════════════
          THEME CARD GALLERY (the star)
      ══════════════════════════════ */}
      <section id="themes" className="px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div
              className="grid grid-cols-2 md:grid-cols-5 gap-4"
            >
              {THEME_CARDS.map((card, i) => (
                <Link
                  key={card.id}
                  href="/create"
                  className="group"
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    style={{
                      borderRadius: 16,
                      overflow: 'hidden',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.09)',
                      transition: 'transform 300ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 300ms ease',
                    }}
                    className="group-hover:-translate-y-2 group-hover:shadow-2xl"
                  >
                    {/* Artwork */}
                    <div
                      style={{
                        background: card.gradient,
                        height: 200,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                      }}
                    >
                      <span style={{ fontSize: '3.2rem', display: 'block', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.18))' }}>
                        {card.emoji}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontWeight: 700,
                          fontSize: '0.55rem',
                          color: 'rgba(255,255,255,0.8)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.2em',
                        }}
                      >
                        You&apos;re Invited
                      </span>
                    </div>
                    {/* Label */}
                    <div
                      style={{
                        background: '#fff',
                        padding: '12px 14px 14px',
                        borderTop: '1px solid rgba(0,0,0,0.04)',
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontWeight: 700,
                          fontSize: '0.88rem',
                          color: '#1C1917',
                          marginBottom: 3,
                        }}
                      >
                        {card.name}
                      </p>
                      <p
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          color: card.free ? '#16A34A' : '#B45309',
                        }}
                      >
                        {card.free ? 'Free' : 'From $9.99'}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* "View all" link */}
            <div className="text-center mt-6">
              <Link
                href="/create"
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: '#B45309',
                  textDecoration: 'none',
                  borderBottom: '1.5px solid #B4530940',
                  paddingBottom: 1,
                  letterSpacing: '0.01em',
                  transition: 'border-color 150ms',
                }}
                className="hover:border-amber-700"
              >
                Create your own →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════════════════════════
          DIVIDER
      ══════════════════════════════ */}
      <div className="max-w-6xl mx-auto px-6">
        <hr style={{ border: 'none', borderTop: '1px solid #EDE9E3' }} />
      </div>

      {/* ══════════════════════════════
          LIVE PREVIEW
      ══════════════════════════════ */}
      <section className="px-6 py-20" style={{ background: '#F9F8F6' }}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B45309', textAlign: 'center', marginBottom: 12 }}>
              Live preview
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#1C1917',
                letterSpacing: '-0.02em',
                textAlign: 'center',
                marginBottom: 8,
              }}
            >
              See exactly what your guests see.
            </h2>
            <p
              style={{
                textAlign: 'center',
                color: '#78716C',
                fontSize: '0.95rem',
                marginBottom: 48,
              }}
            >
              Switch themes live — each one fully animated.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex justify-center">
              <HeroInvitePreview />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════════════════════════
          HOW IT WORKS
      ══════════════════════════════ */}
      <section id="how-it-works" className="px-6 py-24" style={{ background: '#FFFFFF' }}>
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B45309', textAlign: 'center', marginBottom: 12 }}>
              How it works
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#1C1917',
                letterSpacing: '-0.02em',
                textAlign: 'center',
                marginBottom: 64,
              }}
            >
              Done in under 60 seconds.
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-12">
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 110}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: '4.5rem',
                      color: '#EDE9E3',
                      lineHeight: 1,
                      marginBottom: 20,
                      letterSpacing: '-0.04em',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      color: '#1C1917',
                      marginBottom: 10,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ color: '#78716C', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {step.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          FEATURES
      ══════════════════════════════ */}
      <section className="px-6 py-24" style={{ background: '#F9F8F6' }}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B45309', textAlign: 'center', marginBottom: 12 }}>
              Features
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#1C1917',
                letterSpacing: '-0.02em',
                textAlign: 'center',
                marginBottom: 64,
              }}
            >
              Everything the party needs.
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 100}>
                <div
                  style={{
                    padding: '36px 30px',
                    borderRadius: 16,
                    background: '#FFFFFF',
                    border: '1px solid #EDE9E3',
                  }}
                >
                  <div style={{ fontSize: '1.8rem', marginBottom: 18 }}>{f.emoji}</div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: '1.05rem',
                      color: '#1C1917',
                      marginBottom: 10,
                    }}
                  >
                    {f.title}
                    {f.badge && (
                      <span
                        style={{
                          marginLeft: 8,
                          fontSize: '0.55rem',
                          fontFamily: "'DM Sans', sans-serif",
                          fontWeight: 700,
                          background: '#FEF3C7',
                          color: '#B45309',
                          borderRadius: 100,
                          padding: '2px 8px',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          verticalAlign: 'middle',
                        }}
                      >
                        {f.badge}
                      </span>
                    )}
                  </h3>
                  <p style={{ color: '#78716C', fontSize: '0.88rem', lineHeight: 1.7 }}>
                    {f.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          SOCIAL PROOF
      ══════════════════════════════ */}
      <section className="px-6 py-20" style={{ background: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div
              className="flex flex-col md:flex-row gap-5"
              style={{ alignItems: 'stretch' }}
            >
              {/* Left: stat */}
              <div
                style={{
                  flex: '0 0 auto',
                  padding: '40px 36px',
                  borderRadius: 16,
                  background: '#1C1917',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  minWidth: 220,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: '3.2rem',
                    color: '#fff',
                    lineHeight: 1,
                    marginBottom: 8,
                  }}
                >
                  10k+
                </div>
                <p style={{ color: '#A8A29E', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  parents in 50 countries have used Pixvite
                </p>
                <div style={{ color: '#D97706', fontSize: '1rem', letterSpacing: 3, marginTop: 16 }}>★★★★★</div>
              </div>

              {/* Right: testimonials */}
              <div className="flex-1 grid md:grid-cols-3 gap-4">
                {TESTIMONIALS.map((t, i) => (
                  <div
                    key={t.name}
                    style={{
                      padding: '24px 22px',
                      borderRadius: 16,
                      background: '#F9F8F6',
                      border: '1px solid #EDE9E3',
                    }}
                  >
                    <p
                      style={{
                        fontSize: '0.88rem',
                        lineHeight: 1.65,
                        color: '#44403C',
                        marginBottom: 16,
                        fontStyle: 'italic',
                      }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-2">
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          background: t.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1rem',
                          flexShrink: 0,
                        }}
                      >
                        {t.avatar}
                      </div>
                      <div>
                        <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1C1917' }}>{t.name}</p>
                        <p style={{ fontSize: '0.7rem', color: '#A8A29E' }}>{t.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════════════════════════
          PRICING
      ══════════════════════════════ */}
      <section id="pricing" className="px-6 py-24" style={{ background: '#F9F8F6' }}>
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B45309', textAlign: 'center', marginBottom: 12 }}>
              Pricing
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#1C1917',
                letterSpacing: '-0.02em',
                textAlign: 'center',
                marginBottom: 8,
              }}
            >
              Simple, honest pricing.
            </h2>
            <p style={{ textAlign: 'center', color: '#78716C', fontSize: '0.95rem', marginBottom: 56 }}>
              One party, one payment. No subscriptions, ever.
            </p>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-5 items-start">
            {PRICING_PLANS.map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 80}>
                <PricingCard {...plan} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          FINAL CTA
      ══════════════════════════════ */}
      <section
        style={{
          background: '#1C1917',
          padding: '96px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* subtle top rule */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 80, height: 2, background: '#B45309', borderRadius: 1 }} />
        <ScrollReveal>
          <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B45309', marginBottom: 20 }}>
            Get started today
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              color: '#FFFFFF',
              letterSpacing: '-0.025em',
              marginBottom: 20,
              lineHeight: 1.1,
            }}
          >
            Create your invite today.
          </h2>
          <p style={{ color: '#A8A29E', fontSize: '1rem', marginBottom: 44, fontWeight: 400 }}>
            Free to start. Takes 60 seconds. No credit card needed.
          </p>
          <Link
            href="/create"
            style={{
              display: 'inline-block',
              background: '#B45309',
              color: '#fff',
              borderRadius: 8,
              padding: '15px 40px',
              fontWeight: 600,
              fontSize: '0.95rem',
              textDecoration: 'none',
              boxShadow: '0 6px 24px rgba(180,83,9,0.35)',
              transition: 'transform 150ms ease',
              letterSpacing: '0.01em',
            }}
            className="hover:scale-105 active:scale-95"
          >
            Get started free
          </Link>
        </ScrollReveal>
      </section>

      {/* ══════════════════════════════
          FOOTER
      ══════════════════════════════ */}
      <footer
        style={{
          background: '#111',
          borderTop: '1px solid #222',
          padding: '24px 24px',
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: '#fff',
              fontSize: '1.05rem',
            }}
          >
            Pixvite
          </span>
          <div className="flex items-center gap-6 text-xs font-medium">
            {['Privacy', 'Terms', 'Contact'].map((label) => (
              <a key={label} href="#" style={{ color: '#6B6461', textDecoration: 'none', transition: 'color 150ms' }} className="hover:text-white">
                {label}
              </a>
            ))}
          </div>
          <p style={{ color: '#4A4340', fontSize: '0.75rem' }}>© 2025 Pixvite</p>
        </div>
      </footer>
    </main>
  )
}

/* ── Data ─────────────────────────────────────────────────── */

const THEME_CARDS = [
  {
    id: 'dino',
    emoji: '🦕',
    name: 'Dinosaur Adventure',
    gradient: 'linear-gradient(145deg, #16a34a 0%, #15803d 100%)',
    free: true,
  },
  {
    id: 'unicorn',
    emoji: '🦄',
    name: 'Magical Unicorn',
    gradient: 'linear-gradient(145deg, #9333ea 0%, #7c3aed 100%)',
    free: false,
  },
  {
    id: 'princess',
    emoji: '👸',
    name: 'Royal Princess',
    gradient: 'linear-gradient(145deg, #db2777 0%, #be185d 100%)',
    free: false,
  },
  {
    id: 'space',
    emoji: '🚀',
    name: 'Outer Space',
    gradient: 'linear-gradient(145deg, #1e40af 0%, #1d4ed8 100%)',
    free: false,
  },
  {
    id: 'first',
    emoji: '🎂',
    name: 'First Birthday',
    gradient: 'linear-gradient(145deg, #d97706 0%, #b45309 100%)',
    free: true,
  },
]

const STEPS = [
  {
    title: 'Pick a theme',
    body: 'Choose from beautifully animated worlds — dinosaurs, unicorns, outer space, and more. Each one is fully illustrated and unique.',
  },
  {
    title: 'Add party details',
    body: "Name, date, time, location. Your invite is ready instantly — no design skills needed.",
  },
  {
    title: 'Share & collect RSVPs',
    body: 'Send via WhatsApp. Guests RSVP in one tap — no app, no login, no friction.',
  },
]

const FEATURES = [
  {
    emoji: '✦',
    title: 'Animated characters',
    body: 'Characters that float, bounce, and surprise. Every invite is a mini magical experience that delights guests before the party even starts.',
  },
  {
    emoji: '◎',
    title: 'Live photo wall',
    body: 'Guests upload photos at the party. Project them on your TV in real time — every moment celebrated as it happens.',
  },
  {
    emoji: '◈',
    title: 'AI custom themes',
    body: "Want Bluey or K-Pop? AI generates any theme your child dreams of. Completely bespoke, completely unique.",
    badge: 'Premium',
  },
]

const TESTIMONIALS = [
  {
    name: 'Emma R.',
    location: 'London, UK',
    avatar: '🧑‍🦰',
    bg: '#fce7f3',
    quote: 'The invite was SO cute. Every parent asked how I made it!',
  },
  {
    name: 'Sofia M.',
    location: 'Miami, FL',
    avatar: '👩',
    bg: '#ede9fe',
    quote: 'My daughter cried happy tears when she saw her invite. Worth every penny.',
  },
  {
    name: 'James K.',
    location: 'Sydney, AU',
    avatar: '🧑',
    bg: '#d1fae5',
    quote: 'RSVPs came in within minutes of sharing on WhatsApp. Total lifesaver.',
  },
]

const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    sub: 'Forever free',
    popular: false,
    primary: false,
    features: [
      { ok: true,  text: '1 animated invite' },
      { ok: true,  text: '3 free themes' },
      { ok: true,  text: 'WhatsApp sharing' },
      { ok: true,  text: 'RSVP collection (15 max)' },
      { ok: false, text: 'Live photo wall' },
      { ok: false, text: 'AI custom themes' },
      { ok: false, text: 'Guest list export' },
    ],
    cta: 'Get started free',
    ctaHref: '/create',
  },
  {
    name: 'Party',
    price: '$9.99',
    sub: 'One-time · Per party',
    popular: true,
    primary: true,
    features: [
      { ok: true,  text: 'Unlimited invites' },
      { ok: true,  text: 'All 30 themes' },
      { ok: true,  text: 'WhatsApp sharing' },
      { ok: true,  text: 'Unlimited RSVPs' },
      { ok: true,  text: 'Live photo wall' },
      { ok: true,  text: 'Guest list export' },
      { ok: false, text: 'AI custom themes' },
    ],
    cta: 'Get Party plan',
    ctaHref: '/create',
  },
  {
    name: 'Premium',
    price: '$19.99',
    sub: 'One-time · Per party',
    popular: false,
    primary: false,
    features: [
      { ok: true, text: 'Everything in Party' },
      { ok: true, text: 'AI custom themes' },
      { ok: true, text: 'Animated name & photos' },
      { ok: true, text: 'Priority support' },
      { ok: true, text: 'Custom RSVP questions' },
      { ok: true, text: 'Remove Pixvite branding' },
      { ok: true, text: 'HD photo wall export' },
    ],
    cta: 'Go Premium',
    ctaHref: '/create',
  },
]

/* ── Components ────────────────────────────────────────────── */

function PricingCard({
  name, price, sub, features, cta, ctaHref, primary, popular,
}: {
  name: string; price: string; sub: string
  features: { ok: boolean; text: string }[]
  cta: string; ctaHref: string; primary: boolean; popular?: boolean
}) {
  return (
    <div
      style={{
        padding: '32px 28px',
        borderRadius: 16,
        background: popular ? '#FFFFFF' : '#FFFFFF',
        border: popular ? '2px solid #B45309' : '1px solid #EDE9E3',
        boxShadow: popular ? '0 8px 32px rgba(180,83,9,0.12)' : '0 2px 12px rgba(0,0,0,0.04)',
        position: 'relative',
      }}
    >
      {popular && (
        <div
          style={{
            position: 'absolute',
            top: -13,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#B45309',
            color: '#fff',
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            borderRadius: 100,
            padding: '4px 14px',
            whiteSpace: 'nowrap',
          }}
        >
          Most Popular
        </div>
      )}

      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: '1.05rem',
          color: '#1C1917',
          marginBottom: 12,
        }}
      >
        {name}
      </h3>

      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: '2.2rem',
          color: '#1C1917',
          marginBottom: 2,
          letterSpacing: '-0.02em',
        }}
      >
        {price}
      </div>
      <p style={{ fontSize: '0.75rem', fontWeight: 500, color: '#A8A29E', marginBottom: 24 }}>{sub}</p>

      <ul style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 9 }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem' }}>
            <span
              style={{
                fontWeight: 700,
                color: f.ok ? '#B45309' : '#D6D3D1',
                flexShrink: 0,
                marginTop: 1,
                fontSize: '0.8rem',
              }}
            >
              {f.ok ? '✓' : '–'}
            </span>
            <span style={{ fontWeight: 400, color: f.ok ? '#44403C' : '#D6D3D1' }}>{f.text}</span>
          </li>
        ))}
      </ul>

      <Link
        href={ctaHref}
        style={{
          display: 'block',
          width: '100%',
          textAlign: 'center',
          borderRadius: 8,
          padding: '11px 0',
          fontWeight: 600,
          fontSize: '0.88rem',
          textDecoration: 'none',
          background: primary ? '#B45309' : 'transparent',
          color: primary ? '#fff' : '#44403C',
          border: primary ? 'none' : '1.5px solid #EDE9E3',
          boxShadow: primary ? '0 4px 14px rgba(180,83,9,0.28)' : 'none',
          transition: 'transform 150ms ease',
          letterSpacing: '0.01em',
        }}
        className="hover:scale-[1.02] active:scale-95"
      >
        {cta}
      </Link>
    </div>
  )
}
