// app/api/create-party/route.ts
//
// POST /api/create-party
// Body: { childName, age, theme, layout, date, time, location, message,
//          hostName, hostEmail, hostPhone, plan }

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { generatePartyId } from '@/lib/generatePartyId'
import { isEmail } from '@/lib/utils'
import { sendPartyCreated } from '@/lib/emails'
import type { LayoutType, PlanType } from '@/types'

export const runtime = 'nodejs'

interface CreateBody {
  childName?: string
  age?: number | string
  theme?: string
  layout?: LayoutType
  date?: string
  time?: string
  location?: string
  message?: string
  hostName?: string
  hostEmail?: string
  hostPhone?: string
  plan?: PlanType
}

export async function POST(req: Request) {
  let body: CreateBody
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const errors: Record<string, string> = {}
  const childName = (body.childName || '').trim()
  if (!childName) errors.childName = 'Required'
  const age = Number(body.age)
  if (!Number.isFinite(age) || age < 0 || age > 120)
    errors.age = 'Must be a number 0–120'
  const theme = (body.theme || '').trim()
  if (!theme) errors.theme = 'Required'
  const layout = (body.layout || 'cinematic') as LayoutType
  const date = (body.date || '').trim()
  if (!date) errors.date = 'Required'
  const time = (body.time || '').trim()
  if (!time) errors.time = 'Required'
  const location = (body.location || '').trim()
  if (!location) errors.location = 'Required'
  const hostName = (body.hostName || '').trim()
  if (!hostName) errors.hostName = 'Required'
  const hostEmail = (body.hostEmail || '').trim().toLowerCase()
  if (!hostEmail || !isEmail(hostEmail)) errors.hostEmail = 'Invalid email'
  const plan = (body.plan || 'free') as PlanType
  if (!['free', 'party', 'premium'].includes(plan)) errors.plan = 'Invalid plan'

  if (Object.keys(errors).length) {
    return NextResponse.json({ error: 'Validation failed', errors }, { status: 422 })
  }

  const supabase = createServiceClient()

  const partyId = generatePartyId(childName, theme)

  const partyDateIso = (() => {
    try {
      const d = new Date(`${date}T${time}:00`)
      return Number.isNaN(d.getTime()) ? null : d.toISOString()
    } catch {
      return null
    }
  })()

  // Set dashboard expiry
  const dashboardExpiresAt = (() => {
    if (plan === 'premium') return null
    const d = new Date()
    d.setDate(d.getDate() + (plan === 'party' ? 30 : 7))
    return d.toISOString()
  })()

  const { error } = await supabase.from('parties').insert({
    id: partyId,
    child_name: childName,
    age,
    theme,
    layout,
    date,
    time,
    location,
    message: body.message?.trim() || null,
    host_name: hostName,
    host_email: hostEmail,
    host_phone: body.hostPhone?.trim() || null,
    plan,
    stripe_paid: plan === 'free', // free tier skips payment
    dashboard_expires_at: dashboardExpiresAt,
    rsvp_count: 0,
    party_date: partyDateIso,
  })

  if (error) {
    console.error('[create-party]', error)
    return NextResponse.json(
      { error: 'Could not save party', detail: error.message },
      { status: 500 }
    )
  }

  // Upsert a persistent access token for this host email
  const { data: tokenRow } = await supabase
    .from('host_tokens')
    .upsert({ email: hostEmail }, { onConflict: 'email', ignoreDuplicates: false })
    .select('token')
    .single()

  const accessToken = tokenRow?.token ?? null

  // Email the host their invite link + personal access link
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  void sendPartyCreated({
    hostEmail,
    hostName,
    childName,
    inviteUrl: `${appUrl}/party/${partyId}`,
    dashboardUrl: `${appUrl}/dashboard/${partyId}`,
    accessLink: accessToken ? `${appUrl}/access/${accessToken}` : `${appUrl}/my-parties`,
  })

  return NextResponse.json({ partyId, accessToken })
}
