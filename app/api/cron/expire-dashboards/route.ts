// app/api/cron/expire-dashboards/route.ts
//
// GET /api/cron/expire-dashboards
// Finds parties whose dashboards have expired (dashboard_expires_at < now,
// stripe_paid = true, plan != 'premium') and returns the count.
// Secured with Authorization: Bearer <CRON_SECRET>.

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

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

  const { data, error } = await supabase
    .from('parties')
    .select('id')
    .lt('dashboard_expires_at', new Date().toISOString())
    .eq('stripe_paid', true)
    .neq('plan', 'premium')

  if (error) {
    console.error('[expire-dashboards]', error)
    return NextResponse.json(
      { error: 'Database query failed', code: 'db_error' },
      { status: 500 },
    )
  }

  const count = data?.length ?? 0
  console.log(`[expire-dashboards] Found ${count} expired dashboard(s)`)

  return NextResponse.json({ ok: true, expired: count })
}
