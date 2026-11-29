# ADR-003 · Protección de /api/stops y PostgREST
**Estado:** Propuesta. Relacionado: SEC-03, SEC-04.

Propuestas:
1. Caché de borde de 120 s por búsqueda (implementación local adaptada; pendiente validar en Worker real).
2. Regla de rate limiting Cloudflare para `/api/*`.
3. Evaluar `statement_timeout` para `anon`, bajar `max_rows` y revisar `authenticated` en Supabase.
4. Evaluar vista/RPC pública con columnas y límites fijos.
5. Medir latencia y errores antes de optimizar más.

No se ejecutó SQL ni se cambió configuración remota.
