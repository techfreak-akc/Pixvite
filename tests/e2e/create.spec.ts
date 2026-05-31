import { test, expect } from '@playwright/test'

test.describe('Create Flow', () => {
  test('unauthenticated visit to /create redirects to /login', async ({ page }) => {
    await page.goto('/create')
    await expect(page).toHaveURL(/\/login/)
  })

  test('redirect from /create preserves next=/create param', async ({ page }) => {
    await page.goto('/create')
    await expect(page).toHaveURL(/next=%2Fcreate/)
  })

  test('login page shown after /create redirect has email form', async ({ page }) => {
    await page.goto('/create')
    await expect(page.getByText('Welcome back')).toBeVisible()
    await expect(page.getByLabel('Email address')).toBeVisible()
    await expect(page.getByRole('button', { name: /send magic link/i })).toBeVisible()
  })

  test('login page shown after /create redirect has Google sign-in', async ({ page }) => {
    await page.goto('/create')
    await expect(page.getByRole('button', { name: /continue with google/i })).toBeVisible()
  })

  test('/create loads without JS errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', err => errors.push(err.message))
    await page.goto('/create')
    await page.waitForLoadState('networkidle')
    expect(errors).toHaveLength(0)
  })
})
