// lib/resend.ts
// Server-side Resend (email) client.

import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY || 'placeholder')

export const RESEND_FROM =
  process.env.RESEND_FROM_EMAIL || 'Pixvite <onboarding@resend.dev>'
