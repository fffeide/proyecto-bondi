-- Proyecto Bondi: initial database schema snapshot.
-- Applied to Supabase project etuvrowgxkdgwqunerlk on 2026-11-27.
-- This is a schema snapshot, not yet a CLI-generated migration.

create extension if not exists pgcrypto;

create type public.gtfs_import_status as enum ('draft','validated','published','failed');
create type public.sign_type as enum ('qr','qr_nfc');
create type public.sign_status as enum ('planned','active','damaged','stolen','retired');
create type public.report_kind as enum ('passed','occupancy','traffic','safety');
create type public.report_status as enum ('pending','ok','hidden','flagged');
create type public.occupancy_level as enum ('empty','normal','full');
create type public.membership_role as enum ('sponsor','municipality','admin');
create type public.contract_status as enum ('prospect','negotiating','active','paused','ended');
create type public.sponsorship_status as enum ('pending','active','paused','ended');

create table public.municipality (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) > 0),
  contact_name text,
  contact_email text,
  contract_status public.contract_status not null default 'prospect',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gtfs_import (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'GCBA' check (length(btrim(source)) > 0),
  source_version text,
  imported_at timestamptz not null default now(),
  status public.gtfs_import_status not null default 'draft',
  published_at timestamptz,
  notes text
);
create unique index gtfs_one_published_import_per_source
  on public.gtfs_import(source) where status = 'published';

create table public.route (
  import_id uuid not null references public.gtfs_import(id) on delete cascade,
  route_id text not null check (length(btrim(route_id)) > 0),
  short_name text,
  long_name text,
  agency text,
  has_live_gps boolean not null default false,
  primary key (import_id, route_id)
);

create table public.stop (
  import_id uuid not null references public.gtfs_import(id) on delete cascade,
  stop_id text not null,
  name text not null check (length(btrim(name)) > 0),
  lat double precision check (lat is null or lat between -90 and 90),
  lon double precision check (lon is null or lon between -180 and 180),
  municipality_id uuid references public.municipality(id) on delete set null,
  primary key (import_id, stop_id)
);

create table public.trip (
  import_id uuid not null,
  trip_id text not null,
  route_id text not null,
  direction smallint check (direction is null or direction in (0,1)),
  headsign text,
  primary key (import_id, trip_id),
  foreign key (import_id, route_id) references public.route(import_id, route_id) on delete cascade
);

create table public.stop_time (
  import_id uuid not null,
  trip_id text not null,
  stop_id text not null,
  stop_sequence integer not null check (stop_sequence > 0),
  arrival_seconds integer check (arrival_seconds is null or arrival_seconds >= 0),
  departure_seconds integer check (departure_seconds is null or departure_seconds >= 0),
  primary key (import_id, trip_id, stop_sequence),
  foreign key (import_id, trip_id) references public.trip(import_id, trip_id) on delete cascade,
  foreign key (import_id, stop_id) references public.stop(import_id, stop_id) on delete cascade
);

create table public.sign (
  sign_id uuid primary key default gen_random_uuid(),
  import_id uuid not null,
  stop_id text not null,
  type public.sign_type not null default 'qr',
  installed_at timestamptz,
  permit_ref text,
  status public.sign_status not null default 'planned',
  created_at timestamptz not null default now(),
  foreign key (import_id, stop_id) references public.stop(import_id, stop_id) on delete restrict
);

create table public.scan_event (
  id bigint generated always as identity primary key,
  sign_id uuid not null references public.sign(sign_id) on delete restrict,
  ts timestamptz not null default now(),
  device_hash text check (device_hash is null or length(device_hash) <= 128),
  referrer text check (referrer is null or length(referrer) <= 512)
);

create table public.report (
  id uuid primary key default gen_random_uuid(),
  import_id uuid not null,
  stop_id text not null,
  route_id text,
  kind public.report_kind not null,
  value text not null check (length(btrim(value)) > 0),
  ts timestamptz not null default now(),
  device_hash text check (device_hash is null or length(device_hash) <= 128),
  trust_score numeric(5,2) not null default 0 check (trust_score between 0 and 100),
  status public.report_status not null default 'pending',
  foreign key (import_id, stop_id) references public.stop(import_id, stop_id) on delete restrict,
  foreign key (import_id, route_id) references public.route(import_id, route_id) on delete restrict,
  check (
    (kind = 'occupancy' and value in ('empty','normal','full')) or
    (kind = 'passed' and value = 'passed') or
    (kind = 'traffic' and value in ('clear','moderate','heavy')) or
    (kind = 'safety' and value in ('no_lighting','damaged_shelter','unsafe_area','other_fixed'))
  )
);

create table public.observed_headway (
  import_id uuid not null,
  stop_id text not null,
  route_id text not null,
  hour_bucket timestamptz not null,
  median_minutes numeric(7,2) not null check (median_minutes > 0),
  samples integer not null default 0 check (samples >= 0),
  updated_at timestamptz not null default now(),
  primary key (import_id, stop_id, route_id, hour_bucket),
  foreign key (import_id, stop_id) references public.stop(import_id, stop_id) on delete cascade,
  foreign key (import_id, route_id) references public.route(import_id, route_id) on delete cascade
);

create table public.sponsor (
  id uuid primary key default gen_random_uuid(),
  business_name text not null check (length(btrim(business_name)) > 0),
  contact_name text,
  contact_email text,
  category text,
  tier text not null default 'basic' check (tier in ('basic','featured','neighborhood')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.sponsorship (
  id uuid primary key default gen_random_uuid(),
  sponsor_id uuid not null references public.sponsor(id) on delete restrict,
  sign_id uuid not null references public.sign(sign_id) on delete restrict,
  starts_at timestamptz not null,
  ends_at timestamptz check (ends_at is null or ends_at > starts_at),
  monthly_price numeric(12,2) not null check (monthly_price >= 0),
  status public.sponsorship_status not null default 'pending',
  created_at timestamptz not null default now()
);
create unique index sponsorship_one_active_per_sign
  on public.sponsorship(sign_id) where status = 'active';

create table public.coupon (
  id uuid primary key default gen_random_uuid(),
  sponsorship_id uuid not null references public.sponsorship(id) on delete cascade,
  code text not null unique check (length(btrim(code)) > 0),
  discount text not null check (length(btrim(discount)) > 0),
  redeemed_count integer not null default 0 check (redeemed_count >= 0),
  created_at timestamptz not null default now()
);

create table public.profile (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.membership (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.membership_role not null,
  sponsor_id uuid references public.sponsor(id) on delete cascade,
  municipality_id uuid references public.municipality(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (
    (role = 'admin' and sponsor_id is null and municipality_id is null) or
    (role = 'sponsor' and sponsor_id is not null and municipality_id is null) or
    (role = 'municipality' and municipality_id is not null and sponsor_id is null)
  )
);
create unique index membership_admin_unique on public.membership(user_id) where role = 'admin';
create unique index membership_sponsor_unique on public.membership(user_id, sponsor_id) where role = 'sponsor';
create unique index membership_municipality_unique on public.membership(user_id, municipality_id) where role = 'municipality';

create index route_import_short_name_idx on public.route(import_id, short_name);
create index stop_import_name_idx on public.stop(import_id, name);
create index stop_municipality_idx on public.stop(municipality_id);
create index trip_route_idx on public.trip(import_id, route_id);
create index stop_time_stop_idx on public.stop_time(import_id, stop_id);
create index sign_stop_status_idx on public.sign(import_id, stop_id, status);
create index scan_event_sign_ts_idx on public.scan_event(sign_id, ts desc);
create index report_stop_route_ts_idx on public.report(import_id, stop_id, route_id, ts desc);
create index report_status_ts_idx on public.report(status, ts desc);
create index sponsorship_sponsor_status_idx on public.sponsorship(sponsor_id, status);
create index sponsorship_sign_status_idx on public.sponsorship(sign_id, status);
create index membership_user_role_idx on public.membership(user_id, role);
create index coupon_sponsorship_id_idx on public.coupon(sponsorship_id);
create index membership_sponsor_id_idx on public.membership(sponsor_id);
create index membership_municipality_id_idx on public.membership(municipality_id);
create index observed_headway_route_fk_idx on public.observed_headway(import_id, route_id);
create index report_route_fk_idx on public.report(import_id, route_id) where route_id is not null;

alter table public.municipality enable row level security;
alter table public.gtfs_import enable row level security;
alter table public.route enable row level security;
alter table public.stop enable row level security;
alter table public.trip enable row level security;
alter table public.stop_time enable row level security;
alter table public.sign enable row level security;
alter table public.scan_event enable row level security;
alter table public.report enable row level security;
alter table public.observed_headway enable row level security;
alter table public.sponsor enable row level security;
alter table public.sponsorship enable row level security;
alter table public.coupon enable row level security;
alter table public.profile enable row level security;
alter table public.membership enable row level security;

-- Current least-privilege grants (updated 2026-11-28 by migration
-- 20261128005839_least_privilege_data_api_grants).
revoke all privileges on all tables in schema public from anon, authenticated;
revoke all privileges on all sequences in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
grant select on public.gtfs_import, public.route, public.stop, public.trip, public.stop_time, public.sign to anon, authenticated;
grant select, update on public.profile to authenticated;
grant select on public.membership to authenticated;

-- Default privileges for objects created by postgres in public.
alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke usage, select on sequences from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke execute on functions from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke execute on functions from public;

create policy "Public can read published GTFS imports"
  on public.gtfs_import for select to anon, authenticated
  using (status = 'published');
create policy "Public can read published routes"
  on public.route for select to anon, authenticated
  using (exists (select 1 from public.gtfs_import i where i.id = route.import_id and i.status = 'published'));
create policy "Public can read published stops"
  on public.stop for select to anon, authenticated
  using (exists (select 1 from public.gtfs_import i where i.id = stop.import_id and i.status = 'published'));
create policy "Public can read published trips"
  on public.trip for select to anon, authenticated
  using (exists (select 1 from public.gtfs_import i where i.id = trip.import_id and i.status = 'published'));
create policy "Public can read published stop times"
  on public.stop_time for select to anon, authenticated
  using (exists (select 1 from public.gtfs_import i where i.id = stop_time.import_id and i.status = 'published'));
create policy "Public can read active signs"
  on public.sign for select to anon, authenticated
  using (status = 'active' and exists (select 1 from public.gtfs_import i where i.id = sign.import_id and i.status = 'published'));

create policy "Users can read own profile"
  on public.profile for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can update own profile"
  on public.profile for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can read own memberships"
  on public.membership for select to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger municipality_set_updated_at before update on public.municipality
  for each row execute function public.set_updated_at();
create trigger sponsor_set_updated_at before update on public.sponsor
  for each row execute function public.set_updated_at();
create trigger profile_set_updated_at before update on public.profile
  for each row execute function public.set_updated_at();
