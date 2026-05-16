// app/api/parties/[id]/dashboard/route.ts
//
// GET /api/parties/[id]/dashboard
// Returns party details, RSVPs, and photo summary for the host dashboard.
// No auth required for now (partyId is secret enough). Add host auth later.

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const partyId = params.id?.trim()
  if (!partyId) {
    return NextResponse.json({ error: 'Party ID required' }, { status: 400 })
  }

  const supabase = createServiceClient()

  // Fetch party
  const { data: party, error: partyErr } = await supabase
    .from('parties')
    .select('*')
    .eq('id', partyId)
    .single()

  if (partyErr || !party) {
    return NextResponse.json({ error: 'Party not found' }, { status: 404 })
  }

  // Fetch RSVPs
  const { data: rsvps, error: rsvpErr } = await supabase
    .from('rsvps')
    .select('*')
    .eq('party_id', partyId)
    .order('created_at', { ascending: false })

  if (rsvpErr) {
    console.error('[dashboard] rsvps fetch failed:', rsvpErr)
  }

  // Photo counts
  const { count: totalPhotos } = await supabase
    .from('photos')
    .select('id', { count: 'exact', head: true })
    .eq('party_id', partyId)

  // Build summary stats
  const attendingRsvps = (rsvps ?? []).filter((r) => r.attending)
  const decliningRsvps = (rsvps ?? []).filter((r) => !r.attending)
  const totalGuests = attendingRsvps.reduce((sum, r) => sum + (r.guest_count ?? 1), 0)

  return NextResponse.json({
    party,
    rsvps: rsvps ?? [],
    stats: {
      totalRsvps: (rsvps ?? []).length,
      attending: attendingRsvps.length,
      declining: decliningRsvps.length,
      totalGuests,
      totalPhotos: totalPhotos ?? 0,
    },
  })
}
