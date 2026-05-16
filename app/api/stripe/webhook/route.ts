// app/api/stripe/webhook/route.ts
//
// POST /api/stripe/webhook
// Verifies the Stripe signature, then marks the party as paid when a
// checkout.session.completed event arrives.

import { NextResponse } from 'next/server'
import type Stripe from 'stripe'
import { stripe } from '@/lib/stripe'
import { createServiceClient } from '@/lib/supabase/server'
import { sendInvitePublished } from '@/lib/emails'
import { inviteUrl, dashboardUrl } from '@/lib/utils'

export const runtime = 'nodejs'
// Stripe must read the raw body — disable Next.js body parsing/caching.
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature')
  const secret = process.env.STRIPE_WEBHOOK_SECRET

  if (!sig || !secret) {
    return NextResponse.json(
      { error: 'Missing Stripe signature or webhook secret' },
      { status: 400 }
    )
  }

  const rawBody = await req.text()

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, secret)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[stripe/webhook] signature verification failed:', message)
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const partyId = session.metadata?.partyId
    const plan = session.metadata?.plan as 'party' | 'premium' | undefined

    if (!partyId) {
      console.warn('[stripe/webhook] no partyId in session metadata')
      return NextResponse.json({ received: true })
    }

    const dashboardExpiresAt = plan === 'premium'
      ? null
      : (() => { const d = new Date(); d.setDate(d.getDate() + 30); return d.toISOString() })()

    const supabase = createServiceClient()
    const { error } = await supabase
      .from('parties')
      .update({
        stripe_paid: true,
        stripe_session: session.id,
        plan: plan || 'party',
        dashboard_expires_at: dashboardExpiresAt,
      })
      .eq('id', partyId)

    if (error) {
      console.error('[stripe/webhook] supabase update failed:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // After successful supabase update, send confirmation email
    try {
      const { data: party } = await supabase
        .from('parties')
        .select('host_email, host_name, child_name')
        .eq('id', partyId)
        .single()

      if (party) {
        const shareText = `Hey! 🎉 You're invited to ${party.child_name}'s Birthday Party!\n\nTap to RSVP 👇\n${inviteUrl(partyId)}`
        await sendInvitePublished({
          hostEmail: party.host_email,
          hostName: party.host_name,
          childName: party.child_name,
          inviteUrl: inviteUrl(partyId),
          dashboardUrl: dashboardUrl(partyId),
          whatsappText: shareText,
        })
      }
    } catch (emailErr) {
      console.warn('[stripe/webhook] invite published email failed:', emailErr)
    }
  }

  return NextResponse.json({ received: true })
}
