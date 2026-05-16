'use client'

import { useState, useMemo } from 'react'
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
import { Button } from '@/components/ui/Button'
import { THEMES, getTheme } from '@/lib/themeConfig'
import { FREE_THEMES, PLANS, type LayoutType, type PlanType } from '@/types'
import { cn, isEmail, formatPartyDate } from '@/lib/utils'

// Plan is step 0 now — steps are Plan, Theme, Layout, Party, Host
const STEPS = ['Plan', 'Theme', 'Layout', 'Party', 'Host']

function CreateInner() {
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const [plan, setPlan] = useState<PlanType>('free')
  const [themeId, setThemeId] = useState<string>(THEMES[0].id)
  const [layout, setLayout] = useState<LayoutType>('cinematic')
  const [details, setDetails] = useState<PartyDetails>({
    childName: '',
    age: '',
    date: '',
    time: '',
    location: '',
    message: '',
  })
  const [host, setHost] = useState<HostDetails>({
    hostName: '',
    hostEmail: '',
    hostPhone: '',
  })

  const theme = useMemo(() => getTheme(themeId), [themeId])

  // When plan changes to free, reset to a free theme/layout if needed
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

  function prev() {
    setStep((s) => Math.max(0, s - 1))
  }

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
        if (createBody.error === 'free_limit_reached') {
          toast.push('You\'ve already used your free invite. Upgrade to Party or Premium to create more.', 'error')
        } else {
          toast.push(createBody.error || 'Could not save party', 'error')
        }
        setSubmitting(false)
        return
      }

      const partyId = createBody.partyId as string

      // Free plan — skip Stripe, go straight to success
      if (plan === 'free') {
        window.location.href = `/create/success?partyId=${partyId}`
        return
      }

      // Paid plan — create Stripe checkout
      const checkoutRes = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ partyId, plan }),
      })
      const checkoutBody = await checkoutRes.json()

      if (!checkoutRes.ok || !checkoutBody.url) {
        if (process.env.NODE_ENV !== 'production') {
          toast.push('Stripe not configured — skipping checkout (dev mode).', 'info')
          window.location.href = `/create/success?partyId=${partyId}`
          return
        }
        toast.push(checkoutBody.error || 'Stripe error', 'error')
        setSubmitting(false)
        return
      }

      window.location.href = checkoutBody.url
    } catch (err) {
      console.error(err)
      toast.push('Something went wrong. Please try again.', 'error')
      setSubmitting(false)
    }
  }

  const submitLabel = plan === 'free'
    ? 'Create free invite 🎉'
    : `Pay & create invite — $${PLANS[plan].price.toFixed(2)}`

  return (
    <main style={{ background: 'linear-gradient(180deg, #fff5f9 0%, #ffffff 60%)', minHeight: '100vh', fontFamily: "'Nunito', sans-serif" }}>
      <header className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🎉</span>
          <span
            className="font-extrabold text-xl"
            style={{ fontFamily: "'Fredoka', sans-serif", color: '#DB2777' }}
          >
            Pixvite
          </span>
        </Link>
        <span
          className="text-sm font-bold px-4 py-1.5 rounded-full"
          style={{
            fontFamily: "'Nunito', sans-serif",
            color: '#DB2777',
            background: '#fdf2f8',
            border: '2px solid rgba(244,114,182,0.25)',
            boxShadow: '0 2px 8px rgba(219,39,119,0.08)',
          }}
        >
          Step {step + 1} / {STEPS.length}
        </span>
      </header>

      <div className="max-w-3xl mx-auto px-6 pb-10">
        <div className="mb-8">
          <StepIndicator steps={STEPS} current={step} />
        </div>

        <div
          style={{
            background: '#fff',
            borderRadius: 24,
            border: '3px solid rgba(244,114,182,0.18)',
            boxShadow: 'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(219,39,119,0.12)',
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

          <div
            className="flex items-center justify-between gap-3 mt-8 pt-6"
            style={{ borderTop: '2px solid rgba(244,114,182,0.12)' }}
          >
            <button
              onClick={prev}
              disabled={step === 0 || submitting}
              className="flex items-center gap-2 font-bold transition-all disabled:opacity-40"
              style={{
                fontFamily: "'Nunito', sans-serif",
                background: '#fff',
                borderRadius: 9999,
                border: '3px solid rgba(244,114,182,0.3)',
                boxShadow: '0 4px 16px rgba(219,39,119,0.08)',
                padding: '0.55rem 1.4rem',
                color: '#DB2777',
                cursor: step === 0 || submitting ? 'not-allowed' : 'pointer',
              }}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <button
                onClick={next}
                disabled={submitting}
                className="flex items-center gap-2 font-bold text-white transition-all"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                  borderRadius: 9999,
                  border: '3px solid rgba(255,255,255,0.3)',
                  boxShadow: 'inset -2px -3px 8px rgba(0,0,0,0.15), 0 6px 20px rgba(219,39,119,0.4)',
                  padding: '0.55rem 1.6rem',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                }}
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={submitting}
                className="flex items-center gap-2 font-bold text-white transition-all"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                  borderRadius: 9999,
                  border: '3px solid rgba(255,255,255,0.3)',
                  boxShadow: 'inset -2px -3px 8px rgba(0,0,0,0.15), 0 6px 20px rgba(219,39,119,0.4)',
                  padding: '0.65rem 1.8rem',
                  fontSize: '1rem',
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

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div>
      <h1
        style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: 'clamp(1.4rem, 4vw, 2rem)',
          color: '#1e293b',
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className="mt-1"
          style={{ fontFamily: "'Nunito', sans-serif", color: '#64748b' }}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-6">{children}</div>
    </div>
  )
}

function PlanPicker({ value, onChange }: { value: PlanType; onChange: (p: PlanType) => void }) {
  const plans: { id: PlanType; label: string; price: string; badge?: string; features: string[]; cta: string; note?: string; color: string }[] = [
    {
      id: 'free',
      label: 'Try Free',
      price: '$0',
      features: ['3 themes (Dino, Rainbow, 1st Birthday)', 'Cinematic layout only', 'Up to 20 RSVPs', '7-day dashboard', 'Pixvite watermark'],
      cta: 'Start Free',
      note: 'No credit card needed',
      color: 'slate',
    },
    {
      id: 'party',
      label: 'Party 🎉',
      price: '$9.99',
      badge: 'Most Popular',
      features: ['All 30 themes', 'All 3 layouts', 'Unlimited RSVPs', 'Guest photo uploads + download', '30-day dashboard'],
      cta: 'Choose Party',
      color: 'pink',
    },
    {
      id: 'premium',
      label: 'Premium ⭐',
      price: '$19.99',
      features: ['Everything in Party', 'Live TV photo wall', 'Unlimited photos', 'Dashboard forever'],
      cta: 'Choose Premium',
      color: 'violet',
    },
  ]

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {plans.map((p) => {
        const selected = value === p.id

        const cardStyle: React.CSSProperties = selected
          ? p.color === 'pink'
            ? {
                borderRadius: 20,
                border: '3px solid #ec4899',
                boxShadow: '0 0 0 4px rgba(236,72,153,0.12), 0 8px 24px rgba(219,39,119,0.15)',
                background: '#fff',
              }
            : p.color === 'violet'
            ? {
                borderRadius: 20,
                border: '3px solid #8b5cf6',
                boxShadow: '0 0 0 4px rgba(139,92,246,0.12), 0 8px 24px rgba(139,92,246,0.15)',
                background: '#fff',
              }
            : {
                borderRadius: 20,
                border: '3px solid #64748b',
                boxShadow: '0 0 0 4px rgba(100,116,139,0.1), 0 8px 24px rgba(0,0,0,0.08)',
                background: '#fff',
              }
          : {
              borderRadius: 20,
              border: '2px solid rgba(244,114,182,0.15)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
              background: '#fff',
            }

        const ctaStyle: React.CSSProperties = selected
          ? p.color === 'pink'
            ? {
                background: 'linear-gradient(135deg, #ec4899, #db2777)',
                color: '#fff',
                borderRadius: 12,
                padding: '0.6rem',
                fontWeight: 700,
                fontSize: '0.875rem',
                border: 'none',
                boxShadow: '0 4px 12px rgba(219,39,119,0.3)',
              }
            : p.color === 'violet'
            ? {
                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                color: '#fff',
                borderRadius: 12,
                padding: '0.6rem',
                fontWeight: 700,
                fontSize: '0.875rem',
                border: 'none',
                boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
              }
            : {
                background: '#1e293b',
                color: '#fff',
                borderRadius: 12,
                padding: '0.6rem',
                fontWeight: 700,
                fontSize: '0.875rem',
                border: 'none',
              }
          : {
              background: '#f1f5f9',
              color: '#64748b',
              borderRadius: 12,
              padding: '0.6rem',
              fontWeight: 700,
              fontSize: '0.875rem',
              border: 'none',
            }

        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className="relative p-5 text-left flex flex-col transition-all"
            style={cardStyle}
          >
            {p.badge && (
              <span
                className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-wider font-bold text-white px-3 py-1 rounded-full whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, #ec4899, #db2777)',
                  boxShadow: '0 4px 12px rgba(219,39,119,0.35)',
                  fontFamily: "'Nunito', sans-serif",
                }}
              >
                {p.badge}
              </span>
            )}
            <div
              className="font-bold text-lg"
              style={{ fontFamily: "'Fredoka', sans-serif", color: '#1e293b' }}
            >
              {p.label}
            </div>
            <div
              className="text-3xl font-extrabold mt-1 mb-3"
              style={{ fontFamily: "'Fredoka', sans-serif", color: '#1e293b' }}
            >
              {p.price}
            </div>
            <ul
              className="space-y-1.5 text-sm flex-1"
              style={{ fontFamily: "'Nunito', sans-serif", color: '#475569' }}
            >
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            {p.note && (
              <p
                className="text-xs mt-3"
                style={{ fontFamily: "'Nunito', sans-serif", color: '#94a3b8' }}
              >
                {p.note}
              </p>
            )}
            <div
              className="mt-4 w-full text-center transition-all"
              style={ctaStyle}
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
      className="mt-6 p-4 text-sm space-y-1"
      style={{
        background: '#fdf2f8',
        borderRadius: 16,
        border: '2px solid rgba(244,114,182,0.2)',
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      <div
        className="font-semibold mb-1"
        style={{ color: '#DB2777', fontFamily: "'Fredoka', sans-serif", fontSize: '1rem' }}
      >
        Quick recap
      </div>
      <Row label="Plan" value={`${PLANS[plan].name} — ${plan === 'free' ? 'Free' : `$${PLANS[plan].price.toFixed(2)}`}`} />
      <Row label="Theme" value={`${themeEmoji} ${themeName}`} />
      <Row label="Layout" value={layout} />
      <Row label="For" value={`${childName || '—'}${age ? `, age ${age}` : ''}`} />
      <Row label="When" value={date ? `${formatPartyDate(date)}${time ? ` at ${time}` : ''}` : '—'} />
      <Row label="Where" value={location || '—'} />
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex">
      <span className="w-20" style={{ color: '#94a3b8' }}>{label}</span>
      <span className="flex-1" style={{ color: '#334155' }}>{value}</span>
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
