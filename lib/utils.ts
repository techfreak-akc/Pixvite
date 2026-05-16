// lib/utils.ts
// Small shared utilities.

import type { ClassValue } from './classvalue'

/**
 * Tiny classnames helper. Drops nullish / falsy values and joins with spaces.
 * Avoids pulling in clsx for one helper.
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = []
  for (const input of inputs) {
    if (!input) continue
    if (typeof input === 'string' || typeof input === 'number') {
      out.push(String(input))
      continue
    }
    if (Array.isArray(input)) {
      const r = cn(...input)
      if (r) out.push(r)
      continue
    }
    if (typeof input === 'object') {
      for (const [key, value] of Object.entries(input)) {
        if (value) out.push(key)
      }
    }
  }
  return out.join(' ')
}

/** Public app URL (uses NEXT_PUBLIC_APP_URL or falls back to localhost). */
export function appUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
}

/** Returns true if a string looks like an email. Cheap check, good enough. */
export function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
}

/** Format a yyyy-mm-dd date string as "Saturday, June 14, 2026". */
export function formatPartyDate(date: string): string {
  if (!date) return ''
  // Treat the date as local (no tz) so we don't shift days near midnight.
  const [y, m, d] = date.split('-').map(Number)
  if (!y || !m || !d) return date
  const dt = new Date(y, m - 1, d)
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/** Friendly relative countdown ("3 days", "today", "in 2 weeks"). */
export function daysUntil(date: string): {
  days: number
  label: string
} {
  if (!date) return { days: 0, label: '' }
  const [y, m, d] = date.split('-').map(Number)
  if (!y || !m || !d) return { days: 0, label: '' }
  const target = new Date(y, m - 1, d).getTime()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((target - today.getTime()) / 86_400_000)
  let label = ''
  if (diff === 0) label = 'today!'
  else if (diff === 1) label = 'tomorrow'
  else if (diff < 0) label = `${Math.abs(diff)} day${diff === -1 ? '' : 's'} ago`
  else if (diff < 7) label = `in ${diff} days`
  else if (diff < 30)
    label = `in ${Math.round(diff / 7)} week${diff < 14 ? '' : 's'}`
  else label = `in ${Math.round(diff / 30)} months`
  return { days: diff, label }
}

/**
 * Decide what experience to show on a party URL based on the party date.
 * - invite  → before the party (RSVP)
 * - photos  → on party day (upload photos)
 * - gallery → after the party (download memories)
 */
export function getPartyMode(date: string): 'invite' | 'photos' | 'gallery' {
  if (!date) return 'invite'
  const [y, m, d] = date.split('-').map(Number)
  if (!y || !m || !d) return 'invite'
  const party = new Date(y, m - 1, d)
  party.setHours(0, 0, 0, 0)
  const dayAfter = new Date(party)
  dayAfter.setDate(dayAfter.getDate() + 1)
  const now = new Date()
  if (now < party) return 'invite'
  if (now < dayAfter) return 'photos'
  return 'gallery'
}

/** Build a guest-share invite URL. */
export function inviteUrl(partyId: string): string {
  return `${appUrl()}/party/${partyId}`
}

/** Build a wall (TV) URL. */
export function wallUrl(partyId: string): string {
  return `${appUrl()}/party/${partyId}/wall`
}

/** Build a host-dashboard URL. */
export function dashboardUrl(partyId: string): string {
  return `${appUrl()}/dashboard/${partyId}`
}
