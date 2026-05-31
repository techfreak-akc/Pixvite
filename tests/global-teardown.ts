import { createClient } from '@supabase/supabase-js'
import * as fs from 'fs'

const TEST_EMAIL = 'e2e-test@pixvite-test.com'

export default async function globalTeardown() {
  // Clean up test parties created during the test run
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  )

  await supabase.from('parties').delete().eq('host_email', TEST_EMAIL)
  await supabase.from('host_tokens').delete().eq('email', TEST_EMAIL)

  // Remove saved auth state
  if (fs.existsSync('tests/auth-state.json')) {
    fs.unlinkSync('tests/auth-state.json')
  }

  console.log('✓ Test data cleaned up for', TEST_EMAIL)
}
