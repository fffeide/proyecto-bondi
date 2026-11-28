# Contrato del importador GTFS

Estado: diseño técnico inicial. Todavía no hay un feed real validado ni datos de transporte importados.

## Objetivo

Ingerir archivos GTFS/GTFS-Frequency desde una fuente registrada, validar su contenido antes de tocar los datos publicados y guardar cada importación como una versión independiente. El proceso nunca debe dejar al pasajero viendo una importación parcial.

## Fuentes y cobertura

- BA Data publica un recurso **Colectivos: GTFS Frequency** en ZIP, con licencia CC-BY-2.5-AR. Es un GTFS estático simplificado por frecuencias: describe intervalos entre viajes, no necesariamente horarios exactos por parada. La ficha indica actualización cada dos años y última actualización/revisión técnica 25-11-2026.
- La ficha **Colectivos: GTFS** tradicional conserva una advertencia de que los datasets GTFS/API están suspendidos para revisión. Su ficha declara actualización 01-07-2026.
- Ambos feeds de colectivos de GCBA describen transporte de CABA. No asumir que cubren Villa Martelli, Olivos ni todo Av. Mitre.
- BA Data también publica **Colectivos: paradas**, que referencia paradas de colectivos del AMBA. Evaluar este recurso como catálogo geográfico de paradas; no confundirlo con horarios o predicciones.
- La API Transporte documenta endpoints GTFS y vehicle positions, pero la documentación de endpoints no demuestra disponibilidad operativa ni cobertura para cada línea.

## Pipeline propuesto

1. Registrar fuente, URL, licencia, fecha de consulta y checksum SHA-256 del ZIP.
2. Descargar fuera de la base de datos, con límite de tamaño, timeout y validación de tipo de archivo.
3. Extraer en un directorio temporal aislado. Rechazar rutas ZIP que intenten escapar del directorio, archivos duplicados inesperados y tamaños descomprimidos excesivos.
4. Validar archivos requeridos y encabezados GTFS. No confiar en el nombre del archivo ni en la fecha de descarga como versión de servicio.
5. Validar relaciones: cada `trip.route_id` existe, cada `stop_time.trip_id` y `stop_id` existen, secuencias ordenadas, coordenadas dentro de rango y horarios válidos (GTFS permite horas posteriores a 24:00).
6. Ejecutar pruebas de cobertura: contar rutas/paradas y filtrar por geometría/área de Villa Martelli, Olivos y corredor Av. Mitre. Guardar resultados por línea.
7. Crear `gtfs_import` en estado `draft`, cargar lotes en tablas versionadas y comparar conteos/relaciones.
8. Marcar `validated` solo si pasa validaciones estructurales y cobertura mínima configurada. Publicar en una transacción breve: retirar estado publicado anterior de esa fuente y marcar la nueva versión `published`.
9. Si falla, marcar `failed`, guardar error resumido sin credenciales y conservar intacta la versión publicada anterior.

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

## Seguridad y operación

- El importador es un proceso de servidor/administración, nunca el navegador del pasajero.
- Ningún rol `anon` o `authenticated` debe poder insertar/modificar datos GTFS directamente.
- Las credenciales de la API, si existen, van en secretos de servidor; jamás en GitHub ni en variables `NEXT_PUBLIC_*`.
- Los errores de validación no deben incluir tokens ni datos sensibles.
- Registrar source, checksum, fecha de descarga, fecha de servicio, conteos y versión del importador para poder reproducir una importación.

## Criterio para pasar a implementación

Antes de escribir el parser definitivo: descargar los ZIP oficiales de GTFS Frequency y paradas AMBA, revisar sus archivos/encabezados, validar licencia, probar cobertura en las tres zonas piloto y decidir si el piloto usa frecuencias, horarios exactos o solo catálogo de paradas más reportes.
