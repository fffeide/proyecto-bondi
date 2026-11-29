# Endurecimiento de URLs públicas de Cloudflare — 2026-11-29

## Cambio
- Deshabilitados los aliases workers.dev del Worker de producción y del Worker de preview.
- Deshabilitadas las Version/Preview URLs públicas.
- Configuración persistente en wrangler.jsonc y wrangler.preview.jsonc: workers_dev: false, preview_urls: false.
- Se conserva el dominio personalizado canónico https://bondi.tabora.ar.

## Motivo
Cloudflare documenta que desactivar solo workers.dev no desactiva automáticamente las Version URLs; deben deshabilitarse por separado. También recomienda declarar explícitamente preview_urls: false para que futuros deploys no reabran esas rutas.

## Verificación
Tras desplegar, comprobar que:
1. https://bondi.tabora.ar responde normalmente.
2. La API pública de paradas sigue disponible.
3. El endpoint administrativo sin sesión devuelve 401.
4. El estado del Worker informa enabled=false y previews_enabled=false.

No se cambian bindings, secretos, dominio personalizado ni datos de Supabase.
