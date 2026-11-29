# Security baseline

Reviewed against the live Supabase project `etuvrowgxkdgwqunerlk` on 2026-11-29.

## Current protections

- RLS is enabled on all 15 public tables.
- Browser roles have no broad write permissions. `anon` and `authenticated` can SELECT only the published GTFS catalogue tables (`gtfs_import`, `route`, `stop`, `trip`, `stop_time`, `sign`).
- `authenticated` can SELECT its own `membership` row and SELECT/UPDATE its own `profile`; row isolation is enforced with `auth.uid()`.
- No browser-role INSERT, DELETE, TRUNCATE, REFERENCES or TRIGGER grants were found on public tables.
- Private operational tables remain ungranted and policy-free until their access model is implemented: `coupon`, `municipality`, `observed_headway`, `report`, `scan_event`, `sponsor`, `sponsorship`.
- No Supabase Edge Functions exist yet.
- One Auth user exists. No public signup/role provisioning workflow has been completed.

## Security fixes applied — 2026-11-29

The Security Advisor identified `public.rls_auto_enable()` as a SECURITY DEFINER function executable by PUBLIC. Inspection confirmed it is the function behind the internal `ensure_rls` DDL event trigger.

Applied migration `20261129131733_restrict_public_function_execution`:
- Revoked EXECUTE from `PUBLIC`, `anon` and `authenticated` on `public.rls_auto_enable()`.
- Retained EXECUTE for `service_role`.

Applied migration `20261129131945_revoke_global_default_function_execute`:
- PostgreSQL grants EXECUTE on new functions to PUBLIC by default.
- A schema-local default privilege cannot revoke that global grant, so the migration removes the global default EXECUTE grant for future functions created by `postgres`.
- Retained explicit browser-role revocations in the exposed `public` schema.

Verification:
- The `ensure_rls` event trigger remains enabled.
- A temporary smoke test created and dropped a public table and function. The table automatically received RLS; the new function was not executable by `anon` or `authenticated`.
- The smoke-test objects were dropped.
- Both SECURITY DEFINER execution warnings disappeared from the Security Advisor.

## Advisor findings

### Remaining WARN

- **Leaked Password Protection Disabled.** Enable the HaveIBeenPwned password check in Supabase Authentication password/security settings. This is a Dashboard Auth setting; it was not changed by the database migrations.

### Intentional INFO findings

Seven tables have RLS enabled but no policies: `coupon`, `municipality`, `observed_headway`, `report`, `scan_event`, `sponsor`, `sponsorship`. They also have no grants to `anon` or `authenticated`. This is deliberate until controlled server-side writes and role-scoped panels exist. Do not add permissive policies just to silence the Advisor.

### Performance and health

- Performance Advisor reported 13 unused indexes. The pilot has almost no production traffic and most operational tables are empty, so this is not evidence that the indexes should be dropped. Reassess after real query patterns and data volume exist.
- Health Advisor returned no findings at the time of review.

## Migration history on remote

- `20261128000835_bondi_initial_schema`
- `20261128000916_bondi_fk_indexes_and_membership_uniqueness`
- `20261128005839_least_privilege_data_api_grants`
- `20261129131733_restrict_public_function_execution`
- `20261129131945_revoke_global_default_function_execute`

The first two historical SQL migration files are not present locally. Supabase CLI 3.4.0 was available, but `supabase migration fetch --remote=etuvrowgxkdgwqunerlk` could not run because the local CLI has no access token. See `supabase/migrations/README.md`. Do not run `supabase db push` until the original files are recovered and local/remote history is reconciled.

## Logs and authentication audit trail

- Unified Logs returned activity in the last 24 hours across `pgbouncer_logs`, `edge_logs`, `postgres_logs`, `postgrest_logs`, `realtime_logs` and `storage_logs`. Most sources do not expose a common `level` attribute in the query used, so the aggregate was not treated as proof that no errors occurred.
- Supabase Auth provides built-in audit events for signup, signin, password changes/resets, email verification, token refresh and signout. Database persistence of Auth audit logs is optional and can be enabled in Authentication > Audit Logs if SQL-queryable retention is needed.
- The app-level append-only admin audit log remains a local proposal at `supabase/proposals/admin-audit-log-proposal.sql`; it is not deployed.

## Remaining work

1. Enable leaked-password protection in Auth settings.
2. Recover the first two historical migration files and reconcile the local migration chain.
3. Implement role provisioning/invitations and admin-only membership management.
4. Add sponsor and municipality RLS policies only with tests for owner, non-owner and anonymous access.
5. Keep raw `report` and `scan_event` writes server-side with validation, rate limits and abuse controls.
6. Add authenticated panel endpoints and safe aggregate views; never expose raw device hashes or contact data to public clients.
7. Add automated RLS tests for anon, authenticated, sponsor, municipality and admin.
8. Re-run Security, Performance and Health Advisors after each schema/security change.


## Revisión adicional — 2026-11-29

Consulta directa al proyecto remoto `etuvrowgxkdgwqunerlk`:

- 15 tablas públicas; 15/15 con RLS habilitado.
- 9 políticas RLS públicas: catálogo publicado (6 tablas) y datos propios (profile/membership).
- Las 7 tablas operativas sin políticas siguen sin grants para los roles de navegador. El Advisor las reporta como INFO intencional, no como una autorización faltante que deba abrirse.
- Funciones públicas: `set_updated_at` no es SECURITY DEFINER y no es ejecutable por roles del navegador; `rls_auto_enable` es SECURITY DEFINER interno y no es ejecutable por PUBLIC/anon/authenticated.
- Evento DDL `ensure_rls` sigue habilitado.
- Una cuenta Auth existe y tiene email confirmado.
- Security Advisor mantiene un WARN: protección de contraseñas filtradas desactivada. Requiere ajuste manual en Dashboard → Authentication → Password/Security; no se cambió desde SQL.
- Migraciones remotas: 5, incluyendo las dos correcciones de privilegios del 29-11. Los archivos de las dos migraciones iniciales siguen sin estar en el repo.

Se agregaron propuestas locales para invitaciones de sponsor/municipio y auditoría append-only. Ninguna fue aplicada al remoto. No crear paneles que dependan de esos flujos hasta implementar aceptación atómica, asignación de membership del lado servidor y pruebas de aislamiento.
