-- A field-verified stop must have a physical map position, not only a text address.
alter table public.pilot_stop
  add constraint pilot_stop_verified_coordinates
  check (
    status not in ('field_verified','published')
    or (lat is not null and lon is not null)
  );
