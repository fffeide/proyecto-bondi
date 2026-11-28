# Security baseline

Reviewed against the live Supabase project on 2026-11-28.

## Data API grants

Applied migration: `20261128005839_least_privilege_data_api_grants`.

The project's legacy default privileges had granted broad table privileges (including INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES and TRIGGER) to `anon` and `authenticated` on all tables created in `public`. This was broader than the intended application surface even though RLS was enabled.

The migration now:
- Revokes all table and sequence privileges from `anon` and `authenticated`.
- Revokes function execution from `PUBLIC`, `anon`, and `authenticated` for existing public functions.
- Grants SELECT only on published GTFS/sign tables to `anon` and `authenticated`.
- Grants SELECT/UPDATE on `profile` and SELECT on `membership` to `authenticated`; RLS limits rows to the current user.
- Removes legacy default grants for future tables, sequences and functions created by `postgres` in `public`.

Verification query returned no anon/authenticated INSERT, DELETE, TRUNCATE, REFERENCES or TRIGGER grants, and no UPDATE grant except the intended `profile` UPDATE. RLS remains enabled on all 15 public tables.

## Tables intentionally not exposed yet

These tables currently have no policies and no grants for the public API roles:
`coupon`, `municipality`, `observed_headway`, `report`, `scan_event`, `sponsor`, `sponsorship`.

The Supabase Security Advisor reports these seven tables as INFO because RLS is enabled with no policies. This is intentional for the current MVP foundation: reports and scan events must be written through a controlled server-side endpoint, while sponsor/municipality data needs role-scoped policies before panels are implemented. Do not resolve the INFO finding by adding permissive policies.

## Remaining work

- Recover the original SQL files for the first two migrations with Supabase CLI and verify the full chain locally.
- Implement server-side report submission and scan logging with rate limiting and no direct table writes from the browser.
- Add sponsor/municipality policies only after membership ownership predicates and access tests are specified.
- Add automated RLS tests for anon, authenticated user, sponsor, municipality and admin roles.
- Re-run security/performance advisors after each security or schema migration.
