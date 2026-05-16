// lib/supabase/server.ts
// Server-side Supabase clients used inside Route Handlers / Server Components.
//
//   createServerClient()  → respects the user's cookie session (anon role)
//   createServiceClient() → bypasses RLS using the service-role key. Use only
//                            inside trusted server code (API routes).

import { createServerClient as createSSRClient } from '@supabase/ssr'
import { createClient as createBaseClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'

export function createServerClient() {
  const cookieStore = cookies()
  return createSSRClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Server Components can't set cookies — safe to ignore.
          }
        },
      },
    }
  )
}

/**
 * Service-role client. Bypasses RLS. NEVER expose this to the browser.
 */
export function createServiceClient() {
  return createBaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  )
}
