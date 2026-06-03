# Pixvite — Claude Code Project Context

Animated birthday party invitation platform. Hosts create themed invites, share via WhatsApp/email, collect RSVPs, and guests upload photos to a live TV wall on party day.

- **Folder:** `Rsvply/` (legacy name)
- **Brand:** Pixvite
- **Stack:** Next.js 14 App Router · TypeScript · Tailwind CSS · Supabase · Stripe · Resend · Anthropic Claude API · Framer Motion
- **GitHub:** `techfreak-akc/Pixvite`

---

## Design System (Current)

**Aesthetic:** Light watercolour background + liquid glass components. Soft pastel mesh background (fixed attachment) shows through all transparent sections.

**Fonts:**
- **Headings:** `Cormorant Garamond` (serif, thin hairlines, editorial — replaced Playfair Display)
- **Body:** `DM Sans`
- Loaded via Google Fonts in `app/layout.tsx`

**Colors:**
- Body background: soft watercolour mesh — `linear-gradient` of pale pinks/teals/oranges over `#FAF8F6` base, `background-attachment: fixed`
- Primary text: `#1A1827` (dark charcoal)
- Secondary text: `rgba(42,37,48,0.62)`
- Orange accent: `#C85A08`
- All sections: `background: transparent` so mesh shows through

**Liquid Glass Buttons** (defined in `app/globals.css`):
- `.liquid-glass-btn` — neutral frosted pill: `rgba(255,255,255,0.62)` + `backdrop-filter: blur(24px)`, dark text `#2A2530`
- `.liquid-glass-btn-primary` — gradient orange glass: `linear-gradient(135deg, rgba(234,100,12,0.62), rgba(168,58,4,0.65))`, white text, orange glow
- `.liquid-glass-btn-sm` — smaller padding variant
- All buttons across all pages use these classes

---

## Auth System

**Provider:** Supabase Auth (email magic link + Google OAuth)

**Files:**
- `app/login/page.tsx` — login page, Google OAuth + magic link form, reads `?next=` param for post-auth redirect
- `app/auth/callback/route.ts` — PKCE code exchange, redirects to `?next` or `/my-parties`
- `app/my-parties/page.tsx` — server component, redirects to `/login` if no session, queries parties by `host_email`
- `components/auth/SignOutButton.tsx` — client component, calls `supabase.auth.signOut()` then `router.push('/')`
- `middleware.ts` — runs on ALL routes, refreshes session cookie on every request. Redirects `/create` and `/my-parties` to `/login?next=` if unauthenticated.

**Session persistence:**
- JWT expiry: set to `604800` (7 days) in Supabase → Auth → Settings
- Refresh token: 60 days
- Middleware refreshes on every page visit to keep session alive

**Nav auth state:**
- Logged out → shows `Log in` button (links to `/login`)
- Logged in → shows `NavMenu` component (hamburger + initials avatar dropdown)

**NavMenu** (`components/nav/NavMenu.tsx`):
- Orange initials circle (first 2 chars of email)
- Dropdown: signed-in email, My parties, Create new invite, Help & FAQ, Sign out
- Lucide icons, closes on outside click, fade-in animation

---

## Persistent Access Link

When a party is created, a UUID token is generated in `host_tokens` table. This gives every user a permanent bookmarkable URL:

- **`/access/[token]`** — looks up email by token → calls `supabase.auth.admin.generateLink()` → redirects through Supabase magic link → user lands on `/my-parties` fully signed in
- Token returned from `POST /api/create-party` as `accessToken`
- Shown on success page with copy button (`components/share/PersonalLinkCopy.tsx`)
- Emailed to host in `sendPartyCreated` email

**Supabase SQL required:**
```sql
CREATE TABLE IF NOT EXISTS host_tokens (
  email TEXT PRIMARY KEY,
  token UUID DEFAULT gen_random_uuid() NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Routes

| Route | File | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Landing page. Server component — checks session for nav. |
| `/login` | `app/login/page.tsx` | Login with Google OAuth or magic link. Reads `?next=` param. |
| `/auth/callback` | `app/auth/callback/route.ts` | PKCE exchange → redirects to `?next` or `/my-parties` |
| `/create` | `app/create/page.tsx` | 5-step wizard. **Requires auth**. Auto-fills host email from session. |
| `/create/success` | `app/create/success/page.tsx` | Post-creation — invite preview + SharePanel + personal link copy |
| `/access/[token]` | `app/access/[token]/route.ts` | Permanent personal login link |
| `/my-parties` | `app/my-parties/page.tsx` | User's party list. **Requires auth**. Uses `PartyCard` client component. |
| `/dashboard/[partyId]` | `app/dashboard/[partyId]/page.tsx` | Host dashboard. Expiry check **disabled** (re-enable later). |
| `/party/[partyId]` | `app/party/[partyId]/page.tsx` | Guest invite — **always shows invite + RSVP** (no date-based mode switching). |
| `/party/[partyId]/photos` | `app/party/[partyId]/photos/page.tsx` | Photo upload. Party plan → upload UI. Free plan → upgrade card ($9.99 CTA). |
| `/party/[partyId]/wall` | `app/party/[partyId]/wall/page.tsx` | Live TV photo wall (premium) |
| `/coming-soon` | `app/coming-soon/page.tsx` | Marketing page |

---

## API Routes

| Endpoint | Purpose |
|---|---|
| `POST /api/create-party` | Creates party. **Free limit removed** (DB trigger dropped via CASCADE). Upserts `host_tokens`. Sends `sendPartyCreated` email. Returns `{ partyId, accessToken }`. |
| `POST /api/rsvp` | Inserts RSVP, enforces plan limits, dedupes, increments `rsvp_count`, emails host + guest. |
| `POST /api/upload-photo` | Multipart upload. Free plan blocked (`MAX_PHOTOS.free = 0`). Party: 100 photos. |
| `PATCH /api/photos/[id]` | Toggle `is_approved`, `is_featured`, `flagged`. |
| `DELETE /api/photos/[id]` | Removes from Storage + DB. |
| `GET /api/download-photos` | Zips all party photos via JSZip. |
| `GET /api/parties/[id]/dashboard` | Returns party + RSVPs + photo count + stats. |
| `POST /api/stripe/checkout` | Creates Stripe Checkout session. |
| `POST /api/stripe/webhook` | Marks paid, updates plan + expiry, sends published email. |
| `POST /api/themes/generate` | Premium-only Claude-generated custom theme JSON. |
| `GET /api/cron/*` | expire-dashboards, expiry-warnings, delete-expired-photos. Bearer-auth. |

---

## Key Components

### `components/nav/`
- `NavMenu.tsx` — client component, hamburger dropdown, initials avatar, Lucide icons

### `components/auth/`
- `SignOutButton.tsx` — client sign-out

### `components/share/`
- `SharePanel.tsx`, `PersonalLinkCopy.tsx`, `QRCode.tsx`

### `components/create/`
- `StepIndicator.tsx` — orange active state, DM Sans
- `ThemePicker.tsx`, `LayoutPicker.tsx` — orange active states
- `PartyDetailsForm.tsx` + `HostDetailsForm.tsx` — `HostDetailsForm` accepts `lockedEmail` prop showing locked "Verified" field when logged in

### `components/dashboard/`
- `PartyCard.tsx` — **Client component** (hover effects). Used in `/my-parties`.
- `StatsBar.tsx`, `RSVPList.tsx`, `PhotoGallery.tsx` — DM Sans, orange accents (no Fredoka/pink)
- `QuickActions.tsx` — plan-aware: free shows "Unlock Photo Uploads" upgrade button; paid shows "Copy Photos Link"

### `components/landing/`
- `CelebrationBackground.tsx` — 5 balloons, 18 confetti, 3 streamers (perf-optimised)

---

## Emails (`lib/emails.ts`)

| Function | Trigger |
|---|---|
| `sendPartyCreated` | On party creation — includes personal access link |
| `sendRsvpNotification` | When guest RSVPs |
| `sendInvitePublished` | After Stripe payment |
| `sendGuestConfirmation` | To attending guests |
| `sendExpiryWarning` | 3 days before dashboard expires |

**Custom SMTP:** Supabase → Project Settings → Auth → SMTP → use Resend (`smtp.resend.com:465`, username `resend`, password = Resend API key) to avoid free-tier rate limits.

**Magic link email template:** Customised in Supabase Auth → Email Templates → Magic Link. Pixvite branding, orange pill CTA button.

---

## E2E Tests (Playwright)

**Config:** `playwright.config.ts` — `public` project (unauthenticated) + `authenticated` project (real session via `storageState`).

**Files:**
- `tests/global-setup.ts` — creates test user `e2e-test@pixvite-test.com`, verifies magic link via Supabase REST API, saves session to `tests/auth-state.json`
- `tests/global-teardown.ts` — cleans up test data
- `tests/e2e/auth.spec.ts` — 18 tests (login page, redirects, access links, nav)
- `tests/e2e/create.spec.ts` — 5 tests (unauthenticated create redirects)
- `tests/e2e/landing.spec.ts` — 5 tests (hero, nav, CTA, pricing)
- `tests/e2e/navigation.spec.ts` — 5 tests (routes, 404, logo)
- `tests/e2e/authenticated.spec.ts` — 13 tests (nav dropdown, my-parties, full create flow, success page, sign out)

**Status: 46/46 passing**. Run with `npx playwright test`.

---

## Database Schema

**`parties`** — id TEXT PK (slug), child_name, age, theme, layout, date, time, location, message, host_name, host_email, host_phone, plan, stripe_paid, stripe_session, created_at, party_date, rsvp_count, dashboard_expires_at

**`rsvps`** — id UUID, party_id FK, guest_name, attending, guest_count, message, created_at, guest_email

**`photos`** — id UUID, party_id FK, uploader_name, storage_path, public_url, created_at, is_approved, is_featured, flagged, gdpr_consent_at

**`host_tokens`** — email TEXT PK, token UUID UNIQUE, created_at

**Dropped DB triggers:** `check_free_invite_limit` / `enforce_free_invite_limit` dropped via `DROP FUNCTION IF EXISTS check_free_invite_limit() CASCADE`

**Storage:** Bucket `party-photos` (public, max 10MB). Path: `{partyId}/{timestamp}-{rand}.{ext}`

---

## Stripe

- One-time payments only (`mode: 'payment'`), no subscriptions
- `party`: $9.99 · `premium`: $19.99 (hidden in UI)
- Webhook `checkout.session.completed` → sets `stripe_paid=true`, plan, `dashboard_expires_at`, fires email

---

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_STRIPE_PARTY_PRICE_ID
NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID
RESEND_API_KEY
RESEND_FROM_EMAIL
NEXT_PUBLIC_APP_URL
ANTHROPIC_API_KEY
CRON_SECRET
```

---

## Logos

- `public/logo.svg` — horizontal logo: balloon mark + "Pixvite" wordmark
- `public/logo-square.svg` — 120×120 for Google OAuth consent screen

---

## Things Deliberately Disabled (Re-enable Later)

1. **Free invite limit** — removed from API; DB trigger dropped. Re-add when enforcing plans.
2. **Dashboard expiry** — `isExpired` check commented out in `app/dashboard/[partyId]/page.tsx`. Uncomment two lines to re-enable.

---

## Pending / Next Steps

- Deploy to **Vercel** (recommended — native Next.js support, free Hobby plan)
- After deploy: update `NEXT_PUBLIC_APP_URL`, Supabase Site URL + redirect URLs, Stripe webhook endpoint
- Re-enable free invite limit and dashboard expiry when ready to monetise
