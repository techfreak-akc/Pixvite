// app/api/cron/expiry-warnings/route.ts
//
// GET /api/cron/expiry-warnings
// Finds parties expiring within the next 3 days and sends each host a warning
// email via sendExpiryWarning().
// Secured with Authorization: Bearer <CRON_SECRET>.

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { sendExpiryWarning } from '@/lib/emails'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { error: 'Unauthorized', code: 'unauthorized' },
      { status: 401 },
    )
  }

  const supabase = createServiceClient()

  const now = new Date()
  const threeDaysFromNow = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000)

  const { data: parties, error } = await supabase
    .from('parties')
    .select('id, plan, dashboard_expires_at, host_email, host_name, child_name, stripe_paid')
    .gte('dashboard_expires_at', now.toISOString())
    .lte('dashboard_expires_at', threeDaysFromNow.toISOString())

  if (error) {
    console.error('[expiry-warnings]', error)
    return NextResponse.json(
      { error: 'Database query failed', code: 'db_error' },
      { status: 500 },
    )
  }

  let warned = 0

  for (const party of parties ?? []) {
    try {
      const expiresAt = party.dashboard_expires_at
        ? new Date(party.dashboard_expires_at).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })
        : 'soon'

      await sendExpiryWarning({
        hostEmail: party.host_email,
        hostName: party.host_name,
        childName: party.child_name,
        expiresAt,
        upgradeUrl: `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/dashboard/${party.id}`,
      })
      warned++
    } catch (err) {
      console.error(`[expiry-warnings] Failed to send warning for party ${party.id}:`, err)
    }
  }

  console.log(`[expiry-warnings] Sent ${warned} warning email(s)`)

  return NextResponse.json({ ok: true, warned })
}
