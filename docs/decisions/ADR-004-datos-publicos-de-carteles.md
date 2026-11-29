# ADR-004 · Columnas públicas de carteles
**Estado:** Aplicado y verificado — 2026-11-29.

La tabla `public.sign` conserva RLS y la política de lectura de carteles activos asociados a imports publicados, pero ya no expone todas sus columnas a los roles de navegador.

Migración remota aplicada: `20261129205932_restrict_public_sign_columns`.

- Revocado SELECT de tabla a `anon` y `authenticated`.
- Concedido SELECT por columna únicamente sobre `sign_id`, `stop_id`, `type` y `status`.
- `import_id`, `installed_at`, `permit_ref` y `created_at` no son legibles por esos roles.
- Verificación SQL posterior confirmó los cuatro permisos permitidos y ausencia de permisos para los cuatro campos internos.

No se abrió ninguna política RLS ni se concedieron escrituras públicas.
