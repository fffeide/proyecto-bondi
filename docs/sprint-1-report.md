# Cierre de Sprint 1 — Proyecto Bondi

Fecha de corte: 2026-11-28  
Resultado: **parcial, con bloqueos externos y de entorno; no apto para declarar Sprint 1 completado.**

## Hecho y verificado

- Proyecto Supabase `etuvrowgxkdgwqunerlk` en estado saludable (según último estado confirmado).
- Historial remoto: tres migraciones aplicadas:
  - `20261128000835_bondi_initial_schema`
  - `20261128000916_bondi_fk_indexes_and_membership_uniqueness`
  - `20261128005839_least_privilege_data_api_grants`
- 15 tablas públicas con RLS habilitado; no se modificó el esquema ni se ampliaron grants durante este sprint.
- Identificado dataset municipal oficial de paradas de colectivos de Vicente López, con vistas por línea 67 y 161.
- Documentadas fechas y límites de los feeds oficiales GCBA y del KML AMBA.

## Hallazgos de transporte

| Fuente | Evidencia | Límite |
|---|---|---|
| Vicente López — Paradas de colectivos | Dataset oficial, cobertura declarada Vicente López; vistas 67 y 161 | Última publicación del conjunto 18-12-2019; vistas por línea 23-08-2018; export/API no recuperada como archivo usable |
| GCBA — GTFS Frequency | ZIP, CC-BY-2.5-AR, ficha/revisión 25-11-2026 | Describe CABA y frecuencias, no horarios exactos; no se verificó cobertura Villa Martelli ni se inspeccionó ZIP |
| GCBA — GTFS tradicional | Ficha oficial disponible | Mantiene aviso de suspensión por revisión/corrección |
| GCBA — API Transporte | Swagger lista feed GTFS y vehiclePositions | Descripción limita colectivos a CABA; sin credencial ni cobertura GPS comprobada para 67/161 |
| Nación — KML recorridos AMBA | Dataset con CC-BY 4.0, actualización 12-04-2023 | Histórico; descarga/inspección fallida; no contiene catálogo de paradas ni horarios |

## Líneas candidatas del corredor

- **67:** antecedente oficial de recorrido por Laprida y padrón municipal histórico por línea; servicio y paradas actuales no confirmados.
- **161:** antecedente histórico de recorrido por Laprida y padrón municipal histórico por línea; ramal y paradas actuales no confirmados.
- **110:** referencias secundarias puntuales, sin confirmación oficial de parada física sobre Laprida.

No se asignan coordenadas, no se crean registros `stop` ni se habilitan horarios/GPS públicos.

## Bloqueos

1. Recuperar los SQL originales de las dos primeras migraciones requiere Supabase CLI + Docker; el repositorio no contiene esos archivos. No reconstruirlos a mano.
2. Solicitar al municipio el padrón actualizado, con coordenadas, ID, línea, ramal, sentido y fecha de relevamiento.
3. Obtener de autoridad/operadores un feed vigente y cobertura de GPS para las líneas candidatas.
4. Definir titular legal adulto/entidad y permisos con el adulto responsable.
5. Inspeccionar el KML/GTFS cuando se disponga de una descarga reproducible.

## Seguridad y cambios remotos

- Sin DDL nuevo.
- Sin cambios de RLS ni grants.
- Sin carga de datos de transporte no validados.
- Sin despliegue ni publicación.

## Siguiente criterio de aceptación

El Sprint 1 podrá cerrarse cuando exista un feed vigente y utilizable para Villa Martelli o una respuesta oficial que confirme que no existe, el padrón actual de paradas pueda cruzarse con Laprida, se mida GPS por línea o se documente formalmente su ausencia, y se recupere/reconcilie el historial local de migraciones.


## Investigación adicional — SIGO y canales de solicitud (2026-11-28)

Se incorporó la Resolución 42/2026, publicada el 08-07-2026: https://www.argentina.gob.ar/normativa/nacional/norma-427529/texto. Aprueba SIGO como evolución del sistema de gestión de flota RMBA; reconoce datos oficiales, establece flujo GTFS y asigna la administración de datos y aprobación de accesos a la Dirección Nacional de Implementación y Seguimiento del SUBE.

El Anexo I restringe usuarios del sistema: prestadoras habilitadas con equipamiento SUBE, organismos públicos, Nación Servicios y otros usuarios autorizados expresamente. Por eso Proyecto Bondi no debe asumir acceso directo a SIGO ni solicitar credenciales sin cumplir requisitos. Anexo: https://www.argentina.gob.ar/sites/default/files/infoleg/res42-1-427529.pdf.

Canal RAIP del Ministerio de Economía: https://www.argentina.gob.ar/economia/transparencia/pedirinformacion — TAD, correo ciudadano@mecon.gob.ar o presencial; plazo informado 15 días hábiles con posible prórroga de otros 15. Portal municipal: https://vicentelopez.opendata.junar.com/home — contacto datos.abiertos@vicentelopez.gov.ar.

Se creó docs/data-requests.md con borradores de solicitudes al municipio y a Nación. **No se envió ninguna solicitud**; requieren revisión y presentación por un adulto responsable o entidad.


## Revalidación de Supabase — 2026-11-28

Consulta directa posterior a la investigación:

- Se mantienen las tres migraciones remotas conocidas: `20261128000835_bondi_initial_schema`, `20261128000916_bondi_fk_indexes_and_membership_uniqueness` y `20261128005839_least_privilege_data_api_grants`.
- Las 15 tablas públicas siguen con RLS habilitado.
- Las 15 tablas muestran 0 filas: todavía no hay importaciones GTFS, paradas, rutas, carteles ni reportes cargados. Esto es coherente con la decisión de no sembrar datos inventados.
- Security Advisor: 7 avisos INFO `rls_enabled_no_policy` en `coupon`, `municipality`, `observed_headway`, `report`, `scan_event`, `sponsor` y `sponsorship`. Se mantienen cerradas intencionalmente hasta diseñar las políticas por rol; no se deben abrir por resolver el aviso superficialmente.
- Performance Advisor: 17 índices aparecen como no usados. Como el esquema todavía no tiene datos ni carga real, no se eliminan: la falta de uso en esta etapa no demuestra que sobren.
- No se ejecutó DDL, no se alteraron grants ni políticas.


## Aclaración de estado — credencial API Transporte GCBA (2026-11-28)

El usuario confirma que ya completó la solicitud de acceso a API Transporte, pero no recibió por correo el token prometido. El formulario oficial incluye la opción «Recuperar token» y BA Data publica el contacto `apitransporte@buenosaires.gob.ar`. La tarea pasa a ser recuperar/reclamar esa credencial, no iniciar el alta desde cero.

Una vez recibido el token, la prueba debe comprobar como mínimo: respuesta válida de endpoints, timestamp/frescura, cobertura geográfica de Villa Martelli y presencia de las líneas candidatas 67/161. La documentación GCBA describe colectivos de CABA y advierte posibles datos desactualizados; por eso el token no equivale a cobertura confirmada. No activar datos «En vivo» hasta superar esa prueba.

Referencia separada: la resolución AAIP de 01-10-2025 registra que Nación Servicios declaró no contar con una API pública de consumo general para posiciones de colectivos AMBA. No confundir esa API nacional con API Transporte GCBA.


## Decisión adicional — controles de calidad ante inconsistencias de API Transporte (2026-11-28)

La API Transporte GCBA no se toma como fuente de verdad. Su documentación oficial advierte posibles imprecisiones/desactualización y una discusión técnica de agosto de 2026 reportó discrepancias entre posiciones `vehiclePositionsSimple` y viajes GTFS asociados. Se adopta arquitectura desacoplada: paradas físicas propias verificadas; GTFS versionado para recorridos/horarios; GPS como observaciones temporales sometidas a quality gate y cuarentena.

Criterios mínimos para GPS: timestamp fresco, coordenadas dentro del corredor, validación cruzada route/trip contra GTFS, distancia al shape, sentido/progresión, velocidad y continuidad plausibles, deduplicación y medición de cobertura por línea/ramal. El trip_id por sí solo no prueba correspondencia. Para paradas: no fusionar puntos por proximidad sin verificar sentido y soporte físico; nunca crear/mover paradas desde posiciones GPS.

Esto es una decisión de arquitectura/documentación; **los validadores todavía no están implementados**. Hasta entonces, no publicar ETA ni etiqueta “En vivo” con datos de esa API.
