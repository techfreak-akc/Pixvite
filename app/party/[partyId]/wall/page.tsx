// app/party/[partyId]/wall/page.tsx
//
// Live TV wall — landscape optimised, auto-refreshes via Supabase Realtime.
// Open this on a browser connected to the TV.

import { notFound } from 'next/navigation'
import { createServiceClient } from '@/lib/supabase/server'
import { LiveWall } from '@/components/photos/LiveWall'
import { appUrl } from '@/lib/utils'
import type { Party, Photo } from '@/types'

interface Props {
  params: { partyId: string }
}

export const dynamic = 'force-dynamic'

export default async function WallPage({ params }: Props) {
  const supabase = createServiceClient()

  const { data: party, error } = await supabase
    .from('parties')
    .select('*')
    .eq('id', params.partyId)
    .single()

  if (error || !party) notFound()

  // Only premium plan gets the wall
  if (party.plan !== 'premium' && process.env.NODE_ENV === 'production') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white px-6">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">📺</div>
          <h1 className="font-display font-extrabold text-3xl mb-3">
            Live Wall is a Premium Feature
          </h1>
          <p className="text-slate-400">
            Upgrade to the Premium plan to get the live photo wall for your party TV.
          </p>
        </div>
      </div>
    )
  }

  const { data: photos } = await supabase
    .from('photos')
    .select('*')
    .eq('party_id', params.partyId)
    .order('created_at', { ascending: false })

  return (
    <LiveWall
      party={party as Party}
      initialPhotos={(photos as Photo[]) || []}
      appUrl={appUrl()}
    />
  )
}
