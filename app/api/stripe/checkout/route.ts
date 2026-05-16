// app/api/stripe/checkout/route.ts
//
// POST /api/stripe/checkout
// Body: { partyId, plan }

import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createServiceClient } from '@/lib/supabase/server'
import { appUrl } from '@/lib/utils'
import { PLANS, type PlanType } from '@/types'

export const runtime = 'nodejs'

interface Body {
  partyId?: string
  plan?: PlanType
}

export async function POST(req: Request) {
  let body: Body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const partyId = body.partyId?.trim()
  const plan = (body.plan || 'party') as PlanType

  if (!partyId) return NextResponse.json({ error: 'Missing partyId' }, { status: 400 })
  if (plan === 'free') return NextResponse.json({ error: 'Free plan does not need checkout' }, { status: 400 })
  if (!['party', 'premium'].includes(plan)) return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })

  const supabase = createServiceClient()
  const { data: party, error } = await supabase
    .from('parties')
    .select('id, child_name, host_email, plan')
    .eq('id', partyId)
    .single()

  if (error || !party) {
    return NextResponse.json({ error: 'Party not found' }, { status: 404 })
  }

  const priceId = PLANS[plan].priceId
  if (!priceId) {
    return NextResponse.json(
      { error: 'Stripe price ID not configured. Set NEXT_PUBLIC_STRIPE_*_PRICE_ID in .env.local.' },
      { status: 500 }
    )
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: party.host_email,
      metadata: { partyId, plan },
      success_url: `${appUrl()}/create/success?partyId=${partyId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl()}/create?cancelled=1&partyId=${partyId}`,
    })

    return NextResponse.json({ url: session.url, id: session.id })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Stripe error'
    console.error('[stripe/checkout]', err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
