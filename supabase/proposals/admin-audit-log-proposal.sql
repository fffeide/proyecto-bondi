-- Proposal only. Do not apply until the admin panel and retention policy are approved.
-- Append-only audit events for sensitive administrative actions.

create table public.admin_audit_event (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null check (action ~ '^[a-z][a-z0-9_.:-]{1,79}$'),
  entity_type text not null check (entity_type ~ '^[a-z][a-z0-9_]{1,49}$'),
  entity_id text check (entity_id is null or length(entity_id) <= 128),
  outcome text not null default 'success'
    check (outcome in ('success','denied','failed')),
  request_id text check (request_id is null or length(request_id) <= 128),
  metadata jsonb not null default '{}'::jsonb
    check (pg_column_size(metadata) <= 8192),
  created_at timestamptz not null default now()
);

alter table public.admin_audit_event enable row level security;

revoke all privileges on public.admin_audit_event
  from public, anon, authenticated, service_role;
grant select on public.admin_audit_event to authenticated;
grant insert on public.admin_audit_event to service_role;

create policy "Admins can read audit events"
  on public.admin_audit_event
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.membership m
      where m.user_id = (select auth.uid())
        and m.role = 'admin'
    )
  );

create index admin_audit_event_created_at_idx
  on public.admin_audit_event(created_at desc);
create index admin_audit_event_actor_created_idx
  on public.admin_audit_event(actor_user_id, created_at desc);
create index admin_audit_event_entity_idx
  on public.admin_audit_event(entity_type, entity_id, created_at desc);

-- No UPDATE/DELETE grants or policies: events are append-only.
-- service_role writes from trusted server-side code; never from browser code.
-- metadata must be allowlisted: no tokens, passwords, raw IPs, device hashes,
-- full request bodies, personal contact data, or other secrets.
