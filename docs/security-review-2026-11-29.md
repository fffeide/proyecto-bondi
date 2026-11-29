# Revisión de seguridad recibida de Claude — 2026-11-29

## Alcance y cautelas

El informe incluido en el ZIP declara como base el commit `65164a8`. El workspace local conectado contiene una versión posterior y distinta: incluye el Worker de administración, OTP y catálogo piloto. Por eso el parche original no se aplicó directamente; se adaptaron cambios puntuales y se revisaron sus supuestos.

El informe original indica que no pudo comprobar en vivo los encabezados ni el estado de Cloudflare/Supabase. Sus afirmaciones sobre producción deben tratarse como hipótesis hasta verificarlas con las herramientas correspondientes.

## Hallazgos y tratamiento

| ID | Hallazgo de Claude | Tratamiento en este workspace |
|---|---|---|
| S-01 | CSP permitía todo jsDelivr | Adaptado: CSP limita script y CSS a las rutas exactas de Leaflet 1.9.4. |
| S-02 | Datos dinámicos concatenados a innerHTML | Adaptado: STOP.name/ref/id y u.name se escapan con safeText; se agregó prueba de regresión. |
| S-03 | Catálogo sin caché | Adaptado: caché Cloudflare para GET público /api/stops, por búsqueda normalizada, 30 s navegador / 120 s borde. Header verificado en producción. |
| S-04 | Publishable key permite consultas PostgREST directas | Pendiente: evaluar timeout, max_rows y vista/RPC limitada; no se cambió Supabase. |
| S-05 | Tabla sign expone permit_ref e installed_at | Confirmado en el esquema remoto. Corregido con migración 20261129205932: anon/authenticated solo leen sign_id, stop_id, type y status; import_id, installed_at, permit_ref y created_at quedan bloqueados. |
| S-06 | workers.dev y preview_urls públicos | Corregido: ambos deshabilitados en Cloudflare y declarados false en los dos archivos Wrangler; el dominio personalizado sigue activo. |
| S-07 | Dependencias externas ven IP/zona/búsqueda | Revisados: Photon demo fair-use/sin SLA; Esri gratuito no comercial y requiere licencia para uso comercial. Atribución corregida y búsqueda mitigada. Selección de proveedor comercial sigue pendiente. |
| S-08 | Ajustes de Auth y MFA | Pendiente en Dashboard Supabase; no se cambió Auth. |
| S-09 | style-src-attr unsafe-inline | Deuda aceptada mientras se preserva el CSS original. |
| S-10 | Faltaban COOP/CORP y upgrade-insecure-requests | Adaptado en encabezados del Worker. |
| S-11 | CSS de Leaflet sin SRI | Adaptado: SRI y crossorigin para el CSS; JS ya tenía SRI. |
| S-12 | /health revela metadatos | Pendiente; revisar impacto antes de reducirlo porque se usa para diagnóstico. |
| S-13 | .gitignore no cubría secretos locales | Corregido: .dev.vars, .wrangler y archivos .env locales ignorados. |
| S-14 | Faltaba security.txt | Corregido: public/.well-known/security.txt. |
| S-15 | Falta CI | Pendiente: Actions, secret scanning, CodeQL, Dependabot y protección de rama. |
| S-16 | Datos personales en repositorio público | Pendiente de decisión; no se alteraron datos legales ni consentimiento declarado. |
| S-17 | Sin rate limiting propio en endpoints sensibles | Implementado con bindings Rate Limiting de Workers: auth por IP 20/min, OTP por correo 3/min, verificación por correo 6/min, catálogo por IP y admin 120/min cada uno, y paradas por IP 120/min. Son límites aproximados por colo, no un límite global estricto. |

## Cambios de seguridad adaptados

- CSP con rutas exactas para Leaflet JS/CSS, conservando Photon, Esri y Google Fonts que la aplicación usa actualmente.
- Restricción de imágenes jsDelivr al directorio de imágenes de Leaflet.
- Encabezados COOP y CORP, más upgrade-insecure-requests.
- SRI para Leaflet CSS y preservación del SRI existente de JS.
- Escape de datos dinámicos antes de insertarlos en HTML.
- Caché limitada al endpoint público de catálogo; nunca se cachean respuestas de autenticación ni errores.
- Pruebas de CSP y escape agregadas a la suite.

## Diferencias importantes respecto del informe

- El Worker actual consulta `pilot_stop` y relaciones `pilot_stop_line/pilot_line`; no realiza el join `stop → stop_time → trip → route` descrito en S-03. La motivación de evitar consultas repetidas sigue siendo válida, pero la evidencia concreta del informe corresponde a otra versión.
- La autenticación administrativa OTP y las rutas `/api/admin/*` sí existen en el workspace actual; el parche original estaba basado en una versión anterior y no debía reemplazar el Worker completo.
- La propuesta sobre `sign` se verificó contra el esquema remoto y se aplicó mediante la migración `20261129205932_restrict_public_sign_columns`; no se expone ya información interna a roles de navegador.
- Cloudflare mantiene `bondi.tabora.ar` habilitado; workers.dev y Version/Preview URLs quedaron deshabilitados.
- Se aplicó DDL acotado en Supabase y se desplegaron cambios de configuración de Cloudflare; no se alteraron datos de transporte ni se cambiaron bindings o secretos.

## Validación local

Última ejecución de `npm test`: **PASS**, incluyendo Worker/API/admin, GTFS, ZIP, auditoría municipal, seguridad, catálogo piloto, frontend, escape de datos y typecheck.

La validación local no sustituye una comprobación de cabeceras/CSP y caché en el Worker desplegado ni una inspección del Dashboard.
