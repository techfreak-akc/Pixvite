// app/api/download-photos/route.ts
//
// GET /api/download-photos?partyId=xxx
// Fetches all photos for the party, downloads them, zips them, and streams
// the ZIP back to the client.

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import JSZip from 'jszip'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
// Allow up to 5 minutes for large parties
export const maxDuration = 300

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const partyId = searchParams.get('partyId')?.trim()

  if (!partyId) {
    return NextResponse.json({ error: 'Missing partyId' }, { status: 400 })
  }

  const supabase = createServiceClient()

  const { data: party, error: partyErr } = await supabase
    .from('parties')
    .select('id, child_name')
    .eq('id', partyId)
    .single()

  if (partyErr || !party) {
    return NextResponse.json({ error: 'Party not found' }, { status: 404 })
  }

  const { data: photos, error: photosErr } = await supabase
    .from('photos')
    .select('*')
    .eq('party_id', partyId)
    .order('created_at', { ascending: true })

  if (photosErr) {
    return NextResponse.json({ error: 'Could not fetch photos' }, { status: 500 })
  }

  if (!photos || photos.length === 0) {
    return NextResponse.json({ error: 'No photos to download' }, { status: 404 })
  }

  // Fetch each photo and add to ZIP
  const zip = new JSZip()
  const folder = zip.folder(`${party.child_name}-party-photos`) ?? zip

  const downloads = photos.map(async (photo, i) => {
    try {
      const res = await fetch(photo.public_url)
      if (!res.ok) return
      const buffer = await res.arrayBuffer()
      const ext = photo.storage_path.split('.').pop() || 'jpg'
      const filename = `photo-${String(i + 1).padStart(3, '0')}-${photo.uploader_name.replace(/[^a-z0-9]/gi, '_')}.${ext}`
      folder.file(filename, buffer)
    } catch (err) {
      console.warn(`[download-photos] skipping photo ${photo.id}:`, err)
    }
  })

  await Promise.all(downloads)

  const zipBase64 = await zip.generateAsync({ type: 'base64', compression: 'DEFLATE' })
  const zipBuffer = Buffer.from(zipBase64, 'base64')

  const safeName = party.child_name.replace(/[^a-z0-9]/gi, '_').toLowerCase()
  const filename = `${safeName}-party-photos.zip`

  return new Response(zipBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': String(zipBuffer.length),
    },
  })
}
