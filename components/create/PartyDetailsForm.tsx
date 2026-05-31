// components/create/PartyDetailsForm.tsx
'use client'

import { Input, Textarea } from '@/components/ui/Input'

export interface PartyDetails {
  childName: string
  age: string
  date: string
  time: string
  location: string
  message: string
}

interface Props {
  value: PartyDetails
  onChange: (next: Partial<PartyDetails>) => void
  errors: Partial<Record<keyof PartyDetails, string>>
}

export function PartyDetailsForm({ value, onChange, errors }: Props) {
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Child's name"
          value={value.childName}
          onChange={(e) => onChange({ childName: e.target.value })}
          placeholder="e.g. Mia"
          error={errors.childName}
        />
        <Input
          label="Turning"
          type="number"
          min={0}
          max={120}
          value={value.age}
          onChange={(e) => onChange({ age: e.target.value })}
          placeholder="e.g. 4"
          error={errors.age}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Party date"
          type="date"
          value={value.date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => onChange({ date: e.target.value })}
          error={errors.date}
        />
        <Input
          label="Time"
          type="time"
          value={value.time}
          onChange={(e) => onChange({ time: e.target.value })}
          error={errors.time}
        />
      </div>

      <Input
        label="Location"
        value={value.location}
        onChange={(e) => onChange({ location: e.target.value })}
        placeholder="123 Sunshine Lane, Springfield"
        error={errors.location}
      />

      <Textarea
        label="Personal message (optional)"
        value={value.message}
        onChange={(e) => onChange({ message: e.target.value })}
        placeholder="Bring your dancing shoes! 🎶"
        hint="This shows on the invite. Keep it short and sweet."
      />
    </div>
  )
}

export interface HostDetails {
  hostName: string
  hostEmail: string
  hostPhone: string
}

interface HostProps {
  value: HostDetails
  onChange: (next: Partial<HostDetails>) => void
  errors: Partial<Record<keyof HostDetails, string>>
  lockedEmail?: string
}

export function HostDetailsForm({ value, onChange, errors, lockedEmail }: HostProps) {
  return (
    <div className="grid gap-4">
      <Input
        label="Your name"
        value={value.hostName}
        onChange={(e) => onChange({ hostName: e.target.value })}
        placeholder="e.g. Sarah Chen"
        error={errors.hostName}
      />
      {lockedEmail ? (
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'rgba(42,37,48,0.75)',
              marginBottom: 6,
            }}
          >
            Your email
          </label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '11px 14px',
              borderRadius: 10,
              border: '1.5px solid rgba(0,0,0,0.08)',
              background: 'rgba(0,0,0,0.03)',
              fontSize: '0.92rem',
              color: 'rgba(42,37,48,0.65)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span style={{ flex: 1 }}>{lockedEmail}</span>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#C85A08',
                background: 'rgba(200,90,8,0.08)',
                border: '1px solid rgba(200,90,8,0.15)',
                borderRadius: 100,
                padding: '2px 8px',
              }}
            >
              Verified
            </span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'rgba(42,37,48,0.45)', marginTop: 5 }}>
            Matched to your account — RSVP notifications go here.
          </p>
        </div>
      ) : (
        <Input
          label="Your email"
          type="email"
          value={value.hostEmail}
          onChange={(e) => onChange({ hostEmail: e.target.value })}
          placeholder="you@example.com"
          hint="We'll email you when guests RSVP."
          error={errors.hostEmail}
        />
      )}
      <Input
        label="Phone (optional)"
        type="tel"
        value={value.hostPhone}
        onChange={(e) => onChange({ hostPhone: e.target.value })}
        placeholder="(555) 123-4567"
      />
    </div>
  )
}
