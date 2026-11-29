# Contrato del importador GTFS

Estado: diseño técnico inicial. Todavía no hay un feed real validado ni datos de transporte importados.

## Objetivo

Ingerir archivos GTFS/GTFS-Frequency desde una fuente registrada, validar su contenido antes de tocar los datos publicados y guardar cada importación como una versión independiente. El proceso nunca debe dejar al pasajero viendo una importación parcial.

## Fuentes y cobertura

- BA Data publica un recurso **Colectivos: GTFS Frequency** en ZIP, con licencia CC-BY-2.5-AR. Es un GTFS estático simplificado por frecuencias: describe intervalos entre viajes, no necesariamente horarios exactos por parada. La ficha indica actualización cada dos años y última actualización/revisión técnica 25-11-2026.
- La ficha **Colectivos: GTFS** tradicional conserva una advertencia de que los datasets GTFS/API están suspendidos para revisión. Su ficha declara actualización 01-07-2026.
- El corredor piloto es exclusivamente **toda Francisco Narciso de Laprida, Villa Martelli (Vicente López)**. No ejecutar filtros de cobertura para Olivos ni Av. Mitre.
- BA Data también publica **Colectivos: paradas**, pero la vista previa del recurso CSV muestra campos de comuna/barrio de CABA y registros de CABA. Aunque la ficha general diga AMBA, no asumir que este recurso cubre Villa Martelli.
- Nación publica un KML de recorridos de colectivos AMBA, actualizado en su ficha el 12-04-2023. Puede ayudar a contrastar geometrías, pero no reemplaza un catálogo de paradas ni un horario vigente.
- La API Transporte documenta endpoints GTFS y vehicle positions, pero la documentación de endpoints no demuestra disponibilidad operativa ni cobertura para cada línea.
- El primer relevamiento encontró evidencia de recorridos de las líneas 67 y 161 sobre Francisco Narciso de Laprida. La 67 tiene un itinerario oficial publicado que la hace circular por Laprida entre Av. Bartolomé Mitre y Talcahuano, y en sentido de regreso desde Domingo French por Laprida hacia Av. Mitre. La 161 también figura en fuentes de recorrido y en paradas cercanas a Laprida y Ameghino. Es una identificación preliminar, no un inventario final de paradas ni una garantía de servicio vigente. Ver [pilot-laprida.md](./pilot-laprida.md).

## Pipeline propuesto

1. Registrar fuente, URL, licencia, fecha de consulta y checksum SHA-256 del ZIP.
2. Descargar fuera de la base de datos, con límite de tamaño, timeout y validación de tipo de archivo.
3. Extraer en un directorio temporal aislado. Rechazar rutas ZIP que intenten escapar del directorio, archivos duplicados inesperados y tamaños descomprimidos excesivos.
4. Validar archivos requeridos y encabezados GTFS. No confiar en el nombre del archivo ni en la fecha de descarga como versión de servicio.
5. Validar relaciones: cada `trip.route_id` existe, cada `stop_time.trip_id` y `stop_id` existen, secuencias ordenadas, coordenadas dentro de rango y horarios válidos (GTFS permite horas posteriores a 24:00).
6. Ejecutar pruebas de cobertura espacial sobre la geometría completa de Francisco Narciso de Laprida dentro de Villa Martelli. Asociar paradas con su ID, coordenadas, nombre normalizado, líneas y sentido. Guardar resultados por línea y por importación.
7. Distinguir paradas físicas compartidas: un punto/ubicación de parada puede tener varias rutas y sentidos; el cartel QR se asigna a la parada física, no a cada línea. Resolver duplicados de origen mediante coordenadas, ubicación y sentido, sin fusionar automáticamente paradas opuestas.
8. Crear `gtfs_import` en estado `draft`, cargar lotes en tablas versionadas y comparar conteos/relaciones.
9. Marcar `validated` solo si pasa validaciones estructurales, vigencia y cobertura mínima configurada. Publicar en una transacción breve: retirar estado publicado anterior de esa fuente y marcar la nueva versión `published`.
10. Si falla, marcar `failed`, guardar error resumido sin credenciales y conservar intacta la versión publicada anterior.

## Mapeo de tablas actual

| GTFS | Tabla actual | Notas |
|---|---|---|
| `routes.txt` | `route` | PK compuesta `(import_id, route_id)` |
| `stops.txt` | `stop` | PK compuesta `(import_id, stop_id)` |
| `trips.txt` | `trip` | PK compuesta `(import_id, trip_id)` |
| `stop_times.txt` | `stop_time` | Convierte HH:MM:SS a segundos desde el inicio del día de servicio; preservar valores > 24 h |
| `agency.txt` | campos `agency` de `route` por ahora | Se necesita decidir si conservar agencia como tabla propia |
| `calendar.txt`, `calendar_dates.txt` | **sin tabla todavía** | Bloqueante para resolver días de operación de GTFS completo; diseñar migración antes de importar horarios exactos |
| `frequencies.txt` | **sin tabla todavía** | Necesario para representar correctamente GTFS-Frequency; no inventar horarios exactos a partir de frecuencias |
| `shapes.txt` | **sin tabla todavía** | Opcional para primera vista; requerido si queremos dibujar recorridos reales |
| `feed_info.txt` | metadatos en `gtfs_import` pendientes de ampliar | Guardar publisher, feed start/end y versión cuando estén disponibles |

## Decisiones de producto

- Una llegada con vehículo localizado debe identificarse como **En vivo** y llevar timestamp/frescura.
- Una salida calculada desde GTFS debe identificarse como **Horario programado**; GTFS-Frequency debe mostrarse como intervalo estimado, no como minuto exacto.
- Los reportes comunitarios se muestran separados de la fuente oficial.
- No publicar un feed si la cobertura geográfica o la vigencia del servicio no están verificadas.
- No usar el portal AMBA de recorridos histórico como calendario de horarios.
- Una sola página por parada física lista todas las líneas y sentidos que efectivamente se detienen allí.

## Seguridad y operación

- El importador es un proceso de servidor/administración, nunca el navegador del pasajero.
- Ningún rol `anon` o `authenticated` debe poder insertar/modificar datos GTFS directamente.
- Las credenciales de la API, si existen, van en secretos de servidor; jamás en GitHub ni en variables `NEXT_PUBLIC_*`.
- Los errores de validación no deben incluir tokens ni datos sensibles.
- Registrar source, checksum, fecha de descarga, fecha de servicio, conteos y versión del importador para poder reproducir una importación.

## Criterio para pasar a implementación

Antes de escribir el parser definitivo: obtener un catálogo de paradas que incluya efectivamente Vicente López, descargar y revisar el KML nacional de recorridos AMBA, comprobar la cobertura de GTFS Frequency en Villa Martelli y decidir si el piloto usa frecuencias, horarios exactos o solo catálogo de paradas más reportes.


## Extracción ZIP segura — implementación local inicial (2026-11-28)

Se agregó `scripts/extract-gtfs-zip.mjs`, sin dependencias externas. Inspecciona el directorio central del ZIP antes de extraer; limita a 100 entradas, 20 MB por archivo y 50 MB descomprimidos en total, rechaza ratios de compresión sospechosos, cifrado, ZIP64/multidisco, enlaces simbólicos, subdirectorios/rutas absolutas o traversal, nombres duplicados, métodos desconocidos y CRC32/tamaños incorrectos. Solo admite archivos `.txt` en la raíz. La carpeta destino debe ser nueva; ante error elimina la extracción parcial.

Uso:
- `npm run extract:gtfs -- <feed.zip> <carpeta-destino-nueva>`
- `npm run validate:gtfs -- <carpeta-destino-nueva>`

Esto sigue siendo preparación local: no descarga fuentes, no confirma licencia/vigencia/cobertura, no importa ni publica registros. La validación estructural no autoriza por sí sola a usar el feed para Laprida. ZIP64 y feeds con estructura en subdirectorios quedan fuera de esta primera versión y deben tratarse como no admitidos, no forzarse.


### Prueba CLI de punta a punta — 2026-11-28

Se generó un ZIP GTFS sintético en Windows/PowerShell, se ejecutó el comando real de extracción y luego el validador sobre la carpeta extraída. Resultado: 6 archivos extraídos (465 bytes), validación estructural correcta, cero errores y advertencia esperada por ausencia de `frequencies.txt`. El reporte mantuvo `coverage: NO_VERIFICADA` y `publication: NO_PUBLICAR`. El directorio temporal se eliminó al finalizar. Esta prueba demuestra funcionamiento del pipeline local con un fixture, no cobertura ni calidad de un feed oficial.


## Propuesta de ampliación de esquema — 2026-11-28

Se creó `supabase/proposals/gtfs-schedule-support-proposal.sql` como **propuesta no aplicada** (fuera de `supabase/migrations`). Se contrastó con el snapshot local `supabase/schema.sql`: `gtfs_import.id` es la PK, `gtfs_import.status` usa el enum `draft/validated/published/failed`, y `trip` tiene PK compuesta `(import_id, trip_id)`.

La propuesta agrega un padre `gtfs_service` para admitir servicios declarados solo en `calendar_dates.txt`, calendario semanal y excepciones, frecuencias, geometrías `shapes` y metadatos/checksum del feed. Las nuevas tablas tienen RLS y lectura pública únicamente para imports publicados; no se conceden escrituras a `anon` ni `authenticated`. Las referencias compuestas de `trip` a `gtfs_service` y `gtfs_shape` usan `ON DELETE NO ACTION DEFERRABLE INITIALLY DEFERRED`: permiten eliminar el grafo completo de un import dentro de una transacción, pero impiden borrar individualmente un servicio o shape todavía referenciado. Los vínculos existentes de `report` y `sign` con paradas/rutas usan `RESTRICT`, por lo que imports históricos con reportes o carteles asociados deben preservarse/archivarse; no se promete borrado físico incondicional.

**No ejecutar todavía.** Falta reconciliar las migraciones remotas originales con SQL versionado, revisar la propuesta en un proyecto descartable y probar grants, RLS, importación y rollback. La semántica de borrado diferido permite limpiar el grafo GTFS de un import dentro de una transacción; no elimina las restricciones históricas de `report`/`sign`, que obligan a conservar o archivar imports referenciados. No se modificó Supabase remoto.


### Refuerzo del validador GTFS — 2026-11-28

La validación estructural también inspecciona `shapes.txt` cuando está presente: coordenadas, secuencias no negativas y únicas por shape, distancia recorrida no negativa y referencias `trip.shape_id` existentes cuando se suministran geometrías. Se validan `route_type` como entero no negativo y duplicados de `(service_id,date)` en `calendar_dates.txt`. Tests agregados para fechas duplicadas, coordenadas fuera de rango y secuencias de shape duplicadas. Suite completa `npm test`: PASS.

 
## Modelo de variantes y sentidos — 2026-11-29

La aclaración local del trazado 67/161 establece dos líneas con un tramo común por Laprida y una divergencia: la 67 gira por avenida Mitre hacia General Paz y Balbín; la 161 continúa derecho. Cada línea debe contemplar ambos sentidos de circulación.

Representación GTFS:
- `routes.txt` identifica cada línea/servicio comercial (67 y 161).
- `trips.txt` representa viajes concretos; `direction_id` (cuando exista) distingue las dos variantes direccionales dentro de una ruta. GTFS solo define valores 0/1, no que 0 sea necesariamente ida ni que 1 sea contramano; el significado geográfico debe validarse con `trip_headsign`, secuencia de paradas y geometría.
- `shape_id` vincula cada viaje con su geometría. La geometría de ida y vuelta se conserva separada. No asumir que la vuelta es la ida invertida.
- Como el 67 y el 161 divergen, no asignarles una única shape completa. El tramo compartido debe resultar de la coincidencia espacial de las geometrías verificadas, mientras que cada línea conserva su variante completa.
- `stop_times.txt` conserva el orden de paradas por viaje. La parada física puede servir a ambas líneas, pero la asignación se valida por sentido y línea; no se fusionan paradas opuestas por compartir calle.

Se amplió el validador local para rechazar `direction_id` distintos de 0/1 y emitir `routeTopology` con conteo de viajes por ruta/sentido y sus `shape_id` utilizados. El reporte es diagnóstico del feed; no traduce 0/1 a ida/vuelta, no inventa shapes y no certifica cobertura geográfica ni vigencia.

Próximo criterio cuando se obtenga un GTFS real: comprobar que 67 y 161 estén presentes, que cada una tenga viajes en ambos sentidos, comparar shapes en el corredor compartido, localizar el punto de divergencia del 67 y contrastar las paradas/orden con el padrón vigente y campo. Si falta `direction_id` o `shapes.txt`, dejar la dirección/geometría como no verificada en vez de inferirla.
