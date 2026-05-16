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
}

export function HostDetailsForm({ value, onChange, errors }: HostProps) {
  return (
    <div className="grid gap-4">
      <Input
        label="Your name"
        value={value.hostName}
        onChange={(e) => onChange({ hostName: e.target.value })}
        placeholder="e.g. Sarah Chen"
        error={errors.hostName}
      />
      <Input
        label="Your email"
        type="email"
        value={value.hostEmail}
        onChange={(e) => onChange({ hostEmail: e.target.value })}
        placeholder="you@example.com"
        hint="We'll email you when guests RSVP."
        error={errors.hostEmail}
      />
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
