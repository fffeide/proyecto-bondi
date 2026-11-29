-- Require explicit verification evidence before any curated record is marked verified or published.
-- The application must never auto-invent a verification timestamp.

alter table public.pilot_line
  add constraint pilot_line_verified_evidence
  check (
    status not in ('field_verified','published')
    or (
      verified_at is not null
      and source_note is not null
      and length(btrim(source_note)) > 0
    )
  );

alter table public.pilot_stop
  add constraint pilot_stop_verified_evidence
  check (
    status not in ('field_verified','published')
    or (
      verified_at is not null
      and source_note is not null
      and length(btrim(source_note)) > 0
    )
  );

alter table public.pilot_stop_line
  add constraint pilot_stop_line_verified_evidence
  check (
    status not in ('field_verified','published')
    or (
      verified_at is not null
      and source_note is not null
      and length(btrim(source_note)) > 0
    )
  );

alter table public.pilot_route_path
  add constraint pilot_route_path_verified_evidence
  check (
    status not in ('field_verified','published')
    or (
      verified_at is not null
      and source_note is not null
      and length(btrim(source_note)) > 0
    )
  );
