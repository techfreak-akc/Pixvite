-- ═══════════════════════════════════════════════════════════
-- Migration 001: Add backend columns for RSVPly features
-- Paste into Supabase Dashboard → SQL Editor → New Query
-- ═══════════════════════════════════════════════════════════

-- ─────────────────────────────────────────
-- PARTIES: new columns
-- ─────────────────────────────────────────

-- rsvp_count: cached count so we don't do COUNT(*) on every RSVP check
alter table parties
  add column if not exists rsvp_count        integer not null default 0;

-- dashboard_expires_at: NULL for premium (never expires), set for party plan (+30 days from payment)
alter table parties
  add column if not exists dashboard_expires_at timestamptz;

-- ─────────────────────────────────────────
-- RSVPS: new columns
-- ─────────────────────────────────────────

-- guest_email: optional, for sending the guest a confirmation email
alter table rsvps
  add column if not exists guest_email text;

-- ─────────────────────────────────────────
-- PHOTOS: new columns
-- ─────────────────────────────────────────

-- is_approved: host can approve/hide photos on the wall (NULL = pending, true = approved, false = hidden)
alter table photos
  add column if not exists is_approved boolean;

-- is_featured: host can star a photo to show it larger on the TV wall
alter table photos
  add column if not exists is_featured boolean not null default false;

-- flagged: guests or AI can flag inappropriate content
alter table photos
  add column if not exists flagged boolean not null default false;

-- gdpr_consent_at: timestamp when uploader gave GDPR consent
alter table photos
  add column if not exists gdpr_consent_at timestamptz;

-- ─────────────────────────────────────────
-- INDEXES: for new columns
-- ─────────────────────────────────────────

create index if not exists idx_photos_party_approved
  on photos(party_id, is_approved);

create index if not exists idx_photos_party_featured
  on photos(party_id, is_featured);

create index if not exists idx_parties_expires_at
  on parties(dashboard_expires_at)
  where dashboard_expires_at is not null;

-- ─────────────────────────────────────────
-- RLS: allow host to update photos
-- ─────────────────────────────────────────
drop policy if exists "Service role manages photos"  on photos;
drop policy if exists "Service role manages rsvps"   on rsvps;

create policy "Service role manages photos"
  on photos for all using (true);

create policy "Service role manages rsvps"
  on rsvps for all using (true);

-- ═══════════════════════════════════════════════════════════
-- After running this migration, the following API routes
-- will fully work:
--   POST   /api/rsvp               (duplicate check, expiry, guest email)
--   POST   /api/upload-photo       (rate limit, GDPR consent)
--   PATCH  /api/photos/[id]        (approve/feature/flag)
--   DELETE /api/photos/[id]        (storage + db delete)
--   GET    /api/parties/[id]/dashboard
-- ═══════════════════════════════════════════════════════════
