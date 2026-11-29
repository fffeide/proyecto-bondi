# Preparación para publicar Proyecto Bondi — 2026-11-29

## Estado ejecutivo

La aplicación empaqueta como Cloudflare Worker + Assets y la suite local pasa. El catálogo propio ya existe en Supabase con dos fichas de línea documentales y 37 candidatos históricos 161B; la API pública sigue vacía porque no hay paradas publicadas. El panel administrativo con Supabase Auth y RLS está implementado en local. **Todavía no está lista para anunciarse como servicio de transporte operativo**: falta verificación presencial, GPS y permisos.

- Responsable del sitio declarada por el usuario: **Mariela Lois**.
- Dominio público elegido: **https://bondi.tabora.ar**.
- Verificación de solo lectura en Cloudflare (2026-11-29): hostname `bondi.tabora.ar` asociado al Worker `proyecto-bondi`, zona `tabora.ar`, `enabled=true`, entorno `production` y certificado TLS asignado.
- Prueba HTTPS en vivo: `GET https://bondi.tabora.ar/health` respondió HTTP 200 y `environment: production`. El Worker actualizado con el panel de administración todavía no está desplegado.

Se aplicaron tres migraciones nuevas en Supabase y se cargaron fichas/candidatos documentales. No se hizo push a GitHub ni deploy de Cloudflare en este sprint.

## Lo que ya está preparado

- Frontend Claude preservado: HTML idéntico y CSS original conservado.
- Worker con rutas estáticas y API GET de paradas.
- CSP, HSTS, nosniff, Referrer-Policy y Permissions-Policy.
- Geolocalización solo por acción del usuario; se procesa en el navegador y no se persiste ni envía al Worker.
- Búsqueda de lugares mediante Photon y mapa base Esri.
- Catálogo propio Supabase con RLS: lectura pública solo de registros published; edición solo para membresía admin. La API pública devuelve vacío mientras todos los candidatos sigan en documentary.
- Sin ETA, recorridos, posiciones, cupones, ranking ni sesiones ficticias.
- Panel local `/admin.html`: login por Supabase email OTP/enlace, administración de líneas, paradas, asociaciones y trazados, historial de auditoría.
- `npm test`: PASS en todas las suites.
- `wrangler deploy --dry-run --config wrangler.jsonc`: PASS; empaquetó 9 assets y bindings sin publicar.
- Smoke test con configuración real: `/` 200, `/health` 200, `/api/stops?q=Laprida` 200 con `available:false` y catálogo vacío.

## Lanzamiento A — Preview pública

Se puede publicar una preview limitada sin fingir que ya es un servicio de horarios. Antes de hacerlo:

1. Responsable del sitio y dominio ya definidos: Mariela Lois y `bondi.tabora.ar`. Falta completar canal público de contacto y los datos de identificación/domicilio que correspondan al aviso legal; no inventarlos.
2. Borradores de aviso legal y privacidad creados y enlazados desde la app. La política ya contempla el panel de administración y Supabase Auth; falta revisión de Mariela y validación legal.
3. Auditoría del código propio: no se encontraron cookies propias, analítica, píxeles, localStorage ni sessionStorage. Confirmar de nuevo tras cada cambio de dependencias.
4. Dominio propio ya verificado en Cloudflare: `https://bondi.tabora.ar`, asociado al Worker `proyecto-bondi` con TLS habilitado. La asociación está configurada en Cloudflare y no aparece en el `wrangler.jsonc` local.
5. Revisar textos de preview para que nadie interprete las líneas/paradas como servicio operativo.
6. Ejecutar nuevamente tests, dry-run y smoke test; luego pedir autorización explícita para publicar.

## Lanzamiento B — Piloto de Laprida

El catálogo puede construirse sin esperar un feed oficial. La salida pública de cada parada queda bloqueada hasta:

- Verificar físicamente ubicación, lado de calle, poste/refugio, sentido y líneas que efectivamente paran.
- Confirmar por separado las cuatro variantes: 67 ida/vuelta y 161 ida/vuelta. El tramo compartido y la divergencia (67 dobla por Mitre; 161 sigue recto) deben representarse con geometrías independientes.
- Registrar fuente, fecha, licencia y responsable de cada dato.
- Gestionar permisos antes de instalar QR/carteles.

Los 37 candidatos municipales 2019 son insumos documentales internos, no paradas activas ni publicables.

## Lanzamiento C — Funciones de cuenta y comunidad

El panel administrativo ya integra Supabase Auth por correo y verifica la membresía admin en el Worker y en RLS. La entrega real del correo todavía no se probó desde el navegador; hacerlo antes de publicar el panel.

Las funciones de pasajeros (favoritos, reportes, viajes, puntos y perfiles) siguen deshabilitadas. Antes de habilitarlas:
- Probar expiración, uso único, rate limits, anti-enumeración, refresh/revocación de sesiones y recuperación.
- Diseñar endpoints de escritura del lado servidor y políticas RLS específicas para cada rol.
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
- Borradores legales locales. Las nuevas tablas y el catálogo piloto sí están aplicados en Supabase; el panel/Worker actualizado sigue local, sin push ni deploy.
