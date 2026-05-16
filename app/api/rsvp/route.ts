// app/api/rsvp/route.ts
//
// POST /api/rsvp
// Body: { partyId, guestName, attending, guestCount, message, guestEmail? }

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { sendRsvpNotification, sendGuestConfirmation } from '@/lib/emails'
import { dashboardUrl, inviteUrl } from '@/lib/utils'
import { MAX_RSVPS } from '@/lib/planAccess'

export const runtime = 'nodejs'

interface Body {
  partyId?: string
  guestName?: string
  attending?: boolean
  guestCount?: number | string
  message?: string
  guestEmail?: string
}

export async function POST(req: Request) {
  let body: Body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const errors: Record<string, string> = {}
  const partyId = (body.partyId || '').trim()
  if (!partyId) errors.partyId = 'Required'
  const guestName = (body.guestName || '').trim()
  if (!guestName) errors.guestName = 'Required'
  if (typeof body.attending !== 'boolean') errors.attending = 'Required'
  const guestCount = Math.max(1, Math.min(20, Number(body.guestCount ?? 1)))
  const guestEmail = (body.guestEmail || '').trim() || null

  if (Object.keys(errors).length) {
    return NextResponse.json({ error: 'Validation failed', errors }, { status: 422 })
  }

  const supabase = createServiceClient()

  const { data: party, error: partyErr } = await supabase
    .from('parties')
    .select('id, child_name, host_email, host_name, plan, rsvp_count, dashboard_expires_at, date, time, location')
    .eq('id', partyId)
    .single()

  if (partyErr || !party) {
    return NextResponse.json({ error: 'Party not found' }, { status: 404 })
  }

  // Check if invite has expired
  if (party.dashboard_expires_at && new Date(party.dashboard_expires_at) < new Date()) {
    return NextResponse.json({ error: 'invite_expired' }, { status: 410 })
  }

  // Enforce plan RSVP limits
  const maxRsvps = MAX_RSVPS[party.plan] ?? MAX_RSVPS.free
  if (isFinite(maxRsvps) && (party.rsvp_count ?? 0) >= maxRsvps) {
    return NextResponse.json({ error: 'rsvp_limit_reached' }, { status: 403 })
  }

  // Duplicate RSVP check (case-insensitive)
  const { data: existing } = await supabase
    .from('rsvps')
    .select('id')
    .eq('party_id', partyId)
    .ilike('guest_name', guestName)
    .maybeSingle()

  if (existing) {
    return NextResponse.json({ error: 'already_rsvpd' }, { status: 409 })
  }

  const { data: rsvp, error } = await supabase
    .from('rsvps')
    .insert({
      party_id: partyId,
      guest_name: guestName,
      attending: body.attending as boolean,
      guest_count: guestCount,
      message: body.message?.trim() || null,
    })
    .select()
    .single()

  if (error || !rsvp) {
    console.error('[rsvp]', error)
    return NextResponse.json({ error: 'Could not save RSVP' }, { status: 500 })
  }

  // Increment rsvp_count
  await supabase
    .from('parties')
    .update({ rsvp_count: (party.rsvp_count ?? 0) + 1 })
    .eq('id', partyId)

  // Count total RSVPs for notification
  const { count: totalRsvps } = await supabase
    .from('rsvps')
    .select('id', { count: 'exact', head: true })
    .eq('party_id', partyId)

  // Notify host (fire-and-forget)
  sendRsvpNotification({
    hostEmail: party.host_email,
    hostName: party.host_name,
    childName: party.child_name,
    guestName,
    attending: body.attending as boolean,
    guestCount,
    message: body.message?.trim(),
    totalRsvps: totalRsvps ?? 0,
    dashboardUrl: dashboardUrl(partyId),
  })

  // Send guest confirmation if attending and email provided
  if (body.attending && guestEmail) {
    sendGuestConfirmation({
      guestEmail,
      guestName,
      childName: party.child_name,
      partyDate: party.date,
      partyTime: party.time,
      partyLocation: party.location,
      inviteUrl: inviteUrl(partyId),
    })
  }

  return NextResponse.json({ ok: true, rsvp })
}
