# Pixvite — Claude Code Project Context

Animated birthday party invitation platform. Hosts create themed invites, share via WhatsApp/email, collect RSVPs, and guests upload photos to a live TV wall on party day.

- **Folder:** `Rsvply/` (legacy name)
- **Brand:** Pixvite
- **Stack:** Next.js 14 App Router · TypeScript · Tailwind CSS · Supabase · Stripe · Resend · Anthropic Claude API · Framer Motion

---

## Design System (Current)

**Aesthetic:** Liquid glass / glassmorphism. Colorful gradient mesh background (fixed attachment, shows through all transparent sections).

**Fonts:** Playfair Display (headings) + DM Sans (body) — loaded via Google Fonts in `app/layout.tsx`

**Colors:**
- All text: `#FFFFFF` on the gradient mesh background
- Orange accent: `#F97316` (used sparingly)
- Body background: multi-layer radial gradient mesh (red/pink/teal/orange blobs over a blue-grey base), `background-attachment: fixed` in `app/globals.css`
- All sections in `page.tsx`: `background: 'transparent'` so the mesh shows through

**Liquid Glass Buttons** (defined in `app/globals.css`):
- `.liquid-glass-btn` — neutral frosted pill: `rgba(255,255,255,0.18)` + `backdrop-filter: blur(24px)`
- `.liquid-glass-btn-primary` — adds orange inner glow
- `.liquid-glass-btn-sm` — smaller padding
- All 6 button locations in `app/page.tsx` use these classes

**Fan Cards** (landing hero theme preview):
- 5 cards spread horizontally with `position: absolute`, explicit `left: calc(50% ± Npx)` positions
- `transform: rotate(Ndeg) scale(N)`, `transformOrigin: 'bottom center'`
- `className="fan-card"` + CSS hover system in `app/globals.css`
- Per-card glow via `--card-glow` CSS custom property (RGB triplet)
- Cards: Unicorn (−335px, −12°), Dinosaur (−205px, −6°), Space (−75px, center), Princess (+55px, +6°), Mermaid (+185px, +12°)

**`CelebrationBackground.tsx`** — performance-optimized: 5 balloons, 18 confetti, 3 streamers (was reduced from much larger numbers to fix page slowness).

---

## Routes

| Route | File | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Landing page — hero, fan theme gallery, how it works, features, pricing |
| `/create` | `app/create/page.tsx` | 5-step invite creation wizard (Plan → Theme → Layout → Party → Host) |
| `/create/success` | `app/create/success/page.tsx` | Post-Stripe success — invite preview + SharePanel |
| `/dashboard/[partyId]` | `app/dashboard/[partyId]/page.tsx` | Host dashboard — stats, RSVP list, photo gallery, expiry gating |
| `/party/[partyId]` | `app/party/[partyId]/page.tsx` | Guest URL — switches mode based on date (invite / photo upload / gallery) |
| `/party/[partyId]/wall` | `app/party/[partyId]/wall/page.tsx` | Live TV photo wall (Supabase Realtime, premium plan) |
| `/coming-soon` | `app/coming-soon/page.tsx` | Marketing page for future event types |

---

## API Routes

| Endpoint | Purpose |
|---|---|
| `POST /api/create-party` | Creates party record. Enforces 1 free invite per email. Generates slug (`childname-theme-rand6`). |
| `POST /api/rsvp` | Inserts RSVP, enforces plan limits, dedupes by name, increments `rsvp_count`, emails host + guest. |
| `POST /api/upload-photo` | Multipart upload to Supabase Storage. Checks plan photo limits, rate-limits 1/uploader/10s. |
| `PATCH /api/photos/[id]` | Toggle `is_approved`, `is_featured`, `flagged`. |
| `DELETE /api/photos/[id]` | Removes from Storage + DB. |
| `GET /api/download-photos` | Zips all party photos via JSZip and streams back. |
| `GET /api/parties/[id]/dashboard` | Returns party + RSVPs + photo count + computed stats. |
| `POST /api/stripe/checkout` | Creates Stripe Checkout session for party/premium plan. |
| `POST /api/stripe/webhook` | Verifies Stripe signature, marks paid, updates plan + expiry, sends published email. |
| `POST /api/themes/generate` | Premium-only. Calls Claude (claude-opus-4-5) to generate a custom theme JSON. |
| `GET /api/cron/expire-dashboards` | Counts expired dashboards. Bearer-auth. |
| `GET /api/cron/expiry-warnings` | Emails hosts expiring within 3 days. Bearer-auth. |
| `GET /api/cron/delete-expired-photos` | Deletes Storage files + DB for parties expired >7 days. Bearer-auth. |

---

## Components

### `components/create/`
- `StepIndicator.tsx` — 5-step progress bar
- `ThemePicker.tsx` — Theme grid; free plan restricted to `FREE_THEMES`
- `LayoutPicker.tsx` — Cinematic / Storybook / Chatbot selector (Storybook + Chatbot are paid)
- `PartyDetailsForm.tsx` + `HostDetailsForm.tsx` — Wizard form steps
- `ThemeSelectedBurst.tsx` — Confetti burst animation on theme select

### `components/invite/`
- `InviteRenderer.tsx` — Routes to correct layout based on `party.layout`
- `RSVPForm.tsx` — Guest RSVP form (name, attending, guest count, message)
- `RSVPLimitMessage.tsx` — Shown when plan RSVP cap is hit
- `SuccessScreen.tsx` — Post-RSVP confirmation with theme-aware animation

### `components/layouts/`
- `CinematicLayout.tsx` — Full-screen animated invite (default, all plans)
- `StorybookLayout.tsx` — Card storybook style (paid)
- `ChatbotLayout.tsx` — Conversational chatbot UI (paid)

### `components/dashboard/`
- `StatsBar.tsx` — Header: total RSVPs, attending, declining, guests, photos
- `RSVPList.tsx` — Sortable RSVP table
- `PhotoGallery.tsx` — Masonry/grid gallery
- `QuickActions.tsx` — Copy link, open wall, download CSV/ZIP

### `components/photos/`
- `PhotoUpload.tsx` — Guest photo upload with GDPR consent
- `LiveWall.tsx` — TV wall with Supabase Realtime subscription + QR code

### `components/share/`
- `SharePanel.tsx` — Copy link, WhatsApp share, QR code
- `QRCode.tsx` — Wrapper around `react-qr-code`

### `components/landing/`
- `CelebrationBackground.tsx` — Animated balloons + confetti + streamers
- `HeroInvitePreview.tsx` — Switchable invite preview widget
- `HeroCards3D.tsx` — 3D card landing visual
- `ScrollReveal.tsx` — Intersection Observer fade-in wrapper

### `components/themes/`
- Individual SVG character components for all themes
- `ThemeScene.tsx` — Exports `ConfettiBurst` and scene elements
- `characters/index.tsx` — Primary SVG character registry
- `characters/extended.tsx` — Extended set (29 themes)

### `components/ui/`
- `Button.tsx`, `Card.tsx`, `Input.tsx`, `Modal.tsx`
- `Toast.tsx` — Toast system with `ToastProvider` + `useToast()`
- `UpgradeModal.tsx` — Plan upgrade prompt

---

## `lib/` Key Files

| File | Purpose |
|---|---|
| `lib/themeConfig.ts` | `THEMES` array (29 themes), `getTheme()`, `getThemesByCategory()`, `getPopularThemes()` |
| `lib/planAccess.ts` | `MAX_RSVPS`, `MAX_PHOTOS`, `BLOCKED_FEATURES` per plan. `planAllows()`, `checkPlanAccess()` |
| `lib/generatePartyId.ts` | Generates URL slug: `"mia-dinosaur-abc123"` |
| `lib/emails.ts` | Resend templates: RSVP notification, invite published, guest confirmation, expiry warning |
| `lib/realtime.ts` | `broadcastPartyEvent()` — server-side Supabase Realtime broadcast |
| `lib/stripe.ts` | Stripe client singleton |
| `lib/utils.ts` | `cn()`, `appUrl()`, `formatPartyDate()`, `getPartyMode()`, `inviteUrl()`, `wallUrl()`, `dashboardUrl()` |
| `lib/supabase/client.ts` | Browser-side Supabase client |
| `lib/supabase/server.ts` | `createServerClient()` (anon) + `createServiceClient()` (service role, bypasses RLS) |
| `lib/theme/context.tsx` | `ThemeProvider`, `useTheme()`, `useMotionPreset()`, `useSpring()`, etc. |
| `lib/theme/registry.ts` | Per-theme `motionConfig` + `personality` (temperament, copy, vibeWord) |
| `lib/theme/runtime.ts` | `resolveTheme(id)` — merges ThemeConfig + registry + motion preset into ThemeRuntime |
| `lib/theme/vocabulary.ts` | `MOTION_PRESETS` — 9 physics presets: stomp, squishy, drift, orbital, snappy, regal, wild, sparkle, tactical |

---

## Types (`types/index.ts`)

```ts
type ThemeCategory = 'tv-characters' | 'heroes' | 'fantasy' | 'animals' | 'action' | 'classic'
type LayoutType = 'cinematic' | 'storybook' | 'chatbot'
type PlanType = 'free' | 'party' | 'premium'

// FREE_THEMES (10 always-unlocked IDs):
// unicorn, dinosaur, mermaid, superhero, princess, space,
// first-birthday, sports, gaming, rainbow

// PLANS:
// free: $0, party: $9.99 one-time, premium: $19.99 (hidden in UI, kept for DB compat)
```

---

## Database Schema (Supabase Postgres)

**`parties`** — `id` TEXT PK (slug), child_name, age, theme, layout, date, time, location, message, host_name, host_email, host_phone, plan, stripe_paid, stripe_session, created_at, party_date, rsvp_count, dashboard_expires_at

**`rsvps`** — id UUID, party_id FK→parties (cascade delete), guest_name, attending, guest_count, message, created_at, guest_email

**`photos`** — id UUID, party_id FK→parties (cascade delete), uploader_name, storage_path, public_url, created_at, is_approved, is_featured, flagged, gdpr_consent_at

**RLS:** Enabled on all tables. Public reads allowed. Service role handles all writes. No user auth — `partyId` slug is the access credential.

**Storage:** Bucket `party-photos` (public, max 10MB, images). Path: `{partyId}/{timestamp}-{rand}.{ext}`

---

## Stripe

- One-time payments only (`mode: 'payment'`), no subscriptions
- `party` plan: $9.99 · `premium` plan: $19.99 (hidden in UI)
- Webhook `checkout.session.completed` → sets `stripe_paid=true`, plan, `dashboard_expires_at` (30 days party, null for premium), fires "invite published" email
- Free tier: `stripe_paid` set `true` at creation, skips payment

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

## Architecture Patterns

1. **No user auth** — `partyId` slug is the host credential, shared via email only
2. **Plan gating** — enforced server-side in API routes via `lib/planAccess.ts`; client shows `UpgradeModal`
3. **Theme runtime engine** — separates static config (`themeConfig.ts`) from motion physics (`vocabulary.ts`) from personality copy (`registry.ts`). Components use `useTheme()`.
4. **Party mode switching** — same URL `/party/[partyId]` shows RSVP invite → photo upload → gallery based on `getPartyMode(date)`
5. **Cron jobs** — plain API routes secured with `Bearer <CRON_SECRET>`, called by external scheduler

---

## Pending / In Progress

- **Header fix** — user flagged header needs work (exact issue TBD)
- **Font change** — user wants to change the font (reference not yet confirmed)
- **Orange color** — user said orange (`#F97316`) is "slightly off", direction not yet confirmed
