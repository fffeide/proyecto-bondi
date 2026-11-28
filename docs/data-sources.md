# Fuentes de datos de transporte

Estado de investigación: 2026-11-27/28. No conectar una fuente a producción hasta descargarla y validar cobertura, actualización, licencia y autenticación.

## Corredor piloto

El único ámbito del piloto es **toda Francisco Narciso de Laprida, en Villa Martelli (Vicente López)**. No incluir Olivos ni Av. Mitre como zonas piloto independientes. El alcance geográfico y el primer inventario están en [pilot-laprida.md](./pilot-laprida.md).

## Buenos Aires Ciudad (GCBA)

- Documentación oficial API Transporte: https://datosabiertos-apis.buenosaires.gob.ar/BA_Root/Documentacion?schema_name=Transporte_3
- Página institucional: https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/api-transporte
- Catálogo BA Data, organización Transporte y Obras Públicas: https://data.buenosaires.gob.ar/organization/transporte-y-obras-publicas
- Dataset histórico API Transporte Público: https://data.buenosaires.gob.ar/es/dataset/api-transporte-publico
- Colectivos: paradas: https://data.buenosaires.gob.ar/dataset/colectivos-paradas
- Colectivos: GTFS Frequency: https://data.buenosaires.gob.ar/dataset/colectivos-gtfs-frequency
- Colectivos: GTFS: https://data.buenosaires.gob.ar/dataset/colectivos-gtfs

La documentación enumera feeds GTFS y endpoints de posiciones de colectivos (`/colectivos/feed-gtfs`, `/colectivos/vehiclePositions`, `/colectivos/vehiclePositionsSimple`, entre otros). Sin embargo, la página institucional advierte que la versión disponible puede contener datos desactualizados y que se trabaja en una API 2.0. El registro histórico del catálogo también informa que los recursos API/GTFS estuvieron suspendidos para revisión. Por eso, que un endpoint figure en Swagger no demuestra que hoy entregue datos utilizables ni que cubra las líneas que pasan por Laprida, Villa Martelli.

El catálogo institucional de Transporte y Obras Públicas muestra recursos recientes de GTFS de colectivos y GTFS Frequency, con actualización del catálogo al 25-11-2026. Hay que descargar y probar esos recursos concretos antes de elegir el feed.

## AMBA / Nación

- Portal oficial de recorridos AMBA: https://servicios.transporte.gob.ar/gobierno_abierto/seccion.php?t=recorridos

El portal publica recorridos por línea con fuente CNRT, pero indica última actualización 03/2020. Sirve como referencia histórica/geométrica, no como fuente de horarios actuales sin validación adicional.

## Vicente López

- Portal oficial de datos abiertos: https://vicentelopez.opendata.junar.com/home/

El municipio mantiene un portal de datos abiertos y una categoría de Movilidad y Transporte. En esta revisión no quedó confirmado un feed GTFS público municipal ni una API de posiciones en vivo.

## Precisión importante sobre GTFS (revisión 27-11-2026)

La ficha oficial de **Colectivos: GTFS Frequency** publica un ZIP descargable y declara licencia CC-BY-2.5-AR. Es una versión simplificada por frecuencias (intervalos), no un horario exacto por parada; la ficha indica actualización cada dos años y última actualización/revisión técnica 25-11-2026. No tratar sus intervalos como predicciones minuto a minuto.

La ficha de **Colectivos: GTFS** tradicional mantiene la advertencia de suspensión de datasets GTFS/API para revisión, aunque su página indica actualización 01-07-2026. La ficha de **Colectivos: paradas** describe paradas de colectivos del AMBA y puede servir como catálogo geográfico separado de los horarios.

La documentación de API Transporte enumera feeds y posiciones de vehículos, pero no garantiza que el servicio esté operativo o que cubra líneas de Vicente López. La documentación del importador y sus validaciones está en [gtfs-importer.md](./gtfs-importer.md).

## Decisión técnica provisional

1. Diseñar el importador para GTFS estático estándar y mantener cada importación versionada.
2. Tratar GTFS Realtime / posiciones de vehículos como una integración opcional por proveedor y por línea; no asumir cobertura completa.
3. En el producto, etiquetar siempre la fuente como tiempo real o horario programado.
4. Si no se consigue un feed vigente y utilizable para una línea, mostrar horarios de referencia y reportes comunitarios sin simular precisión.
5. Antes de producción, registrar credenciales y términos de uso aplicables, descargar un feed real, validar `agency`, `routes`, `stops`, `trips`, `stop_times`, `calendar`/`calendar_dates` y comprobar que los servicios pasan por el corredor Laprida.

## Próxima prueba

- Descargar el recurso actual de Colectivos: paradas y extraer los puntos ubicados sobre Francisco Narciso de Laprida, dentro de Villa Martelli.
- Descargar el recurso actual de Colectivos: GTFS Frequency y revisar si incluye recorridos/servicios que cubran el corredor.
- Intentar validar el GTFS tradicional y documentar cualquier suspensión o fallo de descarga.
- Probar la API de posiciones de vehículos con las líneas identificadas, verificando frescura y cobertura real.
- No ampliar el piloto a otras calles o localidades.
