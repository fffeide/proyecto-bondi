-- Restrict public access to only the fields needed to identify an active QR/NFC sign.
-- RLS remains enabled and continues to limit visible rows to active signs on published imports.
begin;

revoke select on table public.sign from anon, authenticated;

grant select (sign_id, stop_id, type, status)
  on table public.sign
  to anon, authenticated;

commit;
