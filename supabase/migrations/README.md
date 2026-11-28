# Migration history

The live Supabase project currently reports these applied migrations:

- `20261128000835_bondi_initial_schema`
- `20261128000916_bondi_fk_indexes_and_membership_uniqueness`

The exact SQL migration files have not yet been recovered into this repository. `../schema.sql` is a schema snapshot only; it is not a substitute for the original migration history.

Before applying further DDL changes, use the Supabase CLI to pull the remote schema/history into local migration files and verify the result against the live project. Do not fabricate migration timestamps or mark a snapshot as an already-applied migration.

Project reference: `etuvrowgxkdgwqunerlk`.
