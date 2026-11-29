-- Proposal only. Do not apply until the local/remote migration history is reconciled.
-- Invitations are issued by trusted server-side code. Never store the raw bearer token.
-- Admin membership is intentionally excluded: bootstrap/admin changes remain manual operations.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

create table private.membership_invitation (
  id uuid primary key default gen_random_uuid(),
  email_normalized text not null
    check (email_normalized = lower(btrim(email_normalized)))
    check (length(email_normalized) between 3 and 254),
  role public.membership_role not null
    check (role in ('sponsor', 'municipality')),
  sponsor_id uuid references public.sponsor(id) on delete cascade,
  municipality_id uuid references public.municipality(id) on delete cascade,
  token_hash bytea not null unique
    check (octet_length(token_hash) = 32),
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  accepted_at timestamptz,
  revoked_at timestamptz,
  check (expires_at > created_at),
  check (accepted_at is null or accepted_at >= created_at),
  check (revoked_at is null or revoked_at >= created_at),
  check (
    (role = 'sponsor' and sponsor_id is not null and municipality_id is null)
    or
    (role = 'municipality' and municipality_id is not null and sponsor_id is null)
  ),
  check (accepted_at is null or revoked_at is null)
);

alter table private.membership_invitation enable row level security;

revoke all privileges on table private.membership_invitation
  from public, anon, authenticated, service_role;
grant select, insert, update on table private.membership_invitation
  to service_role;

-- No browser grants, no browser policies, no DELETE permission.
-- The server stores SHA-256(token), emails the raw token once, and never logs it.
-- Acceptance must be one transaction:
-- 1) authenticate the caller and require a confirmed email matching email_normalized;
-- 2) atomically claim an unexpired, unrevoked, unused invitation by token_hash;
-- 3) insert the matching membership row;
-- 4) set accepted_at; rollback the whole transaction on any failure.
-- Never accept role/sponsor_id/municipality_id from the browser payload:
-- those values must come from the invitation row.
-- Rate-limit issuance and redemption; return generic invalid/expired messages.
-- Do not permit admin invitations through this table.
