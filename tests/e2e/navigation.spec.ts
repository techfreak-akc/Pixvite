import { test, expect } from '@playwright/test'

test.describe('Navigation & Routes', () => {
  test('/ loads without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', err => errors.push(err.message))
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    expect(errors).toHaveLength(0)
  })

  test('/create loads without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', err => errors.push(err.message))
    await page.goto('/create')
    await page.waitForLoadState('networkidle')
    expect(errors).toHaveLength(0)
  })

  test('/coming-soon loads without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', err => errors.push(err.message))
    await page.goto('/coming-soon')
    await page.waitForLoadState('networkidle')
    expect(errors).toHaveLength(0)
  })

  test('unknown route returns 404 or redirects gracefully', async ({ page }) => {
    const response = await page.goto('/this-does-not-exist-xyz')
    // Should either 404 or redirect — not crash
    expect([200, 404]).toContain(response?.status())
  })

  test('logo link returns to homepage', async ({ page }) => {
    await page.goto('/create')
    await page.getByRole('link', { name: 'Pixvite' }).click()
    await expect(page).toHaveURL('/')
  })
})
