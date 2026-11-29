# Rate limiting del Worker — 2026-11-29

## Bindings
Configurados en wrangler.jsonc mediante Cloudflare Workers Rate Limiting API:

| Binding | Clave | Límite |
|---|---|---:|
| ADMIN_AUTH_IP_LIMITER | IP de origen | 20 / 60 s |
| ADMIN_CATALOG_IP_LIMITER | IP de origen, antes de validar sesión | 120 / 60 s |
| ADMIN_OTP_EMAIL_LIMITER | Correo normalizado | 3 / 60 s |
| ADMIN_VERIFY_EMAIL_LIMITER | Correo normalizado | 6 / 60 s |
| ADMIN_CATALOG_USER_LIMITER | ID de usuario admin validado | 120 / 60 s |
| PUBLIC_STOPS_IP_LIMITER | IP de origen | 120 / 60 s |

Los endpoints devuelven HTTP 429 y Retry-After: 60 cuando se alcanza el límite. Si un binding falta o falla en producción, los endpoints protegidos fallan cerrados con HTTP 503. Los entornos de prueba/preview pueden ejecutarse sin bindings.

## Alcance y límites
- Los contadores son aproximados y se mantienen por ubicación de Cloudflare; no son un límite global estricto.
- Cloudflare puede permitir algunas solicitudes por encima del umbral mientras sincroniza contadores.
- Para un límite global estricto se necesitaría Durable Objects; no se agrega esa complejidad al piloto.
- Supabase Auth conserva además sus propios límites de envío/verificación OTP.
- El Worker usa CF-Connecting-IP solo como clave efímera del rate limiter; no persiste la IP en tablas de Bondi.
- La política de privacidad informa que Cloudflare procesa IP y ruta para aplicar límites temporales de abuso.

## Pruebas
- Tests de Worker: 429 en OTP, verificación, catálogo público y catálogo admin; 503 cuando falta el binding de autenticación en producción.
- Wrangler dry-run: seis bindings Rate Limit reconocidos con sus límites.
- Pendiente: confirmar despliegue en producción y verificar el comportamiento real de 429.

## Verificación en producción — 2026-11-29

- Cloudflare Worker `proyecto-bondi` muestra los seis bindings activos con los límites declarados.
- Wrangler `deploy --dry-run` reconoce los seis bindings y sus cuotas.
- Los tests locales comprueban HTTP 429 + Retry-After y fail-closed HTTP 503 si falta un binding crítico.
- No se hizo prueba de carga ni se forzó un 429 contra usuarios reales en producción para no bloquear el servicio.
