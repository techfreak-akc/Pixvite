// app/api/cron/delete-expired-photos/route.ts
//
// GET /api/cron/delete-expired-photos
// Finds parties that expired more than 7 days ago, deletes their photos from
// Supabase Storage (bucket: party-photos) and removes the photo records from DB.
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

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

  // Find parties that expired more than 7 days ago
  const { data: parties, error: partiesError } = await supabase
    .from('parties')
    .select('id')
    .lt('dashboard_expires_at', sevenDaysAgo.toISOString())

  if (partiesError) {
    console.error('[delete-expired-photos] Failed to fetch expired parties:', partiesError)
    return NextResponse.json(
      { error: 'Database query failed', code: 'db_error' },
      { status: 500 },
    )
  }

  if (!parties || parties.length === 0) {
    console.log('[delete-expired-photos] No parties eligible for photo cleanup')
    return NextResponse.json({ ok: true, deleted: 0 })
  }

  const partyIds = parties.map((p) => p.id)
  let deleted = 0

  for (const partyId of partyIds) {
    // Fetch all photos for this party
    const { data: photos, error: photosError } = await supabase
      .from('photos')
      .select('id, storage_path')
      .eq('party_id', partyId)

    if (photosError) {
      console.error(`[delete-expired-photos] Failed to fetch photos for party ${partyId}:`, photosError)
      continue
    }

    if (!photos || photos.length === 0) continue

    const storagePaths = photos.map((p) => p.storage_path)

    // Delete files from Supabase Storage
    const { error: storageError } = await supabase.storage
      .from('party-photos')
      .remove(storagePaths)

    if (storageError) {
      console.error(`[delete-expired-photos] Storage deletion failed for party ${partyId}:`, storageError)
      continue
    }

    // Delete photo records from DB
    const photoIds = photos.map((p) => p.id)
    const { error: dbError } = await supabase
      .from('photos')
      .delete()
      .in('id', photoIds)

    if (dbError) {
      console.error(`[delete-expired-photos] DB deletion failed for party ${partyId}:`, dbError)
      continue
    }

    deleted += photos.length
    console.log(`[delete-expired-photos] Deleted ${photos.length} photo(s) for party ${partyId}`)
  }

  console.log(`[delete-expired-photos] Total photos deleted: ${deleted}`)

  return NextResponse.json({ ok: true, deleted })
}
