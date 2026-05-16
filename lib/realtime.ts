// lib/realtime.ts
// Server-side Realtime broadcast helpers.
// Uses the service role client to post events to Supabase Realtime channels.
// Guests subscribe to party-wall-{partyId} for live photo wall updates.

import { createServiceClient } from './supabase/server'

export type RealtimeEvent =
  | { type: 'photo_approved'; photo: { id: string; public_url: string; uploader_name: string } }
  | { type: 'photo_featured'; photoId: string; is_featured: boolean }
  | { type: 'new_rsvp'; guestName: string; attending: boolean; totalRsvps: number }

/**
 * Broadcast an event to the party's Realtime channel.
 * Fire-and-forget — never throws.
 */
export async function broadcastPartyEvent(
  partyId: string,
  event: RealtimeEvent
): Promise<void> {
  try {
    const supabase = createServiceClient()
    const channel = supabase.channel(`party-wall-${partyId}`)

    await channel.send({
      type: 'broadcast',
      event: event.type,
      payload: event,
    })

    // Clean up
    await supabase.removeChannel(channel)
  } catch (err) {
    console.warn(`[realtime] broadcast failed for party ${partyId}:`, err)
  }
}
