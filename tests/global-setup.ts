import { chromium, type FullConfig } from '@playwright/test'
import { createClient } from '@supabase/supabase-js'

const TEST_EMAIL = 'e2e-test@pixvite-test.com'
const BASE_URL = 'http://localhost:3000'
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const PROJECT_REF = new URL(SUPABASE_URL).hostname.split('.')[0]

export default async function globalSetup(_config: FullConfig) {
  const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  // Ensure test user exists
  await supabase.auth.admin.createUser({ email: TEST_EMAIL, email_confirm: true })

  // Generate magic link and extract the token_hash from the action_link URL
  const { data: linkData, error } = await supabase.auth.admin.generateLink({
    type: 'magiclink',
    email: TEST_EMAIL,
  })
  if (error || !linkData?.properties?.action_link) {
    throw new Error(`Failed to generate magic link: ${error?.message}`)
  }

  const actionUrl = new URL(linkData.properties.action_link)
  const tokenHash = actionUrl.searchParams.get('token')

  if (!tokenHash) throw new Error('No token found in magic link URL')

  // Directly verify the token via Supabase REST API — no browser redirect needed
  const verifyRes = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': ANON_KEY,
    },
    body: JSON.stringify({ token_hash: tokenHash, type: 'magiclink' }),
    redirect: 'manual', // don't follow redirect — we want the tokens from the response
  })

  // Supabase returns 303 redirect with tokens in the fragment — extract from Location header
  // OR returns 200 with session JSON depending on version
  let accessToken: string | null = null
  let refreshToken: string | null = null

  if (verifyRes.status === 200) {
    const body = await verifyRes.json()
    accessToken = body.access_token
    refreshToken = body.refresh_token
  } else {
    // Try following the redirect and extracting tokens from hash
    const location = verifyRes.headers.get('location') || ''
    const hashPart = location.includes('#') ? location.split('#')[1] : ''
    const hashParams = new URLSearchParams(hashPart)
    accessToken = hashParams.get('access_token')
    refreshToken = hashParams.get('refresh_token')
  }

  if (!accessToken || !refreshToken) {
    throw new Error('Could not extract session tokens from Supabase verify response')
  }

  // Build the session cookie value that @supabase/ssr expects
  // It stores the session as a JSON string split across chunked cookies
  const sessionJson = JSON.stringify({
    access_token: accessToken,
    refresh_token: refreshToken,
    token_type: 'bearer',
  })

  const cookieName = `sb-${PROJECT_REF}-auth-token`

  // Launch browser and set the session cookies directly — no magic link redirect needed
  const browser = await chromium.launch()
  const context = await browser.newContext({ baseURL: BASE_URL })

  // Navigate to the app first so cookies are scoped to the right domain
  await context.addCookies([
    {
      name: cookieName,
      value: sessionJson,
      domain: 'localhost',
      path: '/',
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
    },
  ])

  // Also set via page.goto to let the Supabase client process it properly
  const page = await context.newPage()
  await page.goto(`${BASE_URL}/auth/callback?access_token=${accessToken}&refresh_token=${refreshToken}&type=magiclink`, {
    waitUntil: 'networkidle',
  })

  await page.waitForTimeout(2000)
  await page.goto(`${BASE_URL}/my-parties`, { waitUntil: 'networkidle' })

  if (page.url().includes('/login')) {
    // Last resort: inject session via page.evaluate using the Supabase anon client
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' })
    await page.evaluate(
      async ({ url, key, at, rt }) => {
        // @ts-ignore
        const { createBrowserClient } = await import('https://esm.sh/@supabase/ssr@0.5.1')
        const client = createBrowserClient(url, key)
        await client.auth.setSession({ access_token: at, refresh_token: rt })
      },
      { url: SUPABASE_URL, key: ANON_KEY, at: accessToken, rt: refreshToken }
    )
    await page.waitForTimeout(1000)
    await page.goto(`${BASE_URL}/my-parties`, { waitUntil: 'networkidle' })
  }

  if (page.url().includes('/login')) {
    throw new Error('Could not authenticate test user after all attempts')
  }

  await context.storageState({ path: 'tests/auth-state.json' })
  await browser.close()
  console.log('✓ Auth session ready for', TEST_EMAIL)
}
