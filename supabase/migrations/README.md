# Migration history

The live Supabase project currently reports these applied migrations:

- `20261128000835_bondi_initial_schema`
- `20261128000916_bondi_fk_indexes_and_membership_uniqueness`
- `20261128005839_least_privilege_data_api_grants`
- `20261129131733_restrict_public_function_execution`
- `20261129131945_revoke_global_default_function_execute`

The exact SQL files for the first two migrations have not yet been recovered into this repository. `../schema.sql` is a schema snapshot only; it is not a substitute for the original migration history.

The third migration tightened browser-role table, sequence and function privileges. The fourth restricts execution of the internal `rls_auto_enable()` SECURITY DEFINER event-trigger function. The fifth removes PostgreSQL's global default EXECUTE grant on future functions created by `postgres`.

The Supabase CLI 3.4.0 is available through `npx`, but `supabase migration fetch --remote=etuvrowgxkdgwqunerlk` could not run because the local CLI has no Supabase access token. Do not copy or fabricate the missing migration files. Recover them when the owner signs into the CLI.

**Important:** Do not run `supabase db push` or `supabase migration up` from this workspace until the first two migration files are recovered and the local/remote history is reconciled. The remote project already has all five migrations applied.

Project reference: `etuvrowgxkdgwqunerlk`.
