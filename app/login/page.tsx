'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}

function LoginForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const searchParams = useSearchParams()
  const next = searchParams.get('next') ?? '/my-parties'

  const supabase = createClient()

  async function handleGoogle() {
    setGoogleLoading(true)
    setError('')
    const origin = window.location.origin
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` },
    })
    if (error) {
      setError(error.message)
      setGoogleLoading(false)
    }
  }

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    setError('')
    const origin = window.location.origin
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` },
    })
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      setSent(true)
    }
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        fontFamily: "'DM Sans', sans-serif",
        background: 'transparent',
      }}
    >
      {/* Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(32px) saturate(170%)',
          WebkitBackdropFilter: 'blur(32px) saturate(170%)',
          border: '1px solid rgba(255,255,255,0.90)',
          borderRadius: 24,
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.95), 0 24px 64px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)',
          padding: '44px 40px 40px',
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link
            href="/"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: '1.55rem',
              color: '#1A1827',
              letterSpacing: '-0.02em',
              textDecoration: 'none',
              display: 'inline-block',
            }}
          >
            Pixvite
          </Link>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontSize: '1.75rem',
            color: '#1A1827',
            letterSpacing: '-0.02em',
            textAlign: 'center',
            marginBottom: 8,
            lineHeight: 1.15,
          }}
        >
          Welcome back
        </h1>
        <p
          style={{
            textAlign: 'center',
            color: 'rgba(42,37,48,0.62)',
            fontSize: '0.9rem',
            marginBottom: 32,
            lineHeight: 1.5,
          }}
        >
          Sign in to manage your party invites
        </p>

        {/* Error */}
        {error && (
          <div
            role="alert"
            style={{
              background: 'rgba(200,90,8,0.08)',
              border: '1px solid rgba(200,90,8,0.25)',
              borderRadius: 10,
              padding: '10px 14px',
              marginBottom: 20,
              fontSize: '0.85rem',
              color: '#C85A08',
            }}
          >
            {error}
          </div>
        )}

        {/* Success state */}
        {sent ? (
          <div
            style={{
              textAlign: 'center',
              padding: '28px 20px',
              background: 'rgba(255,255,255,0.55)',
              border: '1px solid rgba(255,255,255,0.85)',
              borderRadius: 16,
            }}
          >
            {/* Envelope icon */}
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C85A08"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ display: 'block', margin: '0 auto 16px' }}
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 700,
                fontSize: '1.1rem',
                color: '#1A1827',
                marginBottom: 8,
              }}
            >
              Check your email
            </h2>
            <p style={{ color: 'rgba(42,37,48,0.62)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              We sent a magic link to{' '}
              <strong style={{ color: '#1A1827' }}>{email}</strong>
            </p>
            <button
              onClick={() => { setSent(false); setEmail('') }}
              style={{
                marginTop: 20,
                fontSize: '0.82rem',
                color: '#C85A08',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                textDecoration: 'underline',
                textUnderlineOffset: 2,
              }}
            >
              Use a different email
            </button>
          </div>
        ) : (
          <>
            {/* Google OAuth */}
            <button
              onClick={handleGoogle}
              disabled={googleLoading}
              className="liquid-glass-btn"
              style={{ width: '100%', marginBottom: 20, opacity: googleLoading ? 0.7 : 1 }}
              aria-label="Continue with Google"
            >
              {/* Google logo */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span>{googleLoading ? 'Redirecting…' : 'Continue with Google'}</span>
            </button>

            {/* Divider */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,0.09)' }} />
              <span style={{ fontSize: '0.78rem', color: 'rgba(42,37,48,0.45)', fontWeight: 500 }}>or</span>
              <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,0.09)' }} />
            </div>

            {/* Magic link form */}
            <form onSubmit={handleMagicLink}>
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'rgba(42,37,48,0.75)',
                  marginBottom: 6,
                }}
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                style={{
                  display: 'block',
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: '1.5px solid rgba(0,0,0,0.10)',
                  background: 'rgba(255,255,255,0.80)',
                  fontSize: '0.92rem',
                  color: '#1A1827',
                  fontFamily: "'DM Sans', sans-serif",
                  outline: 'none',
                  marginBottom: 12,
                  transition: 'border-color 150ms',
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(200,90,8,0.45)' }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(0,0,0,0.10)' }}
              />
              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="liquid-glass-btn liquid-glass-btn-primary"
                style={{
                  width: '100%',
                  opacity: loading || !email.trim() ? 0.65 : 1,
                  cursor: loading || !email.trim() ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? 'Sending…' : 'Send magic link'}
              </button>
            </form>
          </>
        )}
      </div>

      {/* Footer link */}
      <p
        style={{
          marginTop: 24,
          fontSize: '0.85rem',
          color: 'rgba(42,37,48,0.55)',
          textAlign: 'center',
        }}
      >
        Don&apos;t have an account?{' '}
        <Link
          href="/create"
          style={{
            color: '#C85A08',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Start free →
        </Link>
      </p>
    </main>
  )
}
