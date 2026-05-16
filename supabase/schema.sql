-- ═══════════════════════════════════════════════════════════
-- InviteAI — Supabase Schema
-- Paste this into Supabase Dashboard → SQL Editor → New Query
-- After running, go to Storage → create bucket "party-photos"
-- (public, max 10MB, image/jpeg|png|webp|heic)
-- ═══════════════════════════════════════════════════════════

-- ─────────────────────────────────────────
-- PARTIES
-- ─────────────────────────────────────────
create table if not exists parties (
  id              text primary key,
  child_name      text not null,
  age             integer not null,
  theme           text not null,
  layout          text not null default 'cinematic',
  date            date not null,
  time            text not null,
  location        text not null,
  message         text,
  host_name       text not null,
  host_email      text not null,
  host_phone      text,
  plan            text not null default 'basic',
  stripe_paid     boolean not null default false,
  stripe_session  text,
  created_at      timestamptz not null default now(),
  party_date      timestamptz
);

-- ─────────────────────────────────────────
-- RSVPS
-- ─────────────────────────────────────────
create table if not exists rsvps (
  id              uuid primary key default gen_random_uuid(),
  party_id        text not null references parties(id) on delete cascade,
  guest_name      text not null,
  attending       boolean not null,
  guest_count     integer not null default 1,
  message         text,
  created_at      timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- PHOTOS
-- ─────────────────────────────────────────
create table if not exists photos (
  id              uuid primary key default gen_random_uuid(),
  party_id        text not null references parties(id) on delete cascade,
  uploader_name   text not null,
  storage_path    text not null,
  public_url      text not null,
  created_at      timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────
create index if not exists idx_rsvps_party_id    on rsvps(party_id);
create index if not exists idx_photos_party_id   on photos(party_id);
create index if not exists idx_parties_host_email on parties(host_email);

-- ─────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────
alter table parties enable row level security;
alter table rsvps   enable row level security;
alter table photos  enable row level security;

drop policy if exists "Public can read parties"        on parties;
drop policy if exists "Service role manages parties"   on parties;
drop policy if exists "Public can insert rsvps"        on rsvps;
drop policy if exists "Public can read rsvps"          on rsvps;
drop policy if exists "Public can insert photos"       on photos;
drop policy if exists "Public can read photos"         on photos;

-- Anyone can read a party by ID (guests view invite)
create policy "Public can read parties"
  on parties for select using (true);

-- Service role (API routes) handles writes/updates
create policy "Service role manages parties"
  on parties for all using (true);

-- Anyone can create an RSVP (guests don't have accounts)
create policy "Public can insert rsvps"
  on rsvps for insert with check (true);

create policy "Public can read rsvps"
  on rsvps for select using (true);

-- Anyone can insert/read photos for a party
create policy "Public can insert photos"
  on photos for insert with check (true);

create policy "Public can read photos"
  on photos for select using (true);

-- ═══════════════════════════════════════════════════════════
-- STORAGE BUCKET
-- After running this script, go to Storage in the Supabase
-- dashboard and create a public bucket named: party-photos
-- ═══════════════════════════════════════════════════════════
