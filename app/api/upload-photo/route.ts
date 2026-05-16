// app/api/upload-photo/route.ts
//
// POST /api/upload-photo  (multipart/form-data)
// Fields: partyId, uploaderName, file (image), gdprConsent? (boolean string)

import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const BUCKET = 'party-photos'
const MAX_BYTES = 10 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']

// Photo limits per plan
const MAX_PHOTOS: Record<string, number> = {
  free: 0,
  party: 100,
  premium: Infinity,
}

export async function POST(req: Request) {
  let formData: FormData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
  }

  const partyId = (formData.get('partyId') as string | null)?.trim()
  const uploaderName = (formData.get('uploaderName') as string | null)?.trim()
  const file = formData.get('file') as File | null
  const gdprConsent = formData.get('gdprConsent') === 'true'

  const errors: Record<string, string> = {}
  if (!partyId) errors.partyId = 'Required'
  if (!uploaderName) errors.uploaderName = 'Required'
  if (!file) errors.file = 'Required'
  if (file && !ALLOWED_TYPES.includes(file.type)) errors.file = 'Only JPEG, PNG, WebP, or HEIC allowed'
  if (file && file.size > MAX_BYTES) errors.file = 'File must be under 10 MB'

  if (Object.keys(errors).length) {
    return NextResponse.json({ error: 'Validation failed', errors }, { status: 422 })
  }

  const supabase = createServiceClient()

  const { data: party, error: partyErr } = await supabase
    .from('parties')
    .select('id, plan')
    .eq('id', partyId)
    .single()

  if (partyErr || !party) {
    return NextResponse.json({ error: 'Party not found' }, { status: 404 })
  }

  const maxPhotos = MAX_PHOTOS[party.plan] ?? 0

  // Free tier cannot upload photos
  if (maxPhotos === 0) {
    return NextResponse.json(
      { error: 'upgrade_required', message: 'Photo uploads require the Party plan.' },
      { status: 403 }
    )
  }

  // Check photo count against plan limit
  if (isFinite(maxPhotos)) {
    const { count } = await supabase
      .from('photos')
      .select('id', { count: 'exact', head: true })
      .eq('party_id', partyId)
    if ((count ?? 0) >= maxPhotos) {
      return NextResponse.json(
        {
          error: 'upgrade_required',
          message: `You've reached ${maxPhotos} photos. Upgrade to Premium for unlimited photos.`,
        },
        { status: 403 }
      )
    }
  }

  // Rate limit: 1 upload per uploader per 10 seconds
  const tenSecondsAgo = new Date(Date.now() - 10_000).toISOString()
  const { count: recentCount } = await supabase
    .from('photos')
    .select('id', { count: 'exact', head: true })
    .eq('party_id', partyId)
    .eq('uploader_name', uploaderName!)
    .gte('created_at', tenSecondsAgo)

  if ((recentCount ?? 0) > 0) {
    return NextResponse.json(
      { error: 'rate_limited', message: 'Please wait a moment before uploading again.' },
      { status: 429 }
    )
  }

  const ext = file!.name.split('.').pop()?.toLowerCase() || 'jpg'
  const timestamp = Date.now()
  const rand = Math.random().toString(36).substring(2, 8)
  const storagePath = `${partyId}/${timestamp}-${rand}.${ext}`

  const arrayBuffer = await file!.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  const { error: uploadErr } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, buffer, { contentType: file!.type, upsert: false })

  if (uploadErr) {
    console.error('[upload-photo] storage upload failed:', uploadErr)
    return NextResponse.json({ error: 'Upload failed', detail: uploadErr.message }, { status: 500 })
  }

  const { data: urlData } = supabase.storage.from(BUCKET).getPublicUrl(storagePath)
  const publicUrl = urlData.publicUrl

  const { data: photo, error: dbErr } = await supabase
    .from('photos')
    .insert({
      party_id: partyId,
      uploader_name: uploaderName,
      storage_path: storagePath,
      public_url: publicUrl,
      // gdpr_consent_at stored if column exists (migration may add it later)
      ...(gdprConsent ? { gdpr_consent_at: new Date().toISOString() } : {}),
    })
    .select()
    .single()

  if (dbErr || !photo) {
    console.error('[upload-photo] db insert failed:', dbErr)
    await supabase.storage.from(BUCKET).remove([storagePath])
    return NextResponse.json({ error: 'Could not save photo record' }, { status: 500 })
  }

  return NextResponse.json({ ok: true, photo })
}
