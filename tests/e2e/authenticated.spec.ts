import { test, expect } from '@playwright/test'

// All tests in this file run with a real authenticated session
// (cookies injected by global-setup.ts via storageState in playwright.config.ts)

test.describe('Authenticated — Nav', () => {
  test('shows My parties button when logged in', async ({ page }) => {
    await page.goto('/')
    // Should see the hamburger/avatar menu, not Log in
    await expect(page.getByRole('button', { name: /open menu/i })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Log in' })).not.toBeVisible()
  })

  test('dropdown opens and shows menu items', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /open menu/i }).click()
    await expect(page.getByText('My parties')).toBeVisible()
    await expect(page.getByText('Create new invite')).toBeVisible()
    await expect(page.getByText('Sign out')).toBeVisible()
  })

  test('dropdown shows signed-in email', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /open menu/i }).click()
    await expect(page.getByText('Signed in as')).toBeVisible()
  })
})

test.describe('Authenticated — My Parties', () => {
  test('/my-parties loads without redirect', async ({ page }) => {
    await page.goto('/my-parties')
    await expect(page).toHaveURL('/my-parties')
    await expect(page.locator('body')).toBeVisible()
  })

  test('shows Your Parties heading', async ({ page }) => {
    await page.goto('/my-parties')
    await expect(page.getByText('Your Parties')).toBeVisible()
  })

  test('shows Create new invite button', async ({ page }) => {
    await page.goto('/my-parties')
    await expect(page.getByRole('link', { name: /create new invite/i })).toBeVisible()
  })

  test('has sign out button', async ({ page }) => {
    await page.goto('/my-parties')
    await expect(page.getByRole('button', { name: /sign out/i })).toBeVisible()
  })
})

test.describe('Authenticated — Create Flow', () => {
  test('/create loads directly without redirecting to login', async ({ page }) => {
    await page.goto('/create')
    await expect(page).toHaveURL('/create')
    await expect(page.getByText('Choose your plan')).toBeVisible()
  })

  test('step 1 shows Free and Party plan cards', async ({ page }) => {
    await page.goto('/create')
    await expect(page.getByText('Free').first()).toBeVisible()
    await expect(page.getByText('Party').first()).toBeVisible()
    await expect(page.getByText('$0').first()).toBeVisible()
    await expect(page.getByText('$9.99').first()).toBeVisible()
  })

  test('can advance from plan to theme step', async ({ page }) => {
    await page.goto('/create')
    // Continue with free plan (already selected)
    await page.getByRole('button', { name: /continue/i }).click()
    // Should now be on step 2 - theme picker
    await expect(page.getByText('Pick a theme')).toBeVisible()
  })

  test('can complete all 5 steps and create a party', async ({ page }) => {
    await page.goto('/create')

    // Step 1 — Plan (free is default, just continue)
    await page.getByRole('button', { name: /continue/i }).click()

    // Step 2 — Theme (pick first available)
    await page.getByRole('button', { name: /continue/i }).click()

    // Step 3 — Layout (cinematic is default)
    await page.getByRole('button', { name: /continue/i }).click()

    // Step 4 — Party details
    await page.getByLabel("Child's name").fill('TestKid')
    await page.getByLabel('Turning').fill('5')
    const futureDate = new Date()
    futureDate.setMonth(futureDate.getMonth() + 2)
    await page.getByLabel('Party date').fill(futureDate.toISOString().split('T')[0])
    await page.getByLabel('Time').fill('15:00')
    await page.getByLabel('Location').fill('123 Test Street')
    await page.getByRole('button', { name: /continue/i }).click()

    // Step 5 — Host details
    await page.getByLabel('Your name').fill('Test Host')
    // Email is auto-filled from session — should already be there
    await expect(page.getByText('Verified')).toBeVisible()

    // Submit
    await page.getByRole('button', { name: /create free invite/i }).click()

    // Should land on success page
    await expect(page).toHaveURL(/\/create\/success/, { timeout: 15000 })
    await expect(page.getByText('Your invite is ready!')).toBeVisible()
  })
})

test.describe('Authenticated — Success Page', () => {
  test('success page shows invite preview and share panel', async ({ page }) => {
    // Create a party first then check success page
    await page.goto('/create')
    await page.getByRole('button', { name: /continue/i }).click()
    await page.getByRole('button', { name: /continue/i }).click()
    await page.getByRole('button', { name: /continue/i }).click()

    const futureDate = new Date()
    futureDate.setMonth(futureDate.getMonth() + 3)
    await page.getByLabel("Child's name").fill('SuccessTest')
    await page.getByLabel('Turning').fill('4')
    await page.getByLabel('Party date').fill(futureDate.toISOString().split('T')[0])
    await page.getByLabel('Time').fill('14:00')
    await page.getByLabel('Location').fill('456 Party Ave')
    await page.getByRole('button', { name: /continue/i }).click()
    await page.getByLabel('Your name').fill('Test Host')
    await page.getByRole('button', { name: /create free invite/i }).click()

    await expect(page).toHaveURL(/\/create\/success/, { timeout: 15000 })
    await expect(page.getByText('Share with your guests')).toBeVisible()
    await expect(page.getByRole('link', { name: /dashboard/i }).first()).toBeVisible()
  })
})

test.describe('Authenticated — Sign Out', () => {
  test('sign out redirects to home and shows Log in button', async ({ page }) => {
    await page.goto('/my-parties')
    await page.getByRole('button', { name: /sign out/i }).click()
    await expect(page).toHaveURL('/', { timeout: 8000 })
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()
  })
})
