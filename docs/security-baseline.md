# Security baseline

Reviewed against the live Supabase project `etuvrowgxkdgwqunerlk` on 2026-11-29.

## Current protections

- RLS is enabled on all 20 public tables (15 original + 5 pilot catalog tables).
- Browser roles have no broad write permissions. `anon` and `authenticated` can SELECT only published GTFS and pilot-catalogue rows. `authenticated` has DML grants on the four pilot data tables, but RLS requires a matching `membership.role = 'admin'` row.
- `authenticated` can SELECT its own `membership` row and SELECT/UPDATE its own `profile`; row isolation is enforced with `auth.uid()`.
- The original operational tables still have no browser-role write grants. The four pilot data tables expose INSERT/UPDATE/DELETE grants only to `authenticated`, with admin-only RLS policies; `anon` has no write grants. No browser-role TRUNCATE, REFERENCES or TRIGGER grants.
- Private operational tables remain ungranted and policy-free until their access model is implemented: `coupon`, `municipality`, `observed_headway`, `report`, `scan_event`, `sponsor`, `sponsorship`.
- No Supabase Edge Functions exist yet.
- One Auth user exists and has one explicit `admin` membership for the pilot catalog. No public signup or self-service role provisioning workflow exists.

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
- `20261129194345_pilot_catalog_admin_model`
- `20261129195333_pilot_catalog_verification_guards`
- `20261129201004_pilot_stop_verified_coordinates`
- `20261129205932_restrict_public_sign_columns`

The first two historical SQL migration files are not present locally. Supabase CLI 3.4.0 was available, but `supabase migration fetch --remote=etuvrowgxkdgwqunerlk` could not run because the local CLI has no access token. See `supabase/migrations/README.md`. Do not run `supabase db push` until the original files are recovered and local/remote history is reconciled.

## Logs and authentication audit trail

- Unified Logs returned activity in the last 24 hours across `pgbouncer_logs`, `edge_logs`, `postgres_logs`, `postgrest_logs`, `realtime_logs` and `storage_logs`. Most sources do not expose a common `level` attribute in the query used, so the aggregate was not treated as proof that no errors occurred.
- Supabase Auth provides built-in audit events for signup, signin, password changes/resets, email verification, token refresh and signout. Database persistence of Auth audit logs is optional and can be enabled in Authentication > Audit Logs if SQL-queryable retention is needed.
- The pilot catalog now has a deployed `pilot_catalog_audit` table. INSERT/UPDATE/DELETE triggers write the actor, table, record ID, action and status transition. Admins can read it; browser roles cannot write it or execute the trigger function directly.
- Transactional security tests verified that `anon` sees only published pilot stops, an authenticated non-admin cannot insert a line, publication constraints reject missing evidence, and the audit trigger records changes. Test rows were rolled back.

## Remaining work

1. Enable leaked-password protection in Auth settings.
2. Recover the first two historical migration files and reconcile the local migration chain.
3. Implement role provisioning/invitations and admin-only membership management.
4. Add sponsor and municipality RLS policies only with tests for owner, non-owner and anonymous access.
5. Keep raw `report` and `scan_event` writes server-side with validation, rate limits and abuse controls.
6. Test real email delivery and redirect allowlisting for the admin OTP/magic-link flow. Cloudflare Worker Rate Limiting bindings are implemented; verify the production deployment and observe 429 behavior before opening the panel publicly.
7. Keep raw device hashes and contact data out of public client responses.
8. Add automated RLS tests for anon, authenticated, sponsor, municipality and admin.
9. Re-run Security, Performance and Health Advisors after each schema/security change.


## Revisión adicional — 2026-11-29

Consulta directa al proyecto remoto etuvrowgxkdgwqunerlk:

- 20 tablas públicas; 20/20 con RLS habilitado. La tabla `public.sign` conserva RLS y ya no concede SELECT de tabla completa a roles de navegador.
- 30 políticas RLS públicas: 9 originales + 21 del catálogo piloto.
- Las 7 tablas operativas sin políticas siguen sin grants para los roles de navegador. El Advisor las reporta como INFO intencional, no como una autorización faltante que deba abrirse.
- Las cinco tablas pilot_* tienen RLS. Las cuatro tablas de datos permiten DML solo a authenticated con política membership admin; anon solo puede leer filas published. pilot_catalog_audit es de solo lectura para admin y se alimenta mediante triggers.
- Pruebas transaccionales verificaron lectura pública solo de filas publicadas, denegación de escritura a authenticated no-admin, bloqueos de publicación sin evidencia y funcionamiento del trigger de auditoría. Los datos de prueba se revirtieron.
- Funciones de auditoría y actualización del catálogo no son ejecutables directamente por anon/authenticated.
- Evento DDL ensure_rls sigue habilitado.
- Una cuenta Auth existe y tiene una membresía admin explícita.
- Security Advisor mantiene un WARN: protección de contraseñas filtradas desactivada. El panel piloto usa acceso por correo; el ajuste global de Auth sigue pendiente.
- Migraciones remotas: 8. Los archivos de las dos migraciones iniciales siguen sin estar en el repo.

Las propuestas de invitaciones sponsor/municipio siguen pendientes y no se aplicaron. No crear paneles que dependan de esos flujos hasta implementar aceptación atómica, asignación de membership del lado servidor y pruebas de aislamiento.


## Restricción de columnas públicas de carteles — 2026-11-29

La auditoría directa encontró que `anon` y `authenticated` tenían SELECT de tabla completa sobre `public.sign`. RLS estaba habilitado y la política solo mostraba señales activas de imports publicados, pero aun así se exponían columnas internas.

Se aplicó la migración remota `20261129205932_restrict_public_sign_columns`:
- Revocado SELECT de tabla a `anon` y `authenticated`.
- Concedido SELECT únicamente sobre `sign_id`, `stop_id`, `type` y `status`.
- Bloqueados `import_id`, `installed_at`, `permit_ref` y `created_at`.
- RLS y la política de lectura de señales activas/publicadas permanecen intactos.

Verificación posterior: `has_table_privilege(..., 'SELECT')` devuelve false para ambos roles; las cuatro columnas permitidas devuelven true y las cuatro internas false. La tabla sigue vacía (0 filas). No se encontraron referencias a `public.sign` en el Worker, frontend ni panel actuales.

Security Advisor posterior: se mantienen los 7 INFO esperados de tablas operativas cerradas y el WARN de protección de contraseñas filtradas desactivada. No se abrió ninguna tabla para silenciar los avisos.
