# Cloudflare — estado de producción y despliegue

Fecha de verificación: 2026-11-30

## Producción

**Estado: deployment activo al 100%**

- Dominio canónico: https://bondi.tabora.ar
- Worker: `proyecto-bondi`.
- Cuenta Cloudflare: `069bf50125aab67c6a0f490a309e4e74`.
- Deployment asociado a PR #9: `fb0758bd-9d6a-49da-8222-3d6c56ee85db`.
- Versión: `ee3afee9-2161-441e-b2d7-67e1e48f97e7`.
- Porcentaje de tráfico: 100%.
- `workers_dev=false` y `preview_urls=false` según el estado de configuración registrado para el Worker.
- PR #9 fue mergeado y CI/CodeQL pasaron. La confirmación de deployment de Cloudflare no sustituye una prueba visual completa en navegador.

## Smoke test de producción — 2026-11-30

Ejecutado desde el equipo autorizado del usuario:

| Ruta | Resultado | Lectura |
|---|---:|---|
| `/` | HTTP 200 | HTML principal accesible; título «Bondi». |
| `/health` | HTTP 200 | `{"ok":true,"app":"bondi"}`. |
| `/api/stops` | HTTP 200 | Catálogo vacío; `available=false`, `catalog_status=empty`. |
| `/admin.html` | HTTP 200 | Panel admin servido. |
| `/api/admin/catalog` sin sesión | HTTP 401 | Acceso rechazado sin autenticación. |

No se ejecutó una prueba visual automatizada ni un flujo OTP completo. Tampoco se validaron en producción la búsqueda con datos reales, paradas cercanas o llegadas: el catálogo está vacío.

## Headers observados

- HSTS: `max-age=31536000`.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`.
- CSP actual permite Leaflet desde jsDelivr, Google Fonts, teselas ArcGIS y Photon; además incluye `style-src-attr 'unsafe-inline'`. Estas excepciones son dependencias activas de la experiencia actual y deben auditarse antes de endurecerlas; quitarlas sin reemplazo puede romper mapa, geocodificación o estilos.

## Estado funcional real

- La home muestra el indicador de puntos en lugar de «Avisos» y conserva «Paradas cercanas» y «Cómo llegar».
- El indicador es visual. La app inicia con `user=null` y `pts=0`; no existe todavía autenticación de pasajeros ni saldo persistente.
- El catálogo de paradas responde correctamente, pero no tiene registros publicados. No se deben inventar paradas ni ETA.
- El panel de administración está servido; el endpoint de catálogo rechaza peticiones sin sesión. El flujo OTP necesita prueba E2E con correo externo.
- La producción es accesible, pero no debe describirse como un servicio de transporte operativo hasta publicar datos verificados.

## Pendientes de despliegue y operación

1. Verificar visualmente desktop y móvil (375 px) desde navegador real.
2. Completar prueba E2E del OTP admin y límites 401/429.
3. Auditar CSP, fuentes, geocodificación y cartografía; decidir si autoalojar Leaflet/fuentes o mantener proveedores con justificación.
4. Mantener el catálogo cerrado hasta validar paradas y evidencia de origen.
5. Confirmar en una prueba controlada el comportamiento del pipeline GitHub → Cloudflare ante un merge nuevo; no inferirlo solo por un deployment exitoso.

## Historial

- 2026-11-30: PR #9 mergeado; deployment `fb0758bd-9d6a-49da-8222-3d6c56ee85db`, versión `ee3afee9-2161-441e-b2d7-67e1e48f97e7`, 100% del tráfico. Smoke test: home, health y admin 200; catálogo vacío; catálogo admin sin sesión 401.
- 2026-11-28: primera preview y posteriores iteraciones descritas en el historial Git. Las referencias a `workers.dev` y previews deben leerse como historial, no como dominio/estado actual.
