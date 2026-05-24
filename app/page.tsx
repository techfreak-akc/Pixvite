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
      style={{ background: 'transparent', fontFamily: "'DM Sans', sans-serif", color: '#FFFFFF' }}
    >
      {/* ══════════════════════════════
          NAV
      ══════════════════════════════ */}
      <header
        className="sticky top-0 z-50"
        style={{
          background: 'rgba(255,255,255,0.12)',
          backdropFilter: 'blur(24px)',
          borderBottom: '1px solid rgba(255,255,255,0.2)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: '1.25rem',
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
              textDecoration: 'none',
            }}
          >
            Pixvite
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: 'rgba(255,255,255,0.75)' }}>
            {[['How it works', '#how-it-works'], ['Themes', '#themes'], ['Pricing', '#pricing']].map(([label, href]) => (
              <a
                key={label}
                href={href}
                style={{ textDecoration: 'none', transition: 'color 150ms' }}
                className="hover:text-white"
              >
                {label}
              </a>
            ))}
            <Link
              href="/coming-soon"
              style={{
                textDecoration: 'none',
                transition: 'color 150ms',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                color: '#F97316',
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  fontSize: '0.55rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  background: 'rgba(249,115,22,0.12)',
                  border: '1px solid rgba(249,115,22,0.25)',
                  borderRadius: 100,
                  padding: '2px 7px',
                  color: '#F97316',
                }}
              >
                New
              </span>
              What&apos;s coming
            </Link>
          </nav>

          <Link href="/create" className="liquid-glass-btn liquid-glass-btn-sm">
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
          /* Gradient mesh shows through — hero is transparent */
          background: 'transparent',
        }}
      >
        {/* Subtle darkening so text pops over the colorful mesh */}
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'rgba(0,0,0,0.22)' }} />

        {/* Animated balloons + confetti + streamers */}
        <CelebrationBackground />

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
                Beautiful birthday invitations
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
              <em style={{ fontStyle: 'italic', color: '#FED7AA' }}>made in minutes.</em>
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
              Animated, themed birthday invites your kids will love.
              Share via WhatsApp, Email or SMS — guests RSVP in one tap.
            </p>

            <div className="flex flex-wrap gap-4 justify-center items-center mb-10">
              <Link href="/create" className="liquid-glass-btn liquid-glass-btn-primary" style={{ fontSize: '0.95rem', padding: '15px 38px' }}>
                🎈 Create free invite
              </Link>
              <a href="#themes" className="liquid-glass-btn" style={{ fontSize: '0.95rem', padding: '15px 38px' }}>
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
              <span style={{ fontSize: '0.88rem', letterSpacing: 1, color: '#FED7AA' }}>★★★★★</span>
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
            background: 'linear-gradient(to bottom, transparent, rgba(138,154,190,0.0))',
            pointerEvents: 'none',
          }}
        />
      </section>

      {/* ══════════════════════════════
          THEME CARD GALLERY (the star)
      ══════════════════════════════ */}
      {/* ══════════════════════════════════════════
          FAN CARD SHOWCASE — dark stage, arc layout
      ══════════════════════════════════════════ */}
      <section
        id="themes"
        style={{
          position: 'relative',
          padding: '96px 0 80px',
          background: 'rgba(0,0,0,0.18)',
        }}
      >
        {/* Dot-grid texture */}
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />

        {/* Ambient glows behind the fan */}
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(249,115,22,0.12) 0%, transparent 65%)', filter: 'blur(50px)' }} />
          <div style={{ position: 'absolute', top: '20%', left: '25%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(234,88,12,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div style={{ position: 'absolute', top: '20%', right: '25%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,146,60,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        </div>

        {/* Heading */}
        <div className="text-center px-6 mb-16 relative" style={{ zIndex: 2 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: 100, padding: '5px 16px', marginBottom: 18 }}>
            <span style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#FED7AA', fontFamily: "'DM Sans', sans-serif" }}>
              10 free animated themes
            </span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: 10 }}>
            A theme for every birthday.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif" }}>
            Each one fully animated — characters, confetti, the works.
          </p>
        </div>

        {/* ── FAN ARC ── */}
        {/* Container: fixed height, cards pivot from bottom-center */}
        <div
          className="fan-container"
          style={{
            position: 'relative',
            height: 420,
            maxWidth: 760,
            margin: '0 auto',
            zIndex: 2,
            overflow: 'visible',
          }}
        >
          {FAN_CARDS.map((card) => (
            <Link
              key={card.id}
              href="/create"
              className="fan-card"
              style={{
                position: 'absolute',
                bottom: card.bottom,
                left: card.left,
                textDecoration: 'none',
                transform: `rotate(${card.rotation}) scale(${card.scale})`,
                transformOrigin: 'bottom center',
                zIndex: card.zIndex,
                opacity: card.opacity,
                ['--card-glow' as string]: card.glow,
              }}
            >
              {/* Float wrapper — bob pauses on hover via CSS */}
              <div className={`fan-float-wrapper ${card.floatSpeed}`} style={{ animationDelay: card.floatDelay }}>
                {/* Card shell — receives the coloured glow on hover */}
                <div
                  className="fan-card-shell"
                  style={{
                    width: 150,
                    borderRadius: 20,
                    overflow: 'hidden',
                    boxShadow: `0 16px 56px rgba(${card.glow},0.4), 0 4px 16px rgba(0,0,0,0.6)`,
                    border: '1px solid rgba(255,255,255,0.13)',
                    cursor: 'pointer',
                  }}
                >
                  {/* Gradient face */}
                  <div
                    style={{
                      background: card.gradient,
                      height: 190,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 10,
                      position: 'relative',
                    }}
                  >
                    {/* Top-left shine */}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 55%)', pointerEvents: 'none' }} />
                    {/* Bottom vignette */}
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)', pointerEvents: 'none' }} />
                    <span style={{ fontSize: '3.6rem', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.4))', position: 'relative', zIndex: 1 }}>
                      {card.emoji}
                    </span>
                    <span style={{ fontSize: '0.45rem', fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif", position: 'relative', zIndex: 1 }}>
                      You&apos;re Invited
                    </span>
                  </div>
                  {/* Label strip */}
                  <div style={{ background: 'rgba(10,6,20,0.92)', backdropFilter: 'blur(12px)', padding: '10px 14px 12px', borderTop: `1px solid rgba(${card.glow},0.3)` }}>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '0.85rem', color: '#FFFFFF', whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>
                      {card.name}
                    </p>
                    <p style={{ fontSize: '0.58rem', color: `rgba(${card.glow},0.9)`, fontWeight: 700, letterSpacing: '0.08em', marginTop: 2, fontFamily: "'DM Sans', sans-serif", textTransform: 'uppercase' }}>
                      Animated ✦
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* ── 5 more theme pills ── */}
        <div
          style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', padding: '32px 24px 0', position: 'relative', zIndex: 2 }}
        >
          {EXTRA_THEMES.map((t) => (
            <Link
              key={t.name}
              href="/create"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 100,
                padding: '7px 16px',
                textDecoration: 'none',
                backdropFilter: 'blur(8px)',
                transition: 'background 150ms',
              }}
              className="hover:bg-white/[0.1]"
            >
              <span style={{ fontSize: '1rem' }}>{t.emoji}</span>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap' }}>{t.name}</span>
            </Link>
          ))}
          <Link
            href="/create"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(249,115,22,0.15)',
              border: '1px solid rgba(249,115,22,0.25)',
              borderRadius: 100,
              padding: '7px 16px',
              textDecoration: 'none',
              transition: 'background 150ms',
            }}
            className="hover:bg-orange-900/30"
          >
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FED7AA', fontFamily: "'DM Sans', sans-serif" }}>+14 more →</span>
          </Link>
        </div>

        {/* CTA */}
        <div className="text-center mt-10 relative" style={{ zIndex: 2 }}>
          <Link href="/create" className="liquid-glass-btn">
            Browse all 24 themes →
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════
          DIVIDER
      ══════════════════════════════ */}
      <div className="max-w-6xl mx-auto px-6">
        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)' }} />
      </div>

      {/* ══════════════════════════════
          LIVE PREVIEW
      ══════════════════════════════ */}
      <section className="px-6 py-20" style={{ background: 'transparent' }}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F97316', textAlign: 'center', marginBottom: 12 }}>
              Live preview
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#FFFFFF',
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
                color: 'rgba(255,255,255,0.65)',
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
      <section id="how-it-works" className="px-6 py-24" style={{ background: 'transparent' }}>
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F97316', textAlign: 'center', marginBottom: 12 }}>
              How it works
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#FFFFFF',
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
                      color: 'rgba(255,255,255,0.1)',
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
                      color: '#FFFFFF',
                      marginBottom: 10,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.7 }}>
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
      <section className="px-6 py-24" style={{ background: 'transparent' }}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F97316', textAlign: 'center', marginBottom: 12 }}>
              Features
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#FFFFFF',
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
                    background: 'rgba(255,255,255,0.14)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backdropFilter: 'blur(24px)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
                  }}
                >
                  <div style={{ fontSize: '1.8rem', marginBottom: 18 }}>{f.emoji}</div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: '1.05rem',
                      color: '#FFFFFF',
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
                          background: 'rgba(249,115,22,0.12)',
                          color: '#F97316',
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
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                    {f.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          PRICING
      ══════════════════════════════ */}
      <section id="pricing" className="px-6 py-24" style={{ background: 'transparent' }}>
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F97316', textAlign: 'center', marginBottom: 12 }}>
              Pricing
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                textAlign: 'center',
                marginBottom: 8,
              }}
            >
              Simple, honest pricing.
            </h2>
            <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', marginBottom: 56 }}>
              One party, one payment. No subscriptions, ever.
            </p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-5 items-start max-w-3xl mx-auto">
            {PRICING_PLANS.map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 80}>
                <PricingCard {...plan} />
              </ScrollReveal>
            ))}
          </div>

          {/* Coming soon teaser */}
          <ScrollReveal delay={200}>
            <div
              className="mt-8 text-center py-5 px-6 max-w-3xl mx-auto"
              style={{
                background: 'rgba(249,115,22,0.08)',
                borderRadius: 12,
                border: '1.5px dashed rgba(249,115,22,0.25)',
              }}
            >
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)' }}>
                <span style={{ fontSize: '1rem', marginRight: 6 }}>🚀</span>
                <strong style={{ color: '#FFFFFF' }}>Live TV wall, AI custom themes &amp; more</strong>
                {' '}are in development.{' '}
                <a
                  href="/coming-soon"
                  style={{ color: '#FB923C', fontWeight: 600, textDecoration: 'none' }}
                >
                  See what&apos;s coming →
                </a>
              </p>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* ══════════════════════════════
          FINAL CTA
      ══════════════════════════════ */}
      <section
        style={{
          background: 'rgba(0,0,0,0.35)',
          backdropFilter: 'blur(12px)',
          padding: '96px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* subtle top rule */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 80, height: 2, background: '#F97316', borderRadius: 1 }} />
        <ScrollReveal>
          <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F97316', marginBottom: 20 }}>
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
          <p style={{ color: '#5A6A87', fontSize: '1rem', marginBottom: 44, fontWeight: 400 }}>
            Free to start. Takes 60 seconds. No credit card needed.
          </p>
          <Link href="/create" className="liquid-glass-btn liquid-glass-btn-primary" style={{ fontSize: '0.95rem', padding: '15px 40px' }}>
            Get started free
          </Link>
        </ScrollReveal>
      </section>

      {/* ══════════════════════════════
          FOOTER
      ══════════════════════════════ */}
      <footer
        style={{
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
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
              <a key={label} href="#" style={{ color: '#3D4F6E', textDecoration: 'none', transition: 'color 150ms' }} className="hover:text-white">
                {label}
              </a>
            ))}
          </div>
          <p style={{ color: '#3D4F6E', fontSize: '0.75rem' }}>© 2025 Pixvite</p>
        </div>
      </footer>
    </main>
  )
}

/* ── Data ─────────────────────────────────────────────────── */

// Fan spread — cards laid out in a horizontal arc, each fully visible.
// left: absolute position of card LEFT EDGE; bottom: arc height (center highest).
// Slight tilt on outer cards creates a "dealt hand" feel without hiding any card.
const FAN_CARDS = [
  {
    id: 'unicorn',   emoji: '🦄', name: 'Unicorn',
    gradient: 'linear-gradient(160deg,#3b0764 0%,#9333ea 55%,#e879f9 100%)',
    glow: '147,51,234',
    left: 'calc(50% - 335px)', bottom: 0,
    rotation: '-12deg', scale: 0.88, zIndex: 1, opacity: 0.92,
    floatDelay: '0.4s', floatSpeed: 'fan-float-b',
  },
  {
    id: 'dinosaur',  emoji: '🦕', name: 'Dinosaur',
    gradient: 'linear-gradient(160deg,#052e16 0%,#166534 50%,#4ade80 100%)',
    glow: '74,222,128',
    left: 'calc(50% - 205px)', bottom: 14,
    rotation: '-6deg', scale: 0.96, zIndex: 3, opacity: 0.96,
    floatDelay: '0.8s', floatSpeed: 'fan-float-a',
  },
  {
    id: 'space',     emoji: '🚀', name: 'Outer Space',
    gradient: 'linear-gradient(160deg,#0f0a2e 0%,#3730a3 50%,#818cf8 100%)',
    glow: '129,140,248',
    left: 'calc(50% - 75px)', bottom: 26,
    rotation: '0deg', scale: 1.08, zIndex: 5, opacity: 1,
    floatDelay: '0s',  floatSpeed: 'fan-float-c',
  },
  {
    id: 'princess',  emoji: '👸', name: 'Princess',
    gradient: 'linear-gradient(160deg,#500724 0%,#db2777 55%,#fbcfe8 100%)',
    glow: '219,39,119',
    left: 'calc(50% + 55px)', bottom: 14,
    rotation: '6deg', scale: 0.96, zIndex: 3, opacity: 0.96,
    floatDelay: '1.1s', floatSpeed: 'fan-float-a',
  },
  {
    id: 'mermaid',   emoji: '🧜', name: 'Mermaid',
    gradient: 'linear-gradient(160deg,#082f49 0%,#0891b2 50%,#67e8f9 100%)',
    glow: '8,145,178',
    left: 'calc(50% + 185px)', bottom: 0,
    rotation: '12deg', scale: 0.88, zIndex: 1, opacity: 0.92,
    floatDelay: '0.6s', floatSpeed: 'fan-float-b',
  },
]

// Small pill badges for remaining free themes shown below the fan
const EXTRA_THEMES = [
  { emoji: '🦸', name: 'Superhero' },
  { emoji: '🌈', name: 'Rainbow' },
  { emoji: '🕹️', name: 'Gaming' },
  { emoji: '⚽', name: 'Sports' },
  { emoji: '🎂', name: '1st Birthday' },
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
    badge: 'Coming soon',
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
      { ok: true,  text: '10 free animated themes' },
      { ok: true,  text: 'Share via WhatsApp, Email or SMS' },
      { ok: true,  text: 'RSVP collection (up to 20)' },
      { ok: true,  text: '7-day dashboard access' },
      { ok: false, text: 'Guest photo uploads' },
      { ok: false, text: 'Photo ZIP download' },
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
      { ok: true,  text: 'All 24 themes unlocked' },
      { ok: true,  text: 'Share via WhatsApp, Email or SMS' },
      { ok: true,  text: 'Unlimited RSVPs' },
      { ok: true,  text: 'Guest photo uploads' },
      { ok: true,  text: 'Photo ZIP download' },
      { ok: true,  text: 'Guest list export' },
      { ok: true,  text: '30-day dashboard access' },
    ],
    cta: 'Get Party plan',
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
        background: popular ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
        border: popular ? '2px solid #F97316' : '1px solid rgba(255,255,255,0.08)',
        backdropFilter: popular ? 'blur(24px)' : 'blur(20px)',
        boxShadow: popular
          ? 'inset 0 1px 0 rgba(255,255,255,0.15), 0 16px 48px rgba(249,115,22,0.15), 0 4px 16px rgba(0,0,0,0.5)'
          : 'inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 20px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2)',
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
            background: '#F97316',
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
          color: '#FFFFFF',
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
          color: '#FFFFFF',
          marginBottom: 2,
          letterSpacing: '-0.02em',
        }}
      >
        {price}
      </div>
      <p style={{ fontSize: '0.75rem', fontWeight: 500, color: 'rgba(255,255,255,0.6)', marginBottom: 24 }}>{sub}</p>

      <ul style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 9 }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem' }}>
            <span
              style={{
                fontWeight: 700,
                color: f.ok ? '#FB923C' : 'rgba(255,255,255,0.3)',
                flexShrink: 0,
                marginTop: 1,
                fontSize: '0.8rem',
              }}
            >
              {f.ok ? '✓' : '–'}
            </span>
            <span style={{ fontWeight: 400, color: f.ok ? '#FFFFFF' : 'rgba(255,255,255,0.3)' }}>{f.text}</span>
          </li>
        ))}
      </ul>

      <Link
        href={ctaHref}
        className={`liquid-glass-btn${primary ? ' liquid-glass-btn-primary' : ''}`}
        style={{ width: '100%', fontSize: '0.88rem', padding: '11px 0' }}
      >
        {cta}
      </Link>
    </div>
  )
}
