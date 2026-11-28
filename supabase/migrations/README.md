# Migration history

The live Supabase project currently reports these applied migrations:

- `20261128000835_bondi_initial_schema`
- `20261128000916_bondi_fk_indexes_and_membership_uniqueness`
- `20261128005839_least_privilege_data_api_grants`

The exact SQL files for the first two migrations have not yet been recovered into this repository. `../schema.sql` is a schema snapshot only; it is not a substitute for the original migration history.

The third migration was applied on 2026-11-28. It revokes broad table/sequence/function privileges from `anon` and `authenticated`, then grants only public GTFS/sign reads and the authenticated user's profile/membership access. It also removes legacy default privileges for future objects created by `postgres` in `public`. The migration source is documented in [security-baseline.md](../../docs/security-baseline.md).

Before further DDL changes, recover the first two SQL migration files with the Supabase CLI (requires a local CLI + Docker environment), then compare the local chain against the remote project. Do not fabricate their contents or timestamps.

Project reference: `etuvrowgxkdgwqunerlk`.
