// app/api/photos/[id]/route.ts
//
// PATCH /api/photos/[id]  — toggle moderation flags (is_approved, is_featured, flagged)
// DELETE /api/photos/[id] — remove photo from storage and database

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const BUCKET = 'party-photos'

// ── PATCH — update moderation flags ──────────────────────────────────────────
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const photoId = params.id?.trim()
  if (!photoId) {
    return NextResponse.json({ error: 'Photo ID required' }, { status: 400 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Only allow toggling safe fields
  const allowed = ['is_approved', 'is_featured', 'flagged']
  const updates: Record<string, unknown> = {}
  for (const key of allowed) {
    if (key in body) updates[key] = Boolean(body[key])
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: 'No valid fields to update' }, { status: 422 })
  }

  const supabase = createServiceClient()

  const { data: photo, error } = await supabase
    .from('photos')
    .update(updates)
    .eq('id', photoId)
    .select()
    .single()

  if (error || !photo) {
    console.error('[photos/patch]', error)
    return NextResponse.json({ error: 'Could not update photo' }, { status: 500 })
  }

  return NextResponse.json({ ok: true, photo })
}

// ── DELETE — remove from storage + database ───────────────────────────────────
export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const photoId = params.id?.trim()
  if (!photoId) {
    return NextResponse.json({ error: 'Photo ID required' }, { status: 400 })
  }

  const supabase = createServiceClient()

  // Fetch the record first so we know the storage path
  const { data: photo, error: fetchErr } = await supabase
    .from('photos')
    .select('id, storage_path')
    .eq('id', photoId)
    .single()

  if (fetchErr || !photo) {
    return NextResponse.json({ error: 'Photo not found' }, { status: 404 })
  }

  // Delete from storage (best-effort — don't block on failure)
  const { error: storageErr } = await supabase.storage
    .from(BUCKET)
    .remove([photo.storage_path])

  if (storageErr) {
    console.warn('[photos/delete] storage removal failed:', storageErr.message)
  }

  // Delete DB record
  const { error: dbErr } = await supabase
    .from('photos')
    .delete()
    .eq('id', photoId)

  if (dbErr) {
    console.error('[photos/delete] db delete failed:', dbErr)
    return NextResponse.json({ error: 'Could not delete photo record' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
