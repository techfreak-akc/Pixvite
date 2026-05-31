'use client'

// Design system — matches landing page
// Fonts: Cormorant Garamond (headings) · DM Sans (body)
// Colors: stone-900 #1C1917 · amber #B45309 · muted #78716C · border #EDE9E3
// Surfaces: white #FFFFFF · warm off-white #F9F8F6

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Sparkles, Check } from 'lucide-react'
import { ToastProvider, useToast } from '@/components/ui/Toast'
import { StepIndicator } from '@/components/create/StepIndicator'
import { ThemePicker } from '@/components/create/ThemePicker'
import { LayoutPicker } from '@/components/create/LayoutPicker'
import {
  PartyDetailsForm,
  HostDetailsForm,
  type PartyDetails,
  type HostDetails,
} from '@/components/create/PartyDetailsForm'
import { THEMES, getTheme } from '@/lib/themeConfig'
import { FREE_THEMES, PLANS, type LayoutType, type PlanType } from '@/types'
import { isEmail, formatPartyDate } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

const STEPS = ['Plan', 'Theme', 'Layout', 'Party', 'Host']

function CreateInner() {
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [sessionEmail, setSessionEmail] = useState<string | null>(null)

  const [plan, setPlan] = useState<PlanType>('free')
  const [themeId, setThemeId] = useState<string>(THEMES[0].id)
  const [layout, setLayout] = useState<LayoutType>('cinematic')
  const [details, setDetails] = useState<PartyDetails>({
    childName: '', age: '', date: '', time: '', location: '', message: '',
  })
  const [host, setHost] = useState<HostDetails>({
    hostName: '', hostEmail: '', hostPhone: '',
  })

  // Auto-fill host email from logged-in session
  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user?.email) {
        setSessionEmail(user.email)
        setHost((h) => ({ ...h, hostEmail: user.email! }))
      }
    })
  }, [])

  const theme = useMemo(() => getTheme(themeId), [themeId])

  function handlePlanChange(p: PlanType) {
    setPlan(p)
    if (p === 'free') {
      if (!FREE_THEMES.includes(themeId)) setThemeId('dinosaur')
      setLayout('cinematic')
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const stepErrors = {
    party: {
      ...(!details.childName.trim() && { childName: 'Required' }),
      ...(!details.age.trim() && { age: 'Required' }),
      ...(!details.date && { date: 'Required' }),
      ...(details.date && details.date < today && { date: 'Party date must be today or in the future' }),
      ...(!details.time && { time: 'Required' }),
      ...(!details.location.trim() && { location: 'Required' }),
    },
    host: {
      ...(!host.hostName.trim() && { hostName: 'Required' }),
      ...(!isEmail(host.hostEmail) && { hostEmail: 'Invalid email' }),
    },
  }
  const partyValid = Object.keys(stepErrors.party).length === 0
  const hostValid = Object.keys(stepErrors.host).length === 0

  function next() {
    if (step === 3 && !partyValid) { toast.push('Please fill in the required fields', 'error'); return }
    if (step === 4 && !hostValid) { toast.push('Please add your name and a valid email', 'error'); return }
    setStep((s) => Math.min(STEPS.length - 1, s + 1))
  }
  function prev() { setStep((s) => Math.max(0, s - 1)) }

  async function submit() {
    if (!partyValid || !hostValid) { toast.push('Please complete all required fields', 'error'); return }
    setSubmitting(true)
    try {
      const createRes = await fetch('/api/create-party', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...details, ...host, theme: themeId, layout, plan }),
      })
      const createBody = await createRes.json()
      if (!createRes.ok) {
        toast.push(createBody.error || 'Could not save party', 'error')
        setSubmitting(false); return
      }
      const partyId = createBody.partyId as string
      const accessToken = createBody.accessToken as string | null
      const successUrl = `/create/success?partyId=${partyId}${accessToken ? `&accessToken=${accessToken}` : ''}`
      if (plan === 'free') { window.location.href = successUrl; return }
      const checkoutRes = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ partyId, plan, accessToken }),
      })
      const checkoutBody = await checkoutRes.json()
      if (!checkoutRes.ok || !checkoutBody.url) {
        if (process.env.NODE_ENV !== 'production') {
          toast.push('Stripe not configured — skipping checkout (dev mode).', 'info')
          window.location.href = `/create/success?partyId=${partyId}`; return
        }
        toast.push(checkoutBody.error || 'Stripe error', 'error')
        setSubmitting(false); return
      }
      window.location.href = checkoutBody.url
    } catch (err) {
      console.error(err)
      toast.push('Something went wrong. Please try again.', 'error')
      setSubmitting(false)
    }
  }

  const submitLabel = plan === 'free'
    ? 'Create free invite'
    : `Pay & create — $${PLANS[plan].price.toFixed(2)}`

  return (
    <main style={{ background: 'transparent', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── NAV ── */}
      <header
        className="sticky top-0 z-50"
        style={{
          background: 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(28px) saturate(160%)',
          WebkitBackdropFilter: 'blur(28px) saturate(160%)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          boxShadow: '0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: '1.25rem',
              color: '#1A1827',
              letterSpacing: '-0.01em',
              textDecoration: 'none',
            }}
          >
            Pixvite
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'rgba(42,37,48,0.5)' }}>
              Step {step + 1} of {STEPS.length}
            </span>
            <div
              style={{
                width: 80,
                height: 4,
                background: 'rgba(0,0,0,0.08)',
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${((step + 1) / STEPS.length) * 100}%`,
                  background: '#F97316',
                  borderRadius: 2,
                  transition: 'width 300ms ease',
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-8 pb-16">

        {/* Step dots */}
        <div className="mb-8">
          <StepIndicator steps={STEPS} current={step} />
        </div>

        {/* Card */}
        <div
          style={{
            background: 'rgba(255,255,255,0.72)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.5)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
            padding: '2rem',
          }}
        >
          {step === 0 && (
            <Section title="Choose your plan" subtitle="Start free — upgrade anytime for more features.">
              <PlanPicker value={plan} onChange={handlePlanChange} />
            </Section>
          )}
          {step === 1 && (
            <Section title="Pick a theme" subtitle="Choose what your kid loves. Each theme has a unique animated invite.">
              <ThemePicker value={themeId} onChange={setThemeId} plan={plan} />
            </Section>
          )}
          {step === 2 && (
            <Section title="Pick a layout" subtitle="How do you want guests to experience the invite?">
              <LayoutPicker value={layout} onChange={setLayout} plan={plan} />
            </Section>
          )}
          {step === 3 && (
            <Section title="Party details" subtitle="The basics. Guests see all of this on the invite.">
              <PartyDetailsForm
                value={details}
                onChange={(next) => setDetails((d) => ({ ...d, ...next }))}
                errors={stepErrors.party}
              />
            </Section>
          )}
          {step === 4 && (
            <Section title="Your details" subtitle="So we can send RSVP notifications to the right inbox.">
              <HostDetailsForm
                value={host}
                onChange={(next) => setHost((h) => ({ ...h, ...next }))}
                errors={stepErrors.host}
                lockedEmail={sessionEmail ?? undefined}
              />
              <Summary
                themeName={theme?.name || ''}
                themeEmoji={theme?.emoji || '🎉'}
                layout={layout}
                plan={plan}
                childName={details.childName}
                age={details.age}
                date={details.date}
                time={details.time}
                location={details.location}
              />
            </Section>
          )}

          {/* Navigation buttons */}
          <div
            className="flex items-center justify-between gap-3 mt-8 pt-6"
            style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}
          >
            <button
              onClick={prev}
              disabled={step === 0 || submitting}
              className="flex items-center gap-2 font-semibold transition-all disabled:opacity-40"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                background: 'rgba(255,255,255,0.5)',
                backdropFilter: 'blur(12px)',
                borderRadius: 8,
                border: '1px solid rgba(0,0,0,0.10)',
                padding: '0.6rem 1.4rem',
                color: '#1A1827',
                fontSize: '0.9rem',
                cursor: step === 0 || submitting ? 'not-allowed' : 'pointer',
              }}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={next}
                disabled={submitting}
                className="flex items-center gap-2 font-semibold text-white transition-all hover:scale-[1.02] active:scale-95"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  background: '#F97316',
                  borderRadius: 8,
                  border: 'none',
                  boxShadow: '0 4px 18px rgba(249,115,22,0.28)',
                  padding: '0.6rem 1.6rem',
                  fontSize: '0.9rem',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                }}
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={submitting}
                className="flex items-center gap-2 font-semibold text-white transition-all hover:scale-[1.02] active:scale-95"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  background: '#F97316',
                  borderRadius: 8,
                  border: 'none',
                  boxShadow: '0 6px 24px rgba(249,115,22,0.35)',
                  padding: '0.65rem 1.8rem',
                  fontSize: '0.95rem',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  opacity: submitting ? 0.7 : 1,
                }}
              >
                <Sparkles className="w-5 h-5" />
                {submitting ? 'Creating…' : submitLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

/* ── Sub-components ─────────────────────────────────────────── */

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div>
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(1.4rem, 4vw, 1.9rem)',
          color: '#1C1917',
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: '-0.015em',
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-1.5" style={{ color: '#78716C', fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif" }}>
          {subtitle}
        </p>
      )}
      <div className="mt-6">{children}</div>
    </div>
  )
}

function PlanPicker({ value, onChange }: { value: PlanType; onChange: (p: PlanType) => void }) {
  const plans: {
    id: PlanType; label: string; price: string; badge?: string
    features: string[]; cta: string; note?: string
  }[] = [
    {
      id: 'free',
      label: 'Free',
      price: '$0',
      features: ['10 animated themes', 'Cinematic layout', 'Up to 20 RSVPs', '7-day dashboard'],
      cta: 'Start Free',
      note: 'No credit card needed',
    },
    {
      id: 'party',
      label: 'Party',
      price: '$9.99',
      badge: 'Most Popular',
      features: ['All 24 themes unlocked', 'Unlimited RSVPs', 'Guest photo uploads + ZIP download', '30-day dashboard', 'Guest list export'],
      cta: 'Choose Party',
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
      {plans.map((p) => {
        const selected = value === p.id
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className="relative p-5 text-left flex flex-col transition-all hover:shadow-md"
            style={{
              borderRadius: 12,
              border: selected ? '2px solid #B45309' : '1.5px solid #EDE9E3',
              background: selected ? '#FFFBEB' : '#FFFFFF',
              boxShadow: selected
                ? '0 4px 20px rgba(249,115,22,0.14)'
                : '0 2px 8px rgba(0,0,0,0.04)',
              cursor: 'pointer',
            }}
          >
            {p.badge && (
              <span
                className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest font-bold text-white px-3 py-1 rounded-full whitespace-nowrap"
                style={{ background: '#F97316', boxShadow: '0 3px 10px rgba(249,115,22,0.3)' }}
              >
                {p.badge}
              </span>
            )}

            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1.05rem', color: '#1C1917', marginBottom: 2 }}>
              {p.label}
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '2rem', color: '#1C1917', marginBottom: 12, letterSpacing: '-0.02em' }}>
              {p.price}
            </div>

            <ul className="space-y-1.5 flex-1" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', color: '#78716C' }}>
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: '#B45309' }} />
                  {f}
                </li>
              ))}
            </ul>

            {p.note && (
              <p style={{ fontSize: '0.75rem', color: '#A8A29E', marginTop: 10, fontFamily: "'DM Sans', sans-serif" }}>
                {p.note}
              </p>
            )}

            <div
              className="mt-4 w-full text-center py-2 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: selected ? '#B45309' : 'transparent',
                color: selected ? '#FFFFFF' : '#B45309',
                border: selected ? 'none' : '1.5px solid #B45309',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {selected ? '✓ Selected' : p.cta}
            </div>
          </button>
        )
      })}
    </div>
  )
}

function Summary({ themeName, themeEmoji, layout, plan, childName, age, date, time, location }: {
  themeName: string; themeEmoji: string; layout: string; plan: PlanType
  childName: string; age: string; date: string; time: string; location: string
}) {
  return (
    <div
      className="mt-6 p-5"
      style={{
        background: '#FFFBEB',
        borderRadius: 12,
        border: '1.5px solid #FDE68A',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div
        style={{ fontWeight: 700, marginBottom: 10, color: '#B45309', fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem' }}
      >
        Order summary
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <Row label="Plan" value={`${PLANS[plan].name} — ${plan === 'free' ? 'Free' : `$${PLANS[plan].price.toFixed(2)}`}`} />
        <Row label="Theme" value={`${themeEmoji} ${themeName}`} />
        <Row label="Layout" value={layout} />
        <Row label="For" value={`${childName || '—'}${age ? `, age ${age}` : ''}`} />
        <Row label="When" value={date ? `${formatPartyDate(date)}${time ? ` at ${time}` : ''}` : '—'} />
        <Row label="Where" value={location || '—'} />
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex text-sm">
      <span className="w-20" style={{ color: '#A8A29E', fontWeight: 500 }}>{label}</span>
      <span className="flex-1" style={{ color: '#1C1917', fontWeight: 500 }}>{value}</span>
    </div>
  )
}

export default function CreatePage() {
  return (
    <ToastProvider>
      <CreateInner />
    </ToastProvider>
  )
}
