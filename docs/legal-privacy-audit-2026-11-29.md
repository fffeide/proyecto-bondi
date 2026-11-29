# Auditoría legal y de privacidad — 2026-11-29

## Cambios locales realizados
- Se crearon `public/aviso-legal.html` y `public/privacidad.html` como borradores visibles.
- Se creó `public/legal.css` externo para respetar la CSP actual, que no permite bloques de estilo inline.
- Se agregaron enlaces a ambos documentos al final de la pantalla Cuenta.
- Se amplió el resumen de privacidad de la app para reflejar los proveedores externos y enlazar los documentos completos.
- Se preservó el HTML estructural y el CSS visual original de la app principal.

## Hallazgos del código revisado
- No se encontraron usos propios de `document.cookie`, `localStorage`, `sessionStorage`, IndexedDB, píxeles ni librerías de analítica en los archivos propios revisados.
- La app solicita geolocalización únicamente tras la acción de la persona usuaria. La coordenada se usa en memoria para centrar el mapa y no se envía a la API de Bondi ni se persiste en el código revisado.
- Al centrar el mapa, Esri recibe solicitudes de teselas correspondientes a la zona visible.
- La búsqueda de lugares envía el texto de consulta y parámetros geográficos a Photon/Komoot.
- Leaflet se descarga desde jsDelivr; las tipografías desde Google Fonts; el hosting/Worker utiliza Cloudflare.
- La API de paradas puede consultar Supabase desde el Worker. El catálogo del piloto continúa vacío y sin paradas publicadas verificadas.
- No se verificaron las cookies, cabeceras de retención ni prácticas internas de los proveedores externos. Por eso los documentos no afirman que los terceros estén libres de cookies ni inventan plazos de conservación.

## Límites pendientes
- Los documentos son borradores, no dictamen legal. La responsable debe revisar contenido y completar los datos de identificación/domicilio que correspondan antes de un lanzamiento general.
- Revisar contratos, roles de tratamiento, políticas, transferencias internacionales y retención de Cloudflare, Esri, Photon/Komoot, jsDelivr, Google Fonts y Supabase.
- Verificar respuestas HTTP reales del sitio y de terceros para detectar cookies/almacenamiento que no aparezcan en el código propio.
- Confirmar el contenido final con Mariela y asesoramiento legal local si corresponde.

## Estado
Cambios solo locales. Sin push, deploy ni cambios en Supabase remoto.

## Verificación final de esta tanda
- `npm test`: PASS, exit code 0 (incluye Worker, GTFS, ZIP, auditoría municipal, seguridad, frontend y typecheck).
- `wrangler deploy --dry-run --config wrangler.jsonc`: PASS; empaquetó 6 assets. No publicó.
- Preview local con configuración sin Supabase: `/`, `/aviso-legal.html`, `/privacidad.html` y `/legal.css` respondieron HTTP 200 y con CSP. `/api/stops?q=Laprida` respondió 503 porque esa configuración de preview no conecta Supabase; es el comportamiento esperado de esa configuración, no un dato de paradas.
- La interfaz actual usa Photon para su buscador. El endpoint de catálogo Supabase está disponible en el Worker, pero el buscador de lugares no lo invoca actualmente; se aclaró así en la política.


## Actualización del panel privado — 2026-11-29

- Se creó el panel local public/admin.html con acceso por correo mediante Supabase Auth (OTP o enlace, según la plantilla).
- El Worker verifica el usuario y su membership.role=admin antes de permitir cualquier lectura o escritura.
- Los tokens se mantienen solo en memoria de la pestaña; no se escriben en localStorage, sessionStorage ni cookies propias. El logout solicita revocar la sesión en Supabase.
- Supabase procesa el correo de autenticación y los eventos técnicos asociados. La política de privacidad se actualizó para describirlo y distinguir las cuentas de administración de las cuentas de pasajeros, que siguen sin existir.
- El panel usa Leaflet desde jsDelivr y teselas Esri; estos proveedores se incluyeron en la lista.
- No se envió un correo de prueba durante esta implementación. Hay que comprobar entrega SMTP, redirect allowlist y funcionamiento del enlace/código antes de habilitar el panel públicamente.
- Las nuevas páginas legales y el panel siguen en el workspace local; no se hizo push ni deploy. Las tres migraciones del catálogo y los datos documentales sí están aplicados en Supabase.
