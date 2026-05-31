// app/access/[token]/route.ts
//
// GET /access/[token]
// Looks up the email for a persistent host token, generates a Supabase
// magic link for that email, and redirects the user through it — so they
// land on /my-parties fully signed in without any manual login step.

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'

export async function GET(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  const { token } = params
  const origin = new URL(request.url).origin

  if (!token) {
    return NextResponse.redirect(`${origin}/login`)
  }

  const supabase = createServiceClient()

  // Look up which email owns this token
  const { data: row } = await supabase
    .from('host_tokens')
    .select('email')
    .eq('token', token)
    .single()

  if (!row?.email) {
    // Token not found — send to login
    return NextResponse.redirect(`${origin}/login`)
  }

  // Generate a fresh one-time magic link for that email via admin API
  const { data: linkData, error } = await supabase.auth.admin.generateLink({
    type: 'magiclink',
    email: row.email,
    options: {
      redirectTo: `${origin}/auth/callback?next=/my-parties`,
    },
  })

  if (error || !linkData?.properties?.action_link) {
    console.error('[access-token]', error)
    return NextResponse.redirect(`${origin}/login`)
  }

  // Redirect through the Supabase magic link — it verifies and sets the session
  return NextResponse.redirect(linkData.properties.action_link)
}
