[object Object]

## Hallazgo municipal incorporado — cierre Sprint 1 (2026-11-28)

Se encontró el dataset oficial municipal **PARADAS DE COLECTIVOS — Paradas Lineas Vicente Lopez**:
https://vicentelopez.opendata.junar.com/datasets/181098/paradas-de-colectivos/

La ficha declara que cubre Vicente López y enlaza datos por línea, incluyendo las líneas 67 y 161. Sin embargo, el conjunto se publicó por última vez el 18-12-2019, el archivo fuente se llama `Paradas Vicente Lopez lat long v1.xlsx`, y las vistas individuales de líneas 67/161 muestran última publicación 23-08-2018. Por lo tanto:

- Se confirma que **el municipio publicó históricamente un padrón georreferenciado de paradas** para el partido.
- No se confirma que el padrón siga vigente ni que las ubicaciones de 2018/2019 coincidan con las paradas actuales.
- La exportación/API Junar no pudo recuperarse como datos legibles durante esta sesión; la API documentada requiere `auth_key`.
- No se extraen coordenadas ni se crean paradas definitivas a partir de la ficha descriptiva.
- Solicitar al municipio el archivo original actualizado y confirmar si el padrón incluye ID de parada, líneas, ramales, sentidos y fecha de relevamiento.

Fuentes municipales:
- Dataset general: https://vicentelopez.opendata.junar.com/datasets/181098/paradas-de-colectivos/
- Vista agregada: https://vicentelopez.opendata.junar.com/dataviews/247620/paradas-de-colectivos/
- Vista línea 161: https://vicentelopez.opendata.junar.com/dataviews/247536/PARAD-DE-COLEC-27819/

## Resultado de validación de datos Sprint 1

| Componente | Resultado | Decisión para el piloto |
|---|---|---|
| Línea 67 | Evidencia histórica oficial de recorrido por Laprida + padrón municipal antiguo de paradas por línea; sin feed actual verificado | Candidata; no publicar horarios/GPS ni IDs de paradas aún |
| Línea 161 | Evidencia histórica de recorrido por Laprida + padrón municipal antiguo de paradas por línea; sin feed actual verificado | Candidata; validar ramal y paradas actuales |
| Línea 110 | Fuentes secundarias la asocian a algunos puntos cercanos; no queda confirmada como parada física sobre Laprida con fuente oficial actual | No incluir como confirmada |
| GTFS Frequency | Recurso GCBA orientado a CABA; contenido del ZIP no inspeccionado | No asumir cobertura de Villa Martelli |
| GTFS tradicional | Ficha GCBA mantiene aviso de suspensión | No usar |
| GPS/VehiclePositions | Swagger documenta endpoints CABA; sin credencial/respuesta y sin cobertura comprobada para 67/161 | Estado “En vivo” deshabilitado |
| Paradas/coordenadas | Padrón municipal histórico 2018/2019 hallado; no actualizado/descargado | Solicitar padrón vigente; no crear registros productivos |

El KML nacional AMBA (última actualización del dataset 12-04-2023) no pudo descargarse/inspeccionarse. Aunque se recupere, servirá para contrastar recorridos, no para confirmar paradas ni horarios.
