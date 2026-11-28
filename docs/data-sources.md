# Fuentes de datos de transporte

Estado de investigación: 2026-11-27. No conectar una fuente a producción hasta descargarla y validar cobertura, actualización, licencia y autenticación.

## Buenos Aires Ciudad (GCBA)

- Documentación oficial API Transporte: https://datosabiertos-apis.buenosaires.gob.ar/BA_Root/Documentacion?schema_name=Transporte_3
- Página institucional: https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/api-transporte
- Catálogo BA Data, organización Transporte y Obras Públicas: https://data.buenosaires.gob.ar/organization/transporte-y-obras-publicas
- Dataset histórico API Transporte Público: https://data.buenosaires.gob.ar/es/dataset/api-transporte-publico

La documentación enumera feeds GTFS y endpoints de posiciones de colectivos (`/colectivos/feed-gtfs`, `/colectivos/vehiclePositions`, `/colectivos/vehiclePositionsSimple`, entre otros). Sin embargo, la página institucional advierte que la versión disponible puede contener datos desactualizados y que se trabaja en una API 2.0. El registro histórico del catálogo también informa que los recursos API/GTFS estuvieron suspendidos para revisión. Por eso, que un endpoint figure en Swagger no demuestra que hoy entregue datos utilizables ni que cubra todas las paradas del piloto.

El catálogo institucional de Transporte y Obras Públicas muestra recursos recientes de GTFS de colectivos y GTFS Frequency, con actualización del catálogo al 25-11-2026. Hay que abrir y probar esos recursos concretos antes de elegir el feed.

## AMBA / Nación

- Portal oficial de recorridos AMBA: https://servicios.transporte.gob.ar/gobierno_abierto/seccion.php?t=recorridos

El portal publica recorridos por línea con fuente CNRT, pero indica última actualización 03/2020. Sirve como referencia histórica/geométrica, no como fuente de horarios actuales sin validación adicional.

## Vicente López

- Portal oficial de datos abiertos: https://vicentelopez.opendata.junar.com/home/

El municipio mantiene un portal de datos abiertos y una categoría de Movilidad y Transporte. En esta revisión no quedó confirmado un feed GTFS público municipal ni una API de posiciones en vivo.

## Precisión importante sobre GTFS (revisión 27-11-2026)

La ficha oficial de **Colectivos: GTFS Frequency** sí publica un ZIP descargable y declara licencia CC-BY-2.5-AR. Pero es una versión simplificada por frecuencias (intervalos), no un horario exacto por parada; la ficha indica frecuencia de actualización cada dos años y última actualización/revisión técnica 25-11-2026. No tratar sus intervalos como predicciones minuto a minuto. Fuente: https://data.buenosaires.gob.ar/dataset/colectivos-gtfs-frequency

La ficha de **Colectivos: GTFS** tradicional mantiene la advertencia de suspensión de datasets GTFS/API para revisión, aunque su página indica actualización 01-07-2026. La ficha de **Colectivos: paradas** describe paradas de AMBA y puede servir como catálogo geográfico separado de los horarios. Fuente: https://data.buenosaires.gob.ar/dataset/colectivos-gtfs y https://data.buenosaires.gob.ar/dataset/colectivos-paradas

La documentación de API Transporte enumera feeds y posiciones de vehículos, pero no garantiza que el servicio esté operativo o que cubra líneas de Vicente López. La documentación del importador y sus validaciones está en [gtfs-importer.md](./gtfs-importer.md).

## Decisión técnica provisional

1. Diseñar el importador para GTFS estático estándar y mantener cada importación versionada.
2. Tratar GTFS Realtime / posiciones de vehículos como una integración opcional por proveedor y por línea; no asumir cobertura completa.
3. En el producto, etiquetar siempre la fuente como tiempo real o horario programado.
4. Si no se consigue un feed vigente y utilizable para una línea, mostrar horarios de referencia y reportes comunitarios sin simular precisión.
5. Antes de producción, registrar credenciales y términos de uso aplicables, descargar un feed real, validar `agency`, `routes`, `stops`, `trips`, `stop_times`, `calendar`/`calendar_dates` y comprobar que los servicios pasan por las zonas piloto.

## Próxima prueba

- Obtener acceso/credenciales de API Transporte si son necesarias.
- Descargar el recurso actual de Colectivos: GTFS del catálogo BA Data.
- Comprobar si los recorridos incluyen Villa Martelli, Olivos y Av. Mitre y medir cobertura real de posiciones en vivo por línea.
