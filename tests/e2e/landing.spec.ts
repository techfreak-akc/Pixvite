import { test, expect } from '@playwright/test'

test.describe('Landing Page', () => {
  test('loads and shows hero content', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Pixvite/)
    await expect(page.getByText('Beautiful invitations')).toBeVisible()
    await expect(page.getByText('made in minutes')).toBeVisible()
  })

  test('nav links are present', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Pixvite' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'How it works' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Themes', exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Pricing' })).toBeVisible()
  })

  test('CTA button redirects unauthenticated user to login with next=/create', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /Create free invite/i }).first().click()
    await expect(page).toHaveURL(/\/login/)
    await expect(page).toHaveURL(/next=%2Fcreate/)
  })

  test('pricing section shows Free and Party plans', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Pricing' }).click()
    await expect(page.getByText('Simple, honest pricing')).toBeVisible()
    await expect(page.getByText('$0')).toBeVisible()
    await expect(page.getByText('$9.99')).toBeVisible()
    await expect(page.getByText('Most Popular')).toBeVisible()
  })

  test('coming soon page loads', async ({ page }) => {
    await page.goto('/coming-soon')
    await expect(page).toHaveURL('/coming-soon')
    await expect(page.locator('body')).toBeVisible()
  })
})
