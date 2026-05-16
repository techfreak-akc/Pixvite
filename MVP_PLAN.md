# Pixvite — MVP Implementation Plan
> Last updated: May 2026

---

## The One-Line Pitch
A parent creates a beautiful themed birthday invite in 3 minutes, shares a link, and collects RSVPs — no design skills, no WhatsApp chaos.

---

## MVP Scope

### In
- Create invite (5-step wizard: Plan → Theme → Layout → Party details → Host details)
- Beautiful themed invite page (new card design with character, wave, chips, RSVP form)
- RSVP collection + dashboard
- Free plan (3 themes, 20 RSVPs, 7-day dashboard, watermark)
- Party plan $9.99 (all 30 themes, unlimited RSVPs, 30-day dashboard)
- RSVP email notification to host (via Resend)
- RSVP confirmation copy shown to guest after submitting

### Out (post-launch)
- Photo uploads
- Live TV wall
- Premium plan ($19.99)
- AI-generated invite copy
- QR code sharing
- Multi-language support

---

## Pricing (Launch)

| Plan     | Price  | Themes          | RSVPs     | Dashboard  | Watermark |
|----------|--------|-----------------|-----------|------------|-----------|
| Free     | $0     | 3 (Dino, Rainbow, 1st Bday) | 20 max | 7 days | Yes |
| Party 🎉 | $9.99  | All 30          | Unlimited | 30 days    | No        |

> Premium plan exists in code but is not marketed at launch. Hide it from the pricing UI.

---

## Tech Stack (already built)
- **Frontend**: Next.js 14 App Router, TypeScript, Tailwind CSS
- **Database**: Supabase (PostgreSQL + RLS)
- **Payments**: Stripe Checkout (one-time)
- **Email**: Resend
- **Hosting**: Vercel

---

## Implementation Phases

### Phase 1 — Polish (Week 1)
Get the product looking and feeling right.

**P1.1 — Wire in new invite design**
- Replace current `InviteRenderer` cinematic layout with the new card design (phone-card, wave header, character, chips, themed copy, RSVP form)
- Each theme gets: its own header color, character SVG/emoji, and themed button copy ("ROAR, YES!" for dino, "Oink, YES!" for Peppa, etc.)
- Floating background particles use theme colors
- Files: `components/invite/InviteRenderer.tsx`, `components/invite/layouts/Cinematic.tsx`

**P1.2 — Themed copy per theme**
- Add `rsvpYes`, `rsvpNo`, `submitLabel`, `characterTagline` fields to each theme in `lib/themeConfig.ts`
- Example for Dinosaur: `rsvpYes: "🦕 ROAR, YES!"`, `submitLabel: "🦖 Send My RSVP! Roar!"`

**P1.3 — RSVP confirmation screen**
- After guest submits, show a themed "You're on the list!" screen instead of a plain toast
- Show: character emoji, confirmation message, party date reminder
- File: `components/invite/RSVPConfirmation.tsx` (new)

**P1.4 — Simplify pricing page on /create**
- Remove Premium card from PlanPicker (or grey it out as "Coming soon")
- Keep Free + Party only
- Update copy to be sharper and benefit-driven

---

### Phase 2 — Infrastructure (Week 1–2)
Make sure money and emails actually work.

**P2.1 — Stripe end-to-end test**
- Create Party price in Stripe dashboard ($9.99 one-time)
- Set `STRIPE_PARTY_PRICE_ID` in `.env.local` and Vercel
- Test full checkout flow with card `4242 4242 4242 4242`
- Verify webhook sets `stripe_paid = true` on party row
- Test webhook locally with Stripe CLI: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

**P2.2 — Resend email setup**
- Create Resend account, verify sending domain
- Set `RESEND_API_KEY` in `.env.local` and Vercel
- Test: create invite → guest RSVPs → host gets email notification
- Email should include: guest name, attending status, guest count, party date
- File: `app/api/rsvp/route.ts` already has Resend stub — fill it in

**P2.3 — Supabase RLS audit**
- Ensure guests can INSERT to rsvps table (no auth required)
- Ensure guests cannot READ other guests' RSVPs
- Ensure only service role can update parties table (stripe_paid, rsvp_count)
- Run through Supabase policy editor

**P2.4 — Environment variables checklist**
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_PARTY_PRICE_ID=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=https://pixvite.com
```

---

### Phase 3 — QA (Week 2)
Test every flow manually before launch.

**Critical paths to test:**

| Flow | Steps | Pass? |
|------|-------|-------|
| Free invite | Create → skip Stripe → success page → share link → guest RSVPs → host gets email | |
| Free RSVP limit | 20th RSVP submits → 21st sees "list is full" screen | |
| Free duplicate | Same email tries 2nd free invite → sees error toast | |
| Paid invite | Create → Stripe checkout → pay → success page → invite live | |
| Dashboard expiry | Free party after 7 days → dashboard shows expired screen | |
| Mobile | All screens on iPhone SE viewport (375px) | |
| Dark mode | Nothing breaks visually | |

---

### Phase 4 — Launch (Week 2)
Ship it.

**P4.1 — Deploy to Vercel**
- Connect GitHub repo to Vercel
- Set all environment variables in Vercel dashboard
- Set `NEXT_PUBLIC_APP_URL` to production domain
- Enable Vercel Analytics

**P4.2 — Domain**
- Point `pixvite.com` (or chosen domain) to Vercel
- Update `NEXT_PUBLIC_APP_URL`

**P4.3 — Stripe production keys**
- Switch from Stripe test keys to live keys in Vercel
- Re-register webhook endpoint with live Stripe dashboard pointing to production URL

**P4.4 — Smoke test on production**
- Create one real free invite
- Create one real paid invite (use a real $0.50 test charge or just test with test mode first)
- Verify emails land in inbox (not spam)

**P4.5 — Soft launch**
- Share with 5–10 parents in your network
- Ask them to create an invite and tell you where they got confused
- Watch for Supabase errors in the dashboard

---

## Post-Launch Roadmap (Month 2+)

| Feature | Why | Effort |
|---------|-----|--------|
| Photo uploads (Party plan) | Upsell hook, high perceived value | Medium |
| AI-written invite copy | Premium differentiator | Medium |
| Premium plan ($19.99) | Live TV wall + unlimited photos | Low (already built) |
| QR code on success page | Makes sharing at party easy | Low |
| Guest list CSV export | Hosts want this for catering | Low |
| Reminder email to guests | 24h before party | Low |
| Analytics (views vs RSVPs) | Host insight, feels premium | Medium |

---

## Success Metrics (Month 1)
- 50 invites created
- 10 paid conversions (Party plan)
- < 5% RSVP form error rate
- Host email delivery > 95%

---

## Open Questions Before Launch
- [ ] What domain? (pixvite.com?)
- [ ] Do we want Google/Apple login or keep it email-only?
- [ ] Should free plan show "Upgrade" nudge inside the dashboard?
- [ ] Do we add a landing page or go straight to /create?
