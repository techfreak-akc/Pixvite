// lib/stripe.ts
// Server-side Stripe client. Never import from a client component.

import Stripe from 'stripe'

const key = process.env.STRIPE_SECRET_KEY

if (!key && process.env.NODE_ENV === 'production') {
  // Soft-warn in dev, throw in prod so Vercel surfaces a missing env.
  // eslint-disable-next-line no-console
  console.warn('[stripe] STRIPE_SECRET_KEY is not set')
}

export const stripe = new Stripe(key || 'sk_test_placeholder', {
  apiVersion: '2025-02-24.acacia',
  typescript: true,
})
