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
