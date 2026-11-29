# ADR-003 · Protección de /api/stops y PostgREST
**Estado:** Parcialmente aplicado — 2026-11-29.

## Aplicado
- Worker cachea GET público de `/api/stops` por búsqueda normalizada: 30 s navegador / 120 s borde.
- Worker aplica `PUBLIC_STOPS_IP_LIMITER` (120 solicitudes/minuto por IP).
- Cloudflare tiene los seis bindings de rate limiting activos; los límites se describen en [rate-limiting-2026-11-29.md](../rate-limiting-2026-11-29.md).
- PostgreSQL remoto aplica `statement_timeout=3s` a `anon` y `statement_timeout=8s` a `authenticated`.

## Pendiente
- `supabase/config.toml` local sigue declarando `max_rows=1000`; no se pudo verificar ni modificar el valor efectivo del proyecto remoto con la conexión disponible.
- Evaluar una vista/RPC pública de columnas y límites fijos, sin romper el catálogo piloto.
- Medir latencia/errores antes de optimizar consultas.

No se hizo prueba de carga contra producción ni se forzó un 429 real para no afectar usuarios. Los tests locales cubren 429/503 y el Worker de producción muestra los bindings configurados.
