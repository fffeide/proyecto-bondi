-- Bondi pilot catalog: independently curated lines, physical stops and route paths.
-- This migration is intentionally prepared for review; it has NOT been applied remotely.
-- Public users can read published records. Only authenticated users with membership.role=admin can edit.

create table public.pilot_line (
  id uuid primary key default gen_random_uuid(),
  code text not null check (length(btrim(code)) between 1 and 12),
  branch text not null default '' check (length(branch) <= 12),
  display_name text not null check (length(btrim(display_name)) between 1 and 120),
  operator_name text,
  status text not null default 'draft'
    check (status in ('draft','documentary','field_verified','published','archived')),
  source_type text not null default 'manual'
    check (source_type in ('manual','municipal_historical','official_current','operator','field_survey','community')),
  source_url text check (source_url is null or source_url like 'https://%'),
  source_note text check (source_note is null or length(source_note) <= 2000),
  verified_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (code, branch)
);

create table public.pilot_stop (
  id uuid primary key default gen_random_uuid(),
  public_code text unique,
  name text not null check (length(btrim(name)) between 1 and 160),
  street text not null check (length(btrim(street)) between 1 and 120),
  cross_street text check (cross_street is null or length(cross_street) <= 120),
  address_hint text check (address_hint is null or length(address_hint) <= 240),
  lat double precision,
  lon double precision,
  street_side text not null default 'unknown'
    check (street_side in ('north','south','east','west','median','unknown')),
  status text not null default 'draft'
    check (status in ('draft','documentary','field_verified','published','archived')),
  source_type text not null default 'manual'
    check (source_type in ('manual','municipal_historical','official_current','operator','field_survey','community')),
  source_url text check (source_url is null or source_url like 'https://%'),
  source_note text check (source_note is null or length(source_note) <= 2000),
  verified_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (lat is null or lat between -90 and 90),
  check (lon is null or lon between -180 and 180),
  check (status <> 'published' or (lat is not null and lon is not null and verified_at is not null))
);

create table public.pilot_stop_line (
  id uuid primary key default gen_random_uuid(),
  stop_id uuid not null references public.pilot_stop(id) on delete cascade,
  line_id uuid not null references public.pilot_line(id) on delete cascade,
  direction text not null check (direction in ('ida','vuelta')),
  destination text check (destination is null or length(destination) <= 160),
  status text not null default 'draft'
    check (status in ('draft','documentary','field_verified','published','archived')),
  source_type text not null default 'manual'
    check (source_type in ('manual','municipal_historical','official_current','operator','field_survey','community')),
  source_url text check (source_url is null or source_url like 'https://%'),
  source_note text check (source_note is null or length(source_note) <= 2000),
  verified_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (stop_id, line_id, direction),
  check (status <> 'published' or verified_at is not null)
);

create table public.pilot_route_path (
  id uuid primary key default gen_random_uuid(),
  line_id uuid not null references public.pilot_line(id) on delete cascade,
  direction text not null check (direction in ('ida','vuelta')),
  geometry jsonb not null,
  status text not null default 'draft'
    check (status in ('draft','documentary','field_verified','published','archived')),
  source_type text not null default 'manual'
    check (source_type in ('manual','municipal_historical','official_current','operator','field_survey','community')),
  source_url text check (source_url is null or source_url like 'https://%'),
  source_note text check (source_note is null or length(source_note) <= 2000),
  verified_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (line_id, direction),
  check (jsonb_typeof(geometry) = 'object'),
  check (geometry->>'type' = 'LineString'),
  check (jsonb_typeof(geometry->'coordinates') = 'array'),
  check (jsonb_array_length(geometry->'coordinates') >= 2),
  check (status <> 'published' or verified_at is not null)
);

create table public.pilot_catalog_audit (
  id bigint generated always as identity primary key,
  actor_user_id uuid references auth.users(id) on delete set null,
  table_name text not null check (table_name in ('pilot_line','pilot_stop','pilot_stop_line','pilot_route_path')),
  record_id uuid not null,
  action text not null check (action in ('INSERT','UPDATE','DELETE')),
  status_before text,
  status_after text,
  occurred_at timestamptz not null default now()
);

create index pilot_line_status_code_idx on public.pilot_line(status, code, branch);
create index pilot_stop_status_location_idx on public.pilot_stop(status, lat, lon);
create index pilot_stop_street_idx on public.pilot_stop(street, cross_street);
create index pilot_stop_line_stop_idx on public.pilot_stop_line(stop_id, status);
create index pilot_stop_line_line_idx on public.pilot_stop_line(line_id, direction, status);
create index pilot_route_path_line_idx on public.pilot_route_path(line_id, direction, status);
create index pilot_catalog_audit_record_idx on public.pilot_catalog_audit(table_name, record_id, occurred_at desc);
create index pilot_catalog_audit_time_idx on public.pilot_catalog_audit(occurred_at desc);

alter table public.pilot_line enable row level security;
alter table public.pilot_stop enable row level security;
alter table public.pilot_stop_line enable row level security;
alter table public.pilot_route_path enable row level security;
alter table public.pilot_catalog_audit enable row level security;

revoke all privileges on public.pilot_line, public.pilot_stop, public.pilot_stop_line,
  public.pilot_route_path, public.pilot_catalog_audit
from public, anon, authenticated, service_role;

grant select on public.pilot_line, public.pilot_stop, public.pilot_stop_line, public.pilot_route_path
  to anon;
grant select, insert, update, delete on public.pilot_line, public.pilot_stop,
  public.pilot_stop_line, public.pilot_route_path to authenticated;
grant all privileges on public.pilot_line, public.pilot_stop, public.pilot_stop_line,
  public.pilot_route_path to service_role;
grant select on public.pilot_catalog_audit to authenticated, service_role;

create policy "Public can read published pilot lines"
  on public.pilot_line for select to anon, authenticated
  using (status = 'published');

create policy "Admins can read all pilot lines"
  on public.pilot_line for select to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can insert pilot lines"
  on public.pilot_line for insert to authenticated
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can update pilot lines"
  on public.pilot_line for update to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'))
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can delete pilot lines"
  on public.pilot_line for delete to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Public can read published pilot stops"
  on public.pilot_stop for select to anon, authenticated
  using (status = 'published');

create policy "Admins can read all pilot stops"
  on public.pilot_stop for select to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can insert pilot stops"
  on public.pilot_stop for insert to authenticated
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can update pilot stops"
  on public.pilot_stop for update to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'))
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can delete pilot stops"
  on public.pilot_stop for delete to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Public can read published stop-line links"
  on public.pilot_stop_line for select to anon, authenticated
  using (
    status = 'published'
    and exists (select 1 from public.pilot_stop s where s.id = stop_id and s.status = 'published')
    and exists (select 1 from public.pilot_line l where l.id = line_id and l.status = 'published')
  );

create policy "Admins can read all stop-line links"
  on public.pilot_stop_line for select to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can insert stop-line links"
  on public.pilot_stop_line for insert to authenticated
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can update stop-line links"
  on public.pilot_stop_line for update to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'))
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can delete stop-line links"
  on public.pilot_stop_line for delete to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Public can read published pilot route paths"
  on public.pilot_route_path for select to anon, authenticated
  using (
    status = 'published'
    and exists (select 1 from public.pilot_line l where l.id = line_id and l.status = 'published')
  );

create policy "Admins can read all pilot route paths"
  on public.pilot_route_path for select to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can insert pilot route paths"
  on public.pilot_route_path for insert to authenticated
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can update pilot route paths"
  on public.pilot_route_path for update to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'))
  with check (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can delete pilot route paths"
  on public.pilot_route_path for delete to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create policy "Admins can read pilot catalog audit"
  on public.pilot_catalog_audit for select to authenticated
  using (exists (select 1 from public.membership m
    where m.user_id = (select auth.uid()) and m.role = 'admin'));

create or replace function public.audit_pilot_catalog_change()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public, auth
as $$
declare
  row_data jsonb;
  previous_data jsonb;
begin
  if tg_op = 'DELETE' then
    row_data := to_jsonb(old);
    previous_data := row_data;
  else
    row_data := to_jsonb(new);
    if tg_op = 'UPDATE' then previous_data := to_jsonb(old); end if;
  end if;

  insert into public.pilot_catalog_audit (
    actor_user_id, table_name, record_id, action, status_before, status_after
  ) values (
    auth.uid(),
    tg_table_name,
    (row_data->>'id')::uuid,
    tg_op,
    previous_data->>'status',
    case when tg_op = 'DELETE' then null else row_data->>'status' end
  );

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

revoke all on function public.audit_pilot_catalog_change() from public, anon, authenticated, service_role;

alter table public.pilot_line alter column created_by set default auth.uid();
alter table public.pilot_stop alter column created_by set default auth.uid();
alter table public.pilot_stop_line alter column created_by set default auth.uid();
alter table public.pilot_route_path alter column created_by set default auth.uid();

create or replace function public.touch_pilot_catalog_updated_at()
returns trigger
language plpgsql
set search_path = pg_catalog, auth
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;

revoke all on function public.touch_pilot_catalog_updated_at() from public, anon, authenticated, service_role;

create trigger pilot_line_touch
  before update on public.pilot_line
  for each row execute function public.touch_pilot_catalog_updated_at();
create trigger pilot_stop_touch
  before update on public.pilot_stop
  for each row execute function public.touch_pilot_catalog_updated_at();
create trigger pilot_stop_line_touch
  before update on public.pilot_stop_line
  for each row execute function public.touch_pilot_catalog_updated_at();
create trigger pilot_route_path_touch
  before update on public.pilot_route_path
  for each row execute function public.touch_pilot_catalog_updated_at();
create trigger pilot_line_audit
  after insert or update or delete on public.pilot_line
  for each row execute function public.audit_pilot_catalog_change();
create trigger pilot_stop_audit
  after insert or update or delete on public.pilot_stop
  for each row execute function public.audit_pilot_catalog_change();
create trigger pilot_stop_line_audit
  after insert or update or delete on public.pilot_stop_line
  for each row execute function public.audit_pilot_catalog_change();
create trigger pilot_route_path_audit
  after insert or update or delete on public.pilot_route_path
  for each row execute function public.audit_pilot_catalog_change();
