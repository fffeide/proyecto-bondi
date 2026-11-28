# Fuentes de datos de transporte

Estado de investigación: 2026-11-28. No conectar una fuente a producción hasta descargarla y validar cobertura, actualización, licencia y autenticación.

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

La documentación enumera feeds GTFS y endpoints de posiciones de colectivos (`/colectivos/feed-gtfs`, `/colectivos/vehiclePositions`, `/colectivos/vehiclePositionsSimple`, entre otros). Sin embargo, la página institucional advierte que la versión disponible puede contener datos desactualizados y que se trabaja en una API 2.0. El registro histórico del catálogo también informa que los recursos API/GTFS estuvieron suspendidos para revisión. Que un endpoint figure en Swagger no demuestra que hoy entregue datos utilizables ni que cubra las líneas que pasan por Laprida, Villa Martelli.

### Advertencia sobre el catálogo «Colectivos: paradas»

Aunque la ficha general lo describe como referencia geográfica de paradas de colectivos del AMBA, el recurso CSV que se puede previsualizar identifica sus campos como comuna y barrio de la Ciudad Autónoma de Buenos Aires y muestra registros dentro de CABA. **No asumir que contiene Villa Martelli ni usarlo como fuente maestra para este piloto sin comprobar cobertura.** Recurso CSV: https://data.buenosaires.gob.ar/es_AR/dataset/colectivos-paradas/resource/d0e599d2-3e78-4fb2-9255-30a2be0525f8. La licencia declarada es CC-BY-2.5-AR.

El catálogo institucional de Transporte y Obras Públicas muestra recursos recientes de GTFS de colectivos y GTFS Frequency, con actualización del catálogo al 25-11-2026. Hay que descargar y probar esos recursos concretos antes de elegir el feed.

## Nación / AMBA

- Dataset oficial «Recorridos de servicios de colectivos AMBA»: https://datos.transporte.gob.ar/dataset/recorridos-de-servicios-de-colectivos-amba
- Recurso KML «Recorrido por línea»: https://datos.transporte.gob.ar/dataset/d67bd5a0-bd6e-4b02-a7ba-a9dd329b0d5e/resource/434c8107-b3ae-46cc-919e-a98b603c1ced/download/lineas_jn_rmba_cnrt.kml

El dataset nacional cubre recorridos de servicios AMBA y declara licencia Creative Commons Attribution 4.0, pero su última actualización publicada es 12-04-2023 y su frecuencia es eventual. Es una fuente útil para contrastar geometrías y líneas, no para asegurar paradas u horarios vigentes. El recurso KML no equivale a un catálogo de paradas.

## Vicente López

- Portal oficial de datos abiertos: https://vicentelopez.opendata.junar.com/home/

El municipio mantiene un portal de datos abiertos y una categoría de Movilidad y Transporte. En esta revisión no quedó confirmado un feed GTFS público municipal, un catálogo geográfico descargable de paradas ni una API de posiciones en vivo.

## Precisión importante sobre GTFS (revisión 27-11-2026)

La ficha oficial de **Colectivos: GTFS Frequency** publica un ZIP descargable y declara licencia CC-BY-2.5-AR. Es una versión simplificada por frecuencias (intervalos), no un horario exacto por parada; la ficha indica actualización cada dos años y última actualización/revisión técnica 25-11-2026. No tratar sus intervalos como predicciones minuto a minuto.

La ficha de **Colectivos: GTFS** tradicional mantiene la advertencia de suspensión de datasets GTFS/API para revisión, aunque su página indica actualización 01-07-2026. Ambos feeds de colectivos de GCBA se describen como información de CABA; no asumir que cubren Villa Martelli.

La documentación de API Transporte enumera feeds y posiciones de vehículos, pero no garantiza que el servicio esté operativo o que cubra líneas de Vicente López. La documentación del importador y sus validaciones está en [gtfs-importer.md](./gtfs-importer.md).

## Decisión técnica provisional

1. Diseñar el importador para GTFS estático estándar y mantener cada importación versionada.
2. Tratar GTFS Realtime / posiciones de vehículos como una integración opcional por proveedor y por línea; no asumir cobertura completa.
3. En el producto, etiquetar siempre la fuente como tiempo real o horario programado.
4. Si no se consigue un feed vigente y utilizable para una línea, mostrar horarios de referencia y reportes comunitarios sin simular precisión.
5. Para el piloto, buscar un catálogo oficial AMBA de paradas que realmente incluya Vicente López y contrastarlo con el KML nacional de recorridos y con verificación de calle.

## Próxima prueba

- Identificar y descargar un catálogo oficial de paradas que cubra el partido de Vicente López; no asumir que el recurso de BA Data sirve por el título AMBA.
- Descargar el KML nacional de recorridos AMBA y filtrar geometrías por Laprida, Villa Martelli.
- Descargar el recurso actual de Colectivos: GTFS Frequency y comprobar si cubre Villa Martelli antes de diseñar la integración.
- Intentar validar el GTFS tradicional y documentar cualquier suspensión o fallo de descarga.
- Probar la API de posiciones de vehículos con las líneas identificadas, verificando frescura y cobertura real.
- No ampliar el piloto a otras calles o localidades.


## Cierre de investigación Sprint 1 — 2026-11-28

### Hallazgo nuevo: padrón municipal de paradas de colectivos

Se localizó una fuente oficial municipal que no estaba identificada en la primera pasada:

- Dataset **PARADAS DE COLECTIVOS — Paradas Lineas Vicente Lopez**: https://vicentelopez.opendata.junar.com/datasets/181098/paradas-de-colectivos/
- Vista geográfica agregada: https://vicentelopez.opendata.junar.com/dataviews/247620/paradas-de-colectivos/
- La ficha declara región de aplicación **Vicente López**, licencia Open Data Commons Attribution y actualización anual, pero el último dato publicado que muestra es **18-12-2019**. El archivo de origen se denomina `Paradas Vicente Lopez lat long v1.xlsx`.
- El dataset enlaza vistas por línea, entre ellas **67** y **161**, ambas con última publicación visible **23-08-2018**. La vista individual de 161 identifica el archivo fuente `PARADAS LINEAS DE COLECTIVOS V1.xlsx`.
- La exportación pública de CSV/JSON y la API Junar figuran en la ficha, pero la consulta de exportación realizada durante esta revisión no devolvió un archivo legible; los ejemplos de API muestran un parámetro `auth_key`. No se dispone de una clave municipal.
- Conclusión: **es la mejor pista oficial encontrada para solicitar/recuperar coordenadas**, pero está demasiado desactualizada para declararla padrón vigente ni para importar paradas de producción. Pedir al municipio el Excel original actualizado y la metodología/fecha de relevamiento.

### Estado real de feeds y GPS

- **GTFS Frequency GCBA:** ficha oficial revisada el 25-11-2026, ZIP disponible, licencia CC-BY-2.5-AR y actualización declarada cada dos años. La descripción delimita el servicio a CABA y explica que representa intervalos, no horarios exactos. No demuestra cobertura de Villa Martelli; no se pudo validar contenido del ZIP en esta sesión.
- **GTFS tradicional GCBA:** la ficha conserva el aviso explícito de suspensión de los datasets GTFS/API por revisión y corrección. La actualización indicada es 01-07-2026. No usar como feed de producción hasta que el organismo retire la suspensión y se valide el archivo.
- **API Transporte GCBA:** Swagger enumera `/colectivos/feed-gtfs`, `/colectivos/feed-gtfs-frequency`, `/colectivos/vehiclePositions` y `/colectivos/vehiclePositionsSimple`; la descripción oficial limita los datos de colectivos a CABA. No se obtuvo credencial ni respuesta de posiciones que permita medir cobertura/frescura para 67 o 161 en Laprida.
- **KML nacional AMBA:** licencia CC-BY 4.0 y actualización del dataset 12-04-2023; es geometría de recorridos, no paradas ni horarios. La descarga no pudo recuperarse como archivo inspeccionable durante esta sesión. Mantenerlo como contraste histórico, no como fuente operativa vigente.
- **Descargas/entorno:** el navegador rechazó el tipo MIME KML y el entorno de ejecución no tuvo resolución DNS para descarga directa. Esto es una limitación de acceso de esta sesión, no evidencia de que el archivo no exista.

### Decisiones y bloqueos

1. No hay evidencia suficiente para afirmar que un GTFS oficial actual cubra 67/161 en Laprida.
2. No hay medición de GPS en vivo para esas líneas; en producto deben quedar desactivadas las etiquetas “En vivo” hasta medirlas.
3. El padrón municipal de 2018/2019 se conserva como pista oficial histórica, nunca como fuente de verdad actual.
4. Próxima gestión externa concreta: solicitar a Vicente López el padrón georreferenciado actualizado de paradas, con ID, latitud/longitud, línea, ramal, sentido, fecha de relevamiento y permisos/licencia de reutilización.
5. No crear filas `stop` ni `route` de producción con ubicaciones derivadas de páginas secundarias o padrones antiguos.


## Sistema Integral de Gestión Operativa (SIGO) — hallazgo 2026-11-28

La Resolución 42/2026 de la Secretaría de Transporte (publicada el 08-07-2026) aprueba SIGO como evolución del sistema de gestión de flota RMBA. La norma establece que los datos SIGO/SUBE son oficiales; la Secretaría y CNRT compilan/actualizan información operativa; los datos se remiten en formato GTFS; y la Dirección Nacional de Implementación y Seguimiento del SUBE administra los datos y aprueba solicitudes de acceso.

Fuentes:
- Resolución: https://www.argentina.gob.ar/normativa/nacional/norma-427529/texto
- Anexo I (usuarios y requisitos): https://www.argentina.gob.ar/sites/default/files/infoleg/res42-1-427529.pdf
- Acceso a información pública del Ministerio de Economía: https://www.argentina.gob.ar/economia/transparencia/pedirinformacion

El acceso a SIGO no es público irrestricto: el Anexo I contempla prestadoras habilitadas con equipamiento SUBE, organismos públicos, Nación Servicios y otros usuarios autorizados expresamente. Las solicitudes requieren declarar finalidad y compromisos de seguridad/confidencialidad.

**Decisión:** no asumir que Proyecto Bondi o una persona particular pueden obtener credenciales SIGO. Solicitar por acceso a información pública los datos GTFS, paradas y cobertura GPS de 67/161 que sean públicos/no confidenciales, sin pedir credenciales ni datos personales. La página RAIP informa canales TAD, correo `ciudadano@mecon.gob.ar` y atención presencial; plazo ordinario informado de 15 días hábiles, con posible prórroga de 15.

## Contacto del portal municipal

El portal municipal de datos abiertos publica `datos.abiertos@vicentelopez.gov.ar` como contacto general: https://vicentelopez.opendata.junar.com/home. Priorizarlo para pedir el XLSX actualizado y la metadata del padrón histórico.


### Revisión del catálogo municipal completo (2026-11-28)

Se revisó también el tablero municipal **Movilidad y Transporte**:
https://vicentelopez.opendata.junar.com/dashboards/20407/movilidad-y-transporte/

El tablero figura actualizado el 03-06-2025, pero los recursos de paradas de colectivos que enumera siguen mostrando publicación del 23-08-2018 (líneas 67, 161 y otras) o 18-12-2019 (vista agregada). En ese tablero aparecen también datasets de semáforos actualizados en 2024 y paradas de taxis de 2020, pero no se identificó un padrón de paradas de colectivos más reciente. Esto refuerza la necesidad de pedir el archivo actualizado al municipio en lugar de asumir que el tablero actualizado implica que sus datasets de colectivos también lo estén.


## API Transporte GCBA: credencial pendiente de recepción (2026-11-28)

El usuario informa que ya solicitó el acceso mediante el formulario de registro de API Transporte, pero el correo automático con la credencial/token nunca llegó. Por lo tanto, **no registrar esta integración como descartada ni como “sin solicitud”**: el bloqueo actual es la recepción/recuperación del token.

- Portal de registro y recuperación de token: https://api-transporte.buenosaires.gob.ar/registro
- Portal/documentación: https://api-transporte.buenosaires.gob.ar/
- Contacto publicado en BA Data: `apitransporte@buenosaires.gob.ar`
- Documentación de endpoints: https://datosabiertos-apis.buenosaires.gob.ar/BA_Root/Documentacion?schema_name=Transporte_3

**Próxima acción:** volver a probar «Recuperar token» con el mismo correo utilizado en el alta; revisar spam/promociones y filtros; si no llega, escribir al contacto oficial indicando correo de registro, nombre del proyecto y fecha aproximada del alta, solicitando reenvío/confirmación de estado. No publicar ni guardar secretos en GitHub; el token, si llega, debe quedar en un secret del entorno de servidor.

**Alcance:** esta API GCBA no debe confundirse con una API nacional de GPS AMBA. La documentación institucional describe el servicio de colectivos para CABA y advierte que la versión disponible puede contener datos desactualizados. Conseguir el token no demuestra cobertura de Villa Martelli: después hay que consultar GTFS/vehiclePositions y medir si aparecen 67/161, con timestamps y frescura. El catálogo BA Data también conserva un aviso de suspensión/revisión de recursos API/GTFS. No habilitar «En vivo» hasta validar cobertura y actualidad.

Como antecedente separado, la AAIP publicó en 2025 una resolución sobre una solicitud de acceso a una API nacional de posiciones AMBA: Nación Servicios manifestó que no disponía de una API pública de consumo general para esas posiciones. Esto no invalida la API GCBA ni equivale a una respuesta a nuestra solicitud.


## Política de calidad de datos: no confiar ciegamente en API Transporte (2026-11-28)

**Decisión de arquitectura:** API Transporte GCBA queda clasificada como fuente experimental/auxiliar. No será fuente maestra de paradas, recorridos ni posición de vehículos hasta superar validaciones independientes. La propia página oficial advierte que esta versión puede estar desactualizada o contener imprecisiones y que se trabaja en API 2.0: https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/api-transporte.

Como señal de riesgo adicional, una discusión técnica de agosto de 2026 documenta discrepancias entre `vehiclePositionsSimple` y el GTFS estático: el identificador de viaje asociado a una unidad no correspondía con su ubicación/recorrido observado. Es evidencia comunitaria, no una auditoría oficial, pero justifica controles estrictos: https://www.reddit.com/r/devsarg/comments/1vxghu6/api_transporte_buenos_aires_colectivos_c%C3%B3mo/.

### Separación de fuentes

1. **Paradas físicas (registro maestro propio):** construir desde padrón municipal actualizado, información oficial del operador/autoridad y verificación de campo. Ningún endpoint de posiciones puede crear, mover o eliminar una parada.
2. **Rutas, ramales y horarios:** importar GTFS de proveedor identificado y versionado; validar cobertura geográfica, vigencia, IDs, calendarios, shapes, stops y coherencia entre trips/stop_times. Mantener proveedor, fecha de descarga, checksum y período de validez.
3. **Posiciones en vivo:** almacenar como observaciones temporales separadas, nunca como verdad. Conservar timestamp de origen y recepción, proveedor, vehicle_id, route_id, trip_id y coordenadas; no mostrar si la observación no pasa controles.

### Quality gate obligatorio para cualquier feed GPS

- Timestamp presente, parseable y reciente; rechazar posiciones vencidas o del futuro fuera de tolerancia.
- Coordenadas dentro de un corredor geográfico plausible para el piloto; posiciones fuera del área no se muestran como unidades del piloto.
- Coincidencia de `route_id`/línea y `trip_id` contra la versión GTFS vigente cuando esos campos existan. No confiar en el ID por sí solo: comprobar que el punto esté cerca del shape del viaje y que el sentido/progresión sea plausible.
- Distancia máxima configurable al recorrido, velocidad y salto entre observaciones dentro de límites plausibles; marcar anomalías en cuarentena, no corregirlas silenciosamente.
- Deduplicar observaciones repetidas y detectar vehículos con posiciones simultáneas imposibles.
- Medir cobertura por línea/ramal y porcentaje de observaciones aceptadas durante varios períodos; no inferir cobertura por una muestra aislada.
- Etiqueta “En vivo” solo si la fuente supera umbral de frescura y consistencia; si no, ocultar la unidad y explicar que no hay datos confiables.

### Quality gate para paradas y duplicados

- Normalizar nombres solo como ayuda de búsqueda; identidad por ID oficial más ubicación física y sentido/plataforma.
- No fusionar paradas solo por proximidad: dos postes enfrentados o de sentidos opuestos pueden ser paradas distintas. Agrupar únicamente tras comprobar mismo punto físico/plataforma y líneas/sentidos compatibles.
- Revisar duplicados con distancia geográfica, nombre, rutas, sentido y evidencia de campo; toda fusión debe ser reversible y auditable.
- No inventar coordenadas ni importar registros secundarios como definitivos.

### Decisión de producto

El sistema debe funcionar aunque no exista GPS confiable: mostrar paradas verificadas y horarios programados de un feed válido, con fuente y fecha. Si no hay feed válido, no inventar ETA. Reportes comunitarios se muestran como tales, nunca mezclados con GPS oficial.
