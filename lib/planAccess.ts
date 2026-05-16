// lib/planAccess.ts
// Plan enforcement utility for Pixvite.

import { NextResponse } from 'next/server'

export type Feature =
  | 'photo_upload'
  | 'remove_watermark'
  | 'tv_wall'
  | 'ai_theme'
  | 'unlimited_rsvps'
  | 'unlimited_photos'

// Max RSVPs per plan
export const MAX_RSVPS: Record<string, number> = {
  free: 15,
  party: Infinity,
  premium: Infinity,
}

// Max photos per plan
export const MAX_PHOTOS: Record<string, number> = {
  free: 0,
  party: 100,
  premium: Infinity,
}

// Features blocked per plan
const BLOCKED_FEATURES: Record<string, Feature[]> = {
  free: [
    'photo_upload',
    'remove_watermark',
    'tv_wall',
    'ai_theme',
    'unlimited_rsvps',
    'unlimited_photos',
  ],
  party: ['tv_wall', 'ai_theme', 'unlimited_photos'],
  premium: [],
}

// Human-readable error messages per feature
const FEATURE_LABELS: Record<Feature, string> = {
  photo_upload: 'Photo uploads require a paid plan.',
  remove_watermark: 'Removing the watermark requires a paid plan.',
  tv_wall: 'The TV photo wall requires the Premium plan.',
  ai_theme: 'AI theme generation requires the Premium plan.',
  unlimited_rsvps: 'Unlimited RSVPs require a paid plan.',
  unlimited_photos: 'Unlimited photos require the Premium plan.',
}

const FEATURE_CODES: Record<Feature, string> = {
  photo_upload: 'PLAN_PHOTO_UPLOAD',
  remove_watermark: 'PLAN_REMOVE_WATERMARK',
  tv_wall: 'PLAN_TV_WALL',
  ai_theme: 'PLAN_AI_THEME',
  unlimited_rsvps: 'PLAN_UNLIMITED_RSVPS',
  unlimited_photos: 'PLAN_UNLIMITED_PHOTOS',
}

/**
 * Returns true if the given plan allows the requested feature.
 */
export function planAllows(plan: string, feature: Feature): boolean {
  const blocked = BLOCKED_FEATURES[plan] ?? BLOCKED_FEATURES['free']
  return !blocked.includes(feature)
}

/**
 * Looks up the party's plan in Supabase and returns a 403 NextResponse if
 * the feature is not allowed, or null if access is granted.
 *
 * Usage:
 *   const deny = await checkPlanAccess(partyId, 'photo_upload', supabase)
 *   if (deny) return deny
 */
export async function checkPlanAccess(
  partyId: string,
  feature: Feature,
  supabase: any
): Promise<NextResponse | null> {
  const { data, error } = await supabase
    .from('parties')
    .select('plan')
    .eq('id', partyId)
    .single()

  if (error || !data) {
    return NextResponse.json(
      { error: 'Party not found.', code: 'PARTY_NOT_FOUND' },
      { status: 403 }
    )
  }

  const plan: string = data.plan ?? 'free'

  if (!planAllows(plan, feature)) {
    return NextResponse.json(
      { error: FEATURE_LABELS[feature], code: FEATURE_CODES[feature] },
      { status: 403 }
    )
  }

  return null
}
