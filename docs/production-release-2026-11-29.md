# Producción — 2026-11-29

## Publicación

- Worker: `proyecto-bondi`
- Dominio de producción: `https://bondi.tabora.ar`
- Publicación realizada directamente mediante Cloudflare API, porque Git no está instalado en el equipo remoto y Wrangler no dispone de `CLOUDFLARE_API_TOKEN` en ese entorno.
- Deployment ID final: `5eaaef2961224ee9b0046264fb058e06`
- Código del Worker y los nueve assets de `public/` se empaquetaron en el módulo publicado. El despliegue actual informa `has_assets: false`; los assets se sirven desde el bundle embebido.
- Se conservaron las variables públicas `APP_ENV`, `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY`. No se añadieron secretos ni se modificó el esquema de Supabase durante el deploy.

## Verificación en el dominio

- `/`, `/admin.html`, `/admin.js`, `/admin.css`, `/privacidad.html`, `/aviso-legal.html`: HTTP 200.
- `/health`: HTTP 200, `environment: production`, Supabase configurado, OTP administrativo habilitado en el Worker.
- `/api/stops?q=Laprida`: HTTP 200, catálogo vacío y sin paradas publicadas.
- `/api/admin/catalog?resource=stops` sin sesión: HTTP 401, como corresponde.
- CSP, HSTS y `X-Content-Type-Options: nosniff` presentes tanto en páginas como en respuestas JSON. CSP permite Photon para la búsqueda de lugares.
- `npm test`: PASS completo (Worker API, GTFS, ZIP, candidatos municipales, seguridad, catálogo piloto, frontend y typecheck).

## Pendiente

- El repositorio GitHub no se sincronizó en esta publicación: Git no está instalado en el equipo remoto. La versión de producción ya está activa en Cloudflare, pero conviene sincronizar el código fuente del repositorio antes del próximo push para evitar que un deploy automático posterior restaure una versión anterior.
- Probar desde navegador el envío real de OTP/correo y el acceso de la cuenta administradora.
- El catálogo piloto tiene 37 candidatas históricas y ninguna parada publicada. No se presentan como servicio vigente ni se inventan horarios, ETA o GPS.
- Las páginas legales están publicadas como borradores y requieren revisión de Mariela y validación legal antes de una difusión amplia.

## Sincronización GitHub y endurecimiento de accesos — 2026-11-29

- Commit f383fc341f20797cd83608b345e68b51c83c52d1: sincronizó el workspace completo con main (panel admin, OTP, catálogo piloto, seguridad, legal y pruebas). Cloudflare publicó Worker versión 40 al 100%.
- Commit ab0fb455fe390c840d39757f31730b228c289786: deshabilitó workers_dev y preview_urls en ambos Wrangler configs. Cloudflare publicó Worker versión 41 al 100%.
- Cloudflare API confirma workers.dev enabled=false y previews_enabled=false; el custom domain bondi.tabora.ar continúa asociado al Worker proyecto-bondi y habilitado.
- Smoke test HTTP completo fue exitoso tras versión 40. Después de deshabilitar aliases, la consulta HTTP desde la PC remota agotó tiempo; la asociación y estado del custom domain se verificaron por Cloudflare API. Repetir smoke test externo en la siguiente sesión.
- Migración Supabase 20261129205932_restrict_public_sign_columns aplicada: los roles navegador solo pueden leer sign_id, stop_id, type y status de public.sign; las columnas internas quedan bloqueadas. RLS permanece activo.
- npm test y wrangler deploy --dry-run pasan tras los cambios locales de configuración y migración.


## Geocodificación y proveedor de mapas — 2026-11-29

- Commit 68187fe177bdbf0a9db9a07c57d218b609f5b322 desplegado como Worker versión 45 al 100%.
- Frontend: atribución Esri corregida; Photon con debounce 350 ms, mínimo 3 caracteres, throttle 500 ms, caché en memoria de 50 consultas y máximo 8 resultados.
- Smoke test posterior: /health devuelve production y rate_limiting_configured=true; /app.js contiene los cambios de Photon y atribución; /api/stops devuelve 200 con Cache-Control public, max-age=30, s-maxage=120; security.txt devuelve 200.
- Revisión de términos: Esri gratuito no debe asumirse válido para uso comercial; Photon demo no ofrece SLA. La selección de proveedor comercial queda pendiente antes de lanzamiento comercial.


## Automatización GitHub y verificación de producción — 2026-11-29

- Commit ecc0ff46997ba8d59017cf5e8ba455c6a34e723e: actualizó actions/setup-node y completó la actualización de actions/checkout a v7 mediante PRs de Dependabot #4 y #5.
- Ambos PRs pasaron CI y CodeQL antes de fusionarse. CI también pasó en el commit de main posterior a las fusiones; CodeQL de ese commit sigue ejecutándose.
- Cloudflare Worker versión 48 publicada al 100%.
- Smoke test posterior: /health = production y rate_limiting_configured=true; /api/stops = HTTP 200 con caché 30 s browser / 120 s edge; workers.dev = HTTP 404; el dominio bondi.tabora.ar sigue activo.
- No se habilitó protección de rama: el push directo a main continúa siendo el flujo y Cloudflare despliega sin esperar CI.

## Actualización posterior — 2026-11-29 21:37 UTC

- Pull request #6 merged into `main`: `6e037a548b07b2c76d0ec131af9c166e7c964ced`.
- GitHub Actions: CI run #8 **PASS**; CodeQL run #8 **PASS**.
- Cloudflare Workers Builds recibió el push de `main`, compiló con `npx wrangler deploy` y terminó con `build_outcome: success`.
- Deployment activo al 100%: `61aeb98c-e494-4e15-96b8-f29a265dbbc0`.
- Versión Worker activa: `5c50d7d9-e063-4344-953c-5535c6832cb2` (versión 51).
- La nueva versión conserva los seis bindings de rate limiting, `APP_ENV=production`, el binding ASSETS y la configuración de Supabase.
- Cambios incluidos: endpoint público `/health` mínimo, capa `motion.css`, accesibilidad de la hoja inferior, cálculo local de paradas cercanas y actualización de privacidad.
- Cloudflare confirma la versión activa al 100%. No se pudo ejecutar un smoke test HTTP desde esta sesión: el acceso web directo al dominio no estuvo disponible y el equipo remoto no respondió. Conviene abrir `https://bondi.tabora.ar/health` y probar el mapa desde un navegador real.
