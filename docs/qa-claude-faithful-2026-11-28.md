# QA — frontend fiel a Claude — 2026-11-28

## Resultado de fidelidad visual y estructural

- `public/index.html`: SHA-256 exacto del original del ZIP.
- `public/styles.css`: SHA-256 exacto del original del ZIP.
- `public/app.js`: el verificador reconstruye el JavaScript original al retirar únicamente el adaptador de búsqueda y restaurar el handler original.
- Se conservan las fuentes Barlow Condensed y DM Sans.
- Se conservan Inicio, Beneficios, Actividad y Cuenta.
- Se conservan los ejemplos originales: parada VM-0001, Av. Mitre y Laprida, líneas 67/161, comercios, cupones, ranking y Bondi+.
- `npm run typecheck`: PASS.
- `npm run check:frontend`: PASS.

## Preview local

- URL: http://127.0.0.1:8789
- `GET /`: HTTP 200.
- `GET /health`: HTTP 200; Supabase está configurado, pero el catálogo sigue pendiente de verificación.
- `GET /api/stops?q=Laprida`: HTTP 200, `available=false`, `catalog_status=empty`.

## Verificación contra Supabase remoto

Proyecto: `etuvrowgxkdgwqunerlk`.

La consulta de solo lectura encontró un único import GTFS:
- Fuente: OpenStreetMap.
- Versión: OSM map extract 2026-11-28.
- Estado: `draft` (no publicado).
- Registros asociados: 21 stops, 3 routes, 6 trips y 39 stop_times.

No se publicó ni se promovió ese import. La existencia de registros en borrador no acredita que sean paradas oficiales, actuales o verificadas para el piloto. La API pública debe seguir mostrando solo imports publicados y el resultado vacío hasta que exista una fuente validada.

Se verificaron también los nombres de las claves foráneas usadas por PostgREST:
- `stop_time_stop_fk`
- `stop_time_trip_fk`
- `trip_route_fk`

Coinciden con las relaciones solicitadas por el endpoint de paradas.

## Estado funcional real: no confundir demo con servicio conectado

El ZIP conserva ejemplos interactivos que todavía no son servicios reales:
- Las llegadas/ETAs de las líneas de ejemplo son datos locales de demostración y un temporizador simulado; no son GPS ni horarios.
- El seguimiento agrega viajes y puntos solo en memoria del navegador; no hay persistencia ni validación de viaje.
- El ranking y los comercios/cupones son ejemplos locales; no están conectados a beneficios ni canjes persistentes.
- Los botones de acceso Google/email actualmente simulan una sesión en el cliente; no autentican contra Supabase.
- No existe todavía API de posiciones GPS, calendario GTFS, shapes, reportes comunitarios, puntos/actividad ni cupones/redenciones.

La interfaz no se modificó para ocultar o rediseñar estos elementos, por la instrucción explícita de preservar el ZIP. Antes de activar cualquiera de ellos con datos reales, se debe conectar el servicio correspondiente sin alterar el HTML/CSS ni los textos/slots originales. Los ejemplos deben seguir funcionando como referencia de diseño, pero nunca presentarse como información operativa real.

## Próximos bloqueos P0

1. Conseguir padrón municipal actualizado y verificar físicamente las paradas de Laprida.
2. Conseguir GTFS vigente con cobertura demostrada del corredor; ampliar esquema para calendar, calendar_dates, frequencies y shapes antes de importar si el feed lo requiere.
3. Conseguir fuente GPS autorizada y medir cobertura/frescura antes de mostrar “En vivo”.
4. Diseñar endpoints de reportes con validación, rate limit y minimización de datos.
5. Implementar autenticación real solo para funciones que la necesiten; consulta pública no debe exigir cuenta.
6. Definir persistencia de actividad/puntos y canjes antes de conectar esas pantallas.
7. Mantener el preview local. No GitHub, no deploy y no publicación hasta pruebas y autorización expresa.

## Cambios de esta sesión

- Se corrigió/validó el script de fidelidad.
- No se modificaron HTML ni CSS.
- No se modificó el esquema remoto ni se publicó el import en borrador.
- No se desplegó ni se sincronizó con GitHub.


## Segunda pasada — API de catálogo y regresión automatizada

Se amplió `GET /api/stops` sin tocar la interfaz:
- Devuelve procedencia del import publicado: `source`, `source_version` y `published_at`.
- Devuelve servicios por parada con línea, nombre de recorrido, sentido y destino (`headsign`), eliminando duplicados por viaje repetido y ordenando líneas naturalmente.
- Mantiene el filtro por nombre, la limitación a paradas con coordenadas y las políticas RLS existentes.
- Maneja respuestas JSON malformadas como error de upstream (502), sin filtrar detalles internos.
- Se corrigió la normalización Unicode de búsqueda para conservar letras acentuadas y caracteres españoles; una regresión de la expresión regular se detectó y quedó cubierta por tests.

Se agregó `npm run test:worker` y el comando agregado `npm test`. La suite prueba health, método no permitido, rutas aún no habilitadas, ausencia de configuración, respuesta publicada, metadatos, deduplicación/sentido, búsqueda vacía, error de red y JSON inválido.

**Última ejecución:** `npm run test:worker`, `npm run check:frontend` y `npm run typecheck` pasaron. Preview: raíz HTTP 200; `/health` confirma Supabase configurado; `/api/stops?q=Laprida` responde correctamente con catálogo vacío.

Limitación: el test de catálogo publicado usa una respuesta Supabase simulada para probar el contrato del Worker. El entorno remoto real sigue sin paradas publicadas, así que no se ha podido probar una fila real publicada extremo a extremo. No se cambió HTML/CSS, no se aplicó DDL, no se publicó el import draft ni se desplegó.


## Cuarta pasada — extracción ZIP GTFS segura

- Nuevo `scripts/extract-gtfs-zip.mjs`: inspección de ZIP y extracción controlada con límites de tamaño/ratio, bloqueo de traversal, rutas anidadas, cifrado, ZIP64/multidisco, symlinks, duplicados y validación de tamaño/CRC32.
- Nuevo `scripts/test-gtfs-zip.mjs`: ZIP fixture válido, traversal, archivo no ZIP, CRC manipulado y destino preexistente.
- `package.json`: comandos `extract:gtfs`, `validate:gtfs`, `test:gtfs:zip`; la suite general ahora incluye extractor.
- Corregido el reconocimiento del entrypoint CLI en Windows usando `fileURLToPath` tanto para extractor como para validador.
- Suite `npm test`: PASS — Worker API, validador GTFS, extractor ZIP, fidelidad exacta del HTML/CSS y sintaxis.
- Sin cambios de HTML/CSS, Supabase remoto, Cloudflare ni publicación.


## Quinta pasada — propuesta de soporte GTFS en base de datos y auditoría Supabase

- Se verificó el snapshot local `supabase/schema.sql`: PK de `gtfs_import` = `id`; enum de estado = `draft/validated/published/failed`; PK de `trip` = `(import_id, trip_id)`.
- Se reconstruyó `supabase/proposals/gtfs-schedule-support-proposal.sql` porque la escritura de la versión anterior había fallado y el archivo no existía. La nueva propuesta contempla `gtfs_service`, `gtfs_calendar`, `gtfs_calendar_date`, `gtfs_frequency`, `gtfs_shape`, `gtfs_shape_point` y metadatos/checksum del feed.
- Se revisaron las FK compuestas `trip.service_id` y `trip.shape_id`: ambas usan `ON DELETE NO ACTION DEFERRABLE INITIALLY DEFERRED`. Esto evita el problema de `SET NULL` sobre `import_id` no nullable y permite borrar el grafo completo del import en una transacción. Las FK históricas `report`/`sign` con `RESTRICT` pueden impedir el borrado físico de imports referenciados; se deben archivar/conservar.
- La propuesta se mantiene fuera de `supabase/migrations`; no se aplicó DDL remoto ni local.
- Auditoría remota de solo lectura: proyecto saludable, región `sa-east-1`, 15 tablas con RLS; 7 tablas sin políticas siguen sin grants a `anon`/`authenticated` y no deben abrirse por resolver avisos. Protección de contraseñas filtradas desactivada; 13 índices sin uso, que no deben eliminarse sin medición real.
- No se recuperaron los SQL originales de las dos primeras migraciones. El snapshot no sustituye el historial. La CLI Supabase v3 puede operar localmente por defecto y pide confirmación para operaciones hosted; seguir usando solo lecturas hasta reconstruir el historial y revisar el plan.
- No se tocó HTML/CSS, GitHub, Cloudflare, publicación ni despliegue.
- Esta propuesta SQL continúa siendo solo un artefacto local de revisión; los cambios de FK no se aplicaron a Supabase remoto ni constituyen una migración ejecutada.


## Sexta pasada — quality gates adicionales GTFS

- Validador ampliado para `shapes.txt` opcional: coordenadas, secuencias, duplicados, distancia y referencias desde trips.
- Añadida validación de `route_type` entero no negativo y duplicados de `service_id/date` en `calendar_dates.txt`.
- Tests nuevos para fechas duplicadas, latitud fuera de rango y puntos shape duplicados.
- Suite completa `npm test`: PASS, exit code 0. Check de fidelidad visual sigue confirmando hashes exactos de HTML/CSS.
- Limitación deliberada: esto valida estructura y relaciones, no la vigencia, cobertura geográfica ni exactitud operacional del feed.


## Revalidación con Desktop Commander — 2026-11-28

- Se recuperó la conexión con el equipo Windows `fede`; workspace confirmado en `proyecto-bondi-claude-faithful`.
- `npm test`: PASS, exit code 0. Pasaron Worker API, validador GTFS, extractor ZIP, checker de fidelidad HTML/CSS/JS y typecheck.
- Puerto local 8789 confirmado en escucha sobre `127.0.0.1`.
- `GET /health`: HTTP 200; `environment=preview`, Supabase configurado, autenticación y GPS no configurados.
- `GET /api/stops?q=Laprida`: HTTP 200, `stops=[]`, `available=false`, `catalog_status=empty`. Mensaje honesto: no hay paradas verificadas para el piloto.
- Se confirmó leyendo `public/app.js` que los ejemplos originales siguen teniendo interacciones simuladas (ETA/timer, seguimiento/puntos en memoria, ranking, comercios/cupones y login local). Esto coincide con la sección de limitaciones anterior: no son servicios reales y no deben tratarse como operativos. No se alteraron porque la instrucción vigente es preservar exactamente el frontend de Claude salvo adaptadores funcionales detrás.
- `git` no está disponible en PATH de este equipo. No se intentó instalarlo ni sincronizar repositorios.
- No se modificaron HTML/CSS/JS, Supabase remoto, GitHub ni Cloudflare. Solo se actualizó documentación local para corregir el estado ejecutivo del frontend y registrar esta revalidación.
