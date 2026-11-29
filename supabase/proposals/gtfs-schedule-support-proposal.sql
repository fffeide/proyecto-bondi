-- PROPOSAL ONLY — DO NOT APPLY DIRECTLY.
-- Proyecto Bondi: GTFS calendar, frequency, shapes and feed metadata.
-- Prepared against supabase/schema.sql snapshot dated 2026-11-27.
-- Requires review against live schema/migration history before any migration.
-- This file is intentionally outside supabase/migrations.

begin;

alter table public.gtfs_import
  add column if not exists publisher_name text,
  add column if not exists publisher_url text,
  add column if not exists feed_version text,
  add column if not exists feed_start_date date,
  add column if not exists feed_end_date date,
  add column if not exists feed_language text,
  add column if not exists feed_contact_email text,
  add column if not exists feed_contact_url text,
  add column if not exists downloaded_at timestamptz,
  add column if not exists checksum_sha256 text
    check (checksum_sha256 is null or checksum_sha256 ~ '^[0-9a-fA-F]{64}$');

-- A service can be defined by calendar.txt, calendar_dates.txt, or both.
-- This parent table therefore must not be inferred from calendar.txt alone.
create table public.gtfs_service (
  import_id uuid not null references public.gtfs_import(id) on delete cascade,
  service_id text not null check (length(btrim(service_id)) > 0),
  primary key (import_id, service_id)
);

create table public.gtfs_calendar (
  import_id uuid not null,
  service_id text not null,
  monday boolean not null,
  tuesday boolean not null,
  wednesday boolean not null,
  thursday boolean not null,
  friday boolean not null,
  saturday boolean not null,
  sunday boolean not null,
  start_date date not null,
  end_date date not null,
  primary key (import_id, service_id),
  foreign key (import_id, service_id)
    references public.gtfs_service(import_id, service_id) on delete cascade,
  check (end_date >= start_date)
);

create table public.gtfs_calendar_date (
  import_id uuid not null,
  service_id text not null,
  service_date date not null,
  exception_type smallint not null check (exception_type in (1, 2)),
  primary key (import_id, service_id, service_date),
  foreign key (import_id, service_id)
    references public.gtfs_service(import_id, service_id) on delete cascade
);

create table public.gtfs_frequency (
  import_id uuid not null,
  trip_id text not null,
  start_seconds integer not null check (start_seconds >= 0),
  end_seconds integer not null check (end_seconds > start_seconds),
  headway_secs integer not null check (headway_secs > 0),
  exact_times smallint not null default 0 check (exact_times in (0, 1)),
  primary key (import_id, trip_id, start_seconds),
  foreign key (import_id, trip_id)
    references public.trip(import_id, trip_id) on delete cascade
);

create table public.gtfs_shape (
  import_id uuid not null references public.gtfs_import(id) on delete cascade,
  shape_id text not null check (length(btrim(shape_id)) > 0),
  primary key (import_id, shape_id)
);

create table public.gtfs_shape_point (
  import_id uuid not null,
  shape_id text not null,
  point_sequence integer not null check (point_sequence >= 0),
  lat double precision not null check (lat between -90 and 90),
  lon double precision not null check (lon between -180 and 180),
  distance_traveled double precision check (distance_traveled is null or distance_traveled >= 0),
  primary key (import_id, shape_id, point_sequence),
  foreign key (import_id, shape_id)
    references public.gtfs_shape(import_id, shape_id) on delete cascade
);

-- service_id is not FK'd directly to calendar: valid GTFS services can be
-- represented only by calendar_dates.txt. gtfs_service is the shared parent.
alter table public.trip
  add column service_id text,
  add column shape_id text,
  add constraint trip_service_fk
    foreign key (import_id, service_id)
    references public.gtfs_service(import_id, service_id)
    on delete no action deferrable initially deferred,
  add constraint trip_shape_fk
    foreign key (import_id, shape_id)
    references public.gtfs_shape(import_id, shape_id)
    on delete no action deferrable initially deferred;

alter table public.route
  add column route_type integer check (route_type is null or route_type >= 0);

create index gtfs_calendar_date_lookup_idx
  on public.gtfs_calendar_date(import_id, service_date, service_id);
create index gtfs_frequency_trip_idx
  on public.gtfs_frequency(import_id, trip_id);
create index gtfs_shape_point_order_idx
  on public.gtfs_shape_point(import_id, shape_id, point_sequence);
create index trip_service_idx
  on public.trip(import_id, service_id) where service_id is not null;
create index trip_shape_idx
  on public.trip(import_id, shape_id) where shape_id is not null;

-- Preserve least privilege. These tables are readable only for published feeds.
-- No INSERT/UPDATE/DELETE grants are given to anon or authenticated.
alter table public.gtfs_service enable row level security;
alter table public.gtfs_calendar enable row level security;
alter table public.gtfs_calendar_date enable row level security;
alter table public.gtfs_frequency enable row level security;
alter table public.gtfs_shape enable row level security;
alter table public.gtfs_shape_point enable row level security;

grant select on public.gtfs_service, public.gtfs_calendar,
  public.gtfs_calendar_date, public.gtfs_frequency,
  public.gtfs_shape, public.gtfs_shape_point to anon, authenticated;

create policy "Public can read services for published imports"
  on public.gtfs_service for select to anon, authenticated
  using (exists (
    select 1 from public.gtfs_import i
    where i.id = gtfs_service.import_id and i.status = 'published'
  ));

create policy "Public can read calendars for published imports"
  on public.gtfs_calendar for select to anon, authenticated
  using (exists (
    select 1 from public.gtfs_import i
    where i.id = gtfs_calendar.import_id and i.status = 'published'
  ));

create policy "Public can read calendar dates for published imports"
  on public.gtfs_calendar_date for select to anon, authenticated
  using (exists (
    select 1 from public.gtfs_import i
    where i.id = gtfs_calendar_date.import_id and i.status = 'published'
  ));

create policy "Public can read frequencies for published imports"
  on public.gtfs_frequency for select to anon, authenticated
  using (exists (
    select 1 from public.gtfs_import i
    where i.id = gtfs_frequency.import_id and i.status = 'published'
  ));

create policy "Public can read shapes for published imports"
  on public.gtfs_shape for select to anon, authenticated
  using (exists (
    select 1 from public.gtfs_import i
    where i.id = gtfs_shape.import_id and i.status = 'published'
  ));

create policy "Public can read shape points for published imports"
  on public.gtfs_shape_point for select to anon, authenticated
  using (exists (
    select 1 from public.gtfs_import i
    where i.id = gtfs_shape_point.import_id and i.status = 'published'
  ));

commit;

-- REVIEW NOTES:
-- Deletion semantics: trip->service and trip->shape use deferred NO ACTION.
-- This permits deleting an entire import graph inside one transaction while
-- preventing deletion of an individual referenced service or shape. Existing
-- report/sign RESTRICT references may still block deleting imports; preserve or
-- archive historical imports rather than promising unconditional hard deletion.
-- 1. Confirm whether trip.route_type is actually needed; canonical GTFS route_type
--    belongs to routes.txt / public.route, not trips.txt. It is included on route
--    only; remove trip.route_type above if no separate extension requires it.
-- 2. Consider adding stricter GTFS route_type range validation once the accepted
--    GTFS version/extensions are fixed; nonnegative accommodates extended types.
-- 3. Import transaction must insert gtfs_service before calendar/trip rows and
--    gtfs_shape before shape points/trip references.
-- 4. For feeds lacking calendar.txt, calendar_dates.txt must still populate
--    gtfs_service. Validate service coverage before status='validated'/'published'.
-- 5. Shapes are optional GTFS data; absence must not block feeds that legitimately
--    omit shapes. Never derive route geometry from unverified data.
-- 6. Before application, reconcile exact remote migration history and test RLS,
--    grants, constraints, PostgREST behavior and rollback on a disposable project.
