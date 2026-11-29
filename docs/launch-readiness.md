# Preparación para publicar Proyecto Bondi — 2026-11-29

## Estado ejecutivo

La aplicación ya empaqueta correctamente como Cloudflare Worker + Assets. La suite local pasa y el Worker responde contra el proyecto Supabase configurado. **Todavía no está lista para anunciarse como servicio de transporte operativo**: el catálogo real está vacío, no hay autenticación ni GPS y faltan definiciones legales y de contacto.

- Responsable del sitio declarada por el usuario: **Mariela Lois**.
- Dominio público elegido: **https://bondi.tabora.ar**.
- Verificación de solo lectura en Cloudflare (2026-11-29): hostname `bondi.tabora.ar` asociado al Worker `proyecto-bondi`, zona `tabora.ar`, `enabled=true`, entorno `production` y certificado TLS asignado.
- Prueba HTTPS en vivo: `GET https://bondi.tabora.ar/health` respondió HTTP 200. La versión actualmente desplegada todavía reporta `environment: preview` por un valor fijo incorrecto; se corrigió localmente para distinguir producción y preview mediante `APP_ENV`, pero ese ajuste no estará en el dominio hasta el próximo deploy autorizado.

No se hizo push, deploy ni modificación del Supabase remoto en esta revisión.

## Lo que ya está preparado

- Frontend Claude preservado: HTML idéntico y CSS original conservado.
- Worker con rutas estáticas y API GET de paradas.
- CSP, HSTS, nosniff, Referrer-Policy y Permissions-Policy.
- Geolocalización solo por acción del usuario; se procesa en el navegador y no se persiste ni envía al Worker.
- Búsqueda de lugares mediante Photon y mapa base Esri.
- Catálogo Supabase consultado en modo lectura; si no hay paradas verificadas, la API devuelve estado vacío.
- Sin ETA, recorridos, posiciones, cupones, ranking ni sesiones ficticias.
- `npm test`: PASS en todas las suites.
- `wrangler deploy --dry-run --config wrangler.jsonc`: PASS; empaquetó los 3 assets y bindings sin publicar.
- Smoke test con configuración real: `/` 200, `/health` 200, `/api/stops?q=Laprida` 200 con `available:false` y catálogo vacío.

## Lanzamiento A — Preview pública

Se puede publicar una preview limitada sin fingir que ya es un servicio de horarios. Antes de hacerlo:

1. Responsable del sitio y dominio ya definidos: Mariela Lois y `bondi.tabora.ar`. Falta completar canal público de contacto y los datos de identificación/domicilio que correspondan al aviso legal; no inventarlos.
2. Preparar aviso de privacidad que describa el tratamiento real y los terceros usados: Photon (búsqueda), Esri (mapa), Google Fonts y Cloudflare (hosting/infraestructura). No afirmar que se guardan datos que no se guardan, ni omitir las solicitudes a terceros.
3. Incorporar páginas legales y enlaces visibles desde la app; revisar cookies/almacenamiento y documentar si no se usan cookies propias de analítica.
4. Dominio propio ya verificado en Cloudflare: `https://bondi.tabora.ar`, asociado al Worker `proyecto-bondi` con TLS habilitado. La asociación está configurada en Cloudflare y no aparece en el `wrangler.jsonc` local.
5. Revisar textos de preview para que nadie interprete las líneas/paradas como servicio operativo.
6. Ejecutar nuevamente tests, dry-run y smoke test; luego pedir autorización explícita para publicar.

## Lanzamiento B — Piloto de Laprida

Bloqueado hasta conseguir y verificar:

- Padrón vigente de paradas y ubicación física, lado de calle, sentido y líneas que efectivamente paran.
- Fuente vigente de recorridos/GTFS que cubra 67 y 161 con cuatro variantes: 67 ida/vuelta y 161 ida/vuelta.
- Verificación de tramo común de Laprida y divergencia: 67 dobla por Mitre; 161 continúa recto. No invertir automáticamente los recorridos de vuelta.
- Fuente, fecha, licencia y responsable de los datos. El CSV municipal 2019 es histórico y no publicable como catálogo activo.
- Relevamiento de campo para contrastar puntos y señalización antes de activar QR.

## Lanzamiento C — Funciones de cuenta y comunidad

Antes de habilitar login, favoritos, reportes, viajes, puntos o paneles:

- Integrar Supabase Auth de forma real (OTP email con proveedor SMTP, o flujo documentado); Resend es entrega de correo, no verificación de OTP por sí solo.
- Probar expiración, uso único, rate limits, anti-enumeración, refresh/revocación de sesiones y recuperación.
- Implementar endpoints de escritura del lado servidor con validación, límites de abuso y RLS.
- Crear pruebas de aislamiento para anon, usuario, sponsor, municipio y admin.
- Recuperar los dos SQL originales de migraciones iniciales antes de cualquier `db push`.

## Lanzamiento D — Llegadas en vivo

Requiere fuente GPS autorizada de las líneas 67/161, documentación de cobertura, frecuencia de actualización, frescura, licencia y acuerdo de uso. Hasta entonces no mostrar ETA ni iconos de colectivos en movimiento.

## Configuración de publicación actual

- Worker: `proyecto-bondi`
- Config principal: `wrangler.jsonc`
- Config de preview sin Supabase: `wrangler.preview.jsonc`
- Assets: `public/`
- `workers_dev` está habilitado como URL alternativa.
- Dominio personalizado `bondi.tabora.ar` verificado en Cloudflare Dashboard/API y asociado al Worker `proyecto-bondi`; TLS asignado.
- `wrangler.jsonc` no declara el dominio porque la asociación está configurada en el recurso de Cloudflare.

## Identificación legal y contacto — datos declarados

- Responsable adulta del sitio: **Mariela Lois**, madre del usuario. El usuario confirma que Mariela acepta figurar públicamente como responsable del sitio.
- Correo público de contacto y privacidad: **holatabora.ar@gmail.com**.
- Dominio canónico elegido: **https://bondi.tabora.ar**.
- La pantalla de privacidad de la app ya muestra responsable, correo y los proveedores externos que intervienen en hosting, mapa, búsqueda y tipografías.

Pendiente antes de publicar documentos legales definitivos:
- [x] Confirmación del usuario: Mariela Lois, su madre, acepta figurar como responsable pública del sitio.
- Completar únicamente los datos de identificación y domicilio que correspondan legalmente, con revisión de Mariela; no inventar CUIT, domicilio ni forma jurídica.
- Redactar y revisar aviso legal y política de privacidad completos, incluyendo roles de los proveedores, conservación, derechos y tratamiento aplicable.
- Revisar si se usan cookies o almacenamiento local en el código final; no afirmar que no existen sin auditar todas las dependencias y respuestas del sitio.

## Regla de publicación

El repositorio está en una PC donde Git no está instalado. No se encontró un cliente Git disponible en la carpeta de trabajo. No intentar un push improvisado desde esa máquina. El usuario indicó que el push a GitHub dispara el deploy automático: cualquier publicación requiere revisión final y autorización explícita.


## Auditoría legal y de privacidad — 2026-11-29

- Creados borradores locales: `public/aviso-legal.html` y `public/privacidad.html`, con hoja `public/legal.css` compatible con CSP.
- Enlaces agregados a la pantalla Cuenta y al resumen de privacidad.
- Revisión del código propio: no se encontraron cookies propias, localStorage, sessionStorage, IndexedDB ni analítica/píxeles. La ubicación se pide bajo acción explícita, se usa en memoria para centrar el mapa y no se envía a la API de Bondi ni se persiste.
- Photon recibe consultas de búsqueda; Esri recibe solicitudes de teselas de la zona visible; jsDelivr distribuye Leaflet; Google Fonts entrega tipografías; Cloudflare aloja/ejecuta el sitio; Supabase aloja el catálogo consultado por el Worker.
- No se verificaron cookies ni retención en proveedores externos. Los borradores lo aclaran y no inventan plazos.
- **No son documentos legales definitivos**: faltan revisión de Mariela, datos de identificación/domicilio que correspondan y validación legal. Ver `docs/legal-privacy-audit-2026-11-29.md`.
- Cambios solo locales; sin push, deploy ni modificaciones remotas.
