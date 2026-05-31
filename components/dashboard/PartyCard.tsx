'use client'

import Link from 'next/link'
import { inviteUrl, dashboardUrl } from '@/lib/utils'

const THEME_EMOJI: Record<string, string> = {
  dinosaur: '🦕', unicorn: '🦄', mermaid: '🧜', princess: '👸',
  space: '🚀', superhero: '🦸', rainbow: '🌈', gaming: '🕹️',
  sports: '⚽', 'first-birthday': '🎂', pirate: '🏴‍☠️', fairy: '🧚',
  dragon: '🐉', safari: '🦁', ocean: '🌊', circus: '🎪',
  'ice-cream': '🍦', butterfly: '🦋', 'outer-space': '🌌',
  halloween: '🎃', christmas: '🎄', 'under-the-sea': '🐠',
  jungle: '🌿', cars: '🏎️',
}

const PLAN_LABELS: Record<string, string> = {
  free: 'Free', party: 'Party', premium: 'Premium',
}

export type Party = {
  id: string
  child_name: string
  age: number | null
  theme: string
  party_date: string | null
  plan: string
  rsvp_count: number
  created_at: string
}

function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return String(n) + (s[(v - 20) % 10] || s[v] || s[0])
}

export function PartyCard({ party }: { party: Party }) {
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
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.95), 0 6px 28px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
        overflow: 'hidden',
        transition: 'transform 220ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 220ms ease',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(-3px)'
        el.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.95), 0 12px 36px rgba(0,0,0,0.09), 0 4px 12px rgba(0,0,0,0.06)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.95), 0 6px 28px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)'
      }}
    >
      {/* Card header */}
      <div style={{ background: 'rgba(255,255,255,0.45)', borderBottom: '1px solid rgba(0,0,0,0.05)', padding: '20px 22px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(200,90,8,0.08)', border: '1px solid rgba(200,90,8,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }} aria-hidden="true">
          {emoji}
        </div>
        <div style={{ minWidth: 0 }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1.05rem', color: '#1A1827', letterSpacing: '-0.01em', marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {party.child_name}{party.age != null ? `'s ${ordinal(party.age)} Birthday` : "'s Party"}
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'rgba(42,37,48,0.55)', marginBottom: 0 }}>{dateLabel}</p>
        </div>
      </div>

      {/* Stats + actions */}
      <div style={{ padding: '14px 22px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.8rem', color: 'rgba(42,37,48,0.65)', background: 'rgba(0,0,0,0.04)', borderRadius: 100, padding: '3px 10px', fontWeight: 500 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            {party.rsvp_count ?? 0} RSVPs
          </span>
          <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: isPaid ? '#C85A08' : 'rgba(42,37,48,0.50)', background: isPaid ? 'rgba(200,90,8,0.09)' : 'rgba(0,0,0,0.05)', border: `1px solid ${isPaid ? 'rgba(200,90,8,0.18)' : 'rgba(0,0,0,0.08)'}`, borderRadius: 100, padding: '3px 9px' }}>
            {planLabel}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <Link href={inviteUrl(party.id)} target="_blank" rel="noopener noreferrer" className="liquid-glass-btn liquid-glass-btn-sm" style={{ flex: 1, fontSize: '0.8rem', padding: '8px 0', justifyContent: 'center' }}>
            View invite
          </Link>
          <Link href={dashboardUrl(party.id)} className="liquid-glass-btn liquid-glass-btn-sm liquid-glass-btn-primary" style={{ flex: 1, fontSize: '0.8rem', padding: '8px 0', justifyContent: 'center' }}>
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
