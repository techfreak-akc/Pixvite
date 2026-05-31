import { defineConfig, devices } from '@playwright/test'
import * as dotenv from 'dotenv'

// Load env vars so global-setup can access Supabase keys
dotenv.config({ path: '.env.local' })

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  globalSetup: './tests/global-setup.ts',
  globalTeardown: './tests/global-teardown.ts',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    // Unauthenticated tests — no stored session
    {
      name: 'public',
      testMatch: /\/(landing|create|navigation|auth)\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    // Authenticated tests — uses session from global-setup
    {
      name: 'authenticated',
      testMatch: /authenticated\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'tests/auth-state.json',
      },
    },
  ],
})
