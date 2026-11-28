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
