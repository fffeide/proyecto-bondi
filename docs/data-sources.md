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


## Actualización de canales de acceso — 2026-11-28 (segunda revisión)

### API Transporte GCBA: recuperación de token confirmada

Se verificó que existe un formulario oficial separado para recuperar credenciales:
- Recuperar token: https://api-transporte.buenosaires.gob.ar/recupera-tu-token
- Registro: https://api-transporte.buenosaires.gob.ar/registro
- Contacto del área responsable en BA Data: apitransporte@buenosaires.gob.ar

El usuario ya había completado el registro, pero no recibió el correo de credenciales. Próxima secuencia: probar la recuperación con el mismo correo usado en el alta; si no llega, escribir al contacto publicado pidiendo confirmación del estado y reenvío. No se ingresaron credenciales ni se envió ninguna solicitud desde esta sesión.

**Advertencia de calidad:** la página institucional actualizada de API Transporte advierte que la versión disponible puede estar desactualizada o contener imprecisiones y que se está desarrollando API 2.0. El catálogo BA Data mantiene una advertencia de suspensión/revisión para recursos API y GTFS. Un token recibido no prueba que el feed funcione ni que incluya Vicente López; cualquier respuesta debe validarse por cobertura, timestamps, coherencia espacial y GTFS.

### SIGO: precisión normativa sobre usuarios autorizables

La Resolución 42/2026 aprueba SIGO como evolución del sistema RMBA. Sus artículos 3 y 4 identifican la compilación/actualización de datos y a la Dirección Nacional de Implementación y Seguimiento SUBE como administradora y aprobadora de solicitudes de información o acceso. El artículo 6 y el Anexo I enumeran usuarios posibles: prestadoras con equipamiento SUBE habilitante, organismos públicos, Nación Servicios y otros usuarios que autorice expresamente la Dirección.

El Anexo I exige que las solicitudes de alta incluyan finalidad declarada y compromisos de uso, confidencialidad y seguridad de datos. Por tanto, Proyecto Bondi no debe asumir que tiene derecho automático a una cuenta SIGO. La vía razonable para el proyecto es pedir por acceso a información pública los datos no confidenciales y, en paralelo, consultar si existe un mecanismo de acceso autorizado para una iniciativa de información al pasajero.

Fuentes:
- Resolución 42/2026: https://www.argentina.gob.ar/normativa/nacional/norma-427529/texto
- Anexo I: https://www.argentina.gob.ar/sites/default/files/infoleg/res42-1-427529.pdf

### Borrador de correo de seguimiento a API Transporte (no enviado)

Para: apitransporte@buenosaires.gob.ar
Asunto: Seguimiento de registro y recuperación de token — API Transporte

Hola, equipo de API Transporte:

Completé el formulario de registro para utilizar la API Transporte en un proyecto educativo de información al pasajero, pero no recibí el correo con el token de acceso.

También voy a probar el formulario oficial de recuperación. Si el correo no llega, ¿podrían confirmar si existe un registro asociado a la dirección utilizada en el alta y, de corresponder, reenviar las instrucciones para recuperar el token?

Proyecto: Proyecto Bondi (nombre interno), piloto de consulta de transporte público en Laprida, Villa Martelli.
Uso previsto: consulta y análisis de datos de transporte; antes de integrar cualquier dato, validaré cobertura, vigencia y consistencia. Entiendo que la API actual puede contener imprecisiones y que se encuentra en evolución.

Muchas gracias.
Saludos.

**No enviado.** Usar la dirección de correo que realmente se empleó en el formulario; no asumir que coincide con otros correos personales.


### Seguimiento de token — estado actualizado por el usuario (2026-11-28)

El usuario confirma que ya intentó el formulario oficial de recuperación y que espera el correo desde el día anterior. Por lo tanto, no volver a indicar como siguiente paso que pruebe recuperar el token: **recuperación ya intentada, correo aún no recibido**.

Próximo paso recomendado: escribir al contacto publicado `apitransporte@buenosaires.gob.ar` solicitando que verifiquen si el registro está asociado al correo usado, si la credencial fue generada y si hubo un fallo de entrega. Incluir correo de registro y fecha aproximada, nunca contraseñas ni tokens. El borrador anterior sirve como base, pero debe indicar que el formulario de recuperación ya fue utilizado y no llegó el mensaje.

No se envió el correo desde esta sesión.


## Revisión complementaria de recorridos de Laprida — 2026-11-28

### Fuente secundaria con paradas detalladas: Baqino

Se encontró un catálogo público de recorridos y paradas del AMBA: https://baqino.com.ar/ . Las páginas de las líneas 67 y 161 publican secuencias de paradas con direcciones sobre Francisco Narciso de Laprida:

- Línea 67: https://baqino.com.ar/linea/67/ — muestra direcciones sobre Laprida para ambos sentidos, incluyendo los tramos 3489–4547 hacia Villa Martelli y 4502–3452 en sentido contrario. La propia página advierte que no pudo confirmar el destino final del recorrido; tratar los datos como candidatos, no como verificación oficial.
- Línea 161: https://baqino.com.ar/linea/161/ — publica múltiples direcciones de Laprida en los ramales 161B ida y vuelta; la página identifica como fuente un archivo del GCBA fechado 2026-09-03 y declara licencia CC-BY-2.5-AR.
- La portada de Baqino indica que reúne 274 líneas y sus recorridos/paradas. Es una fuente secundaria que recompila datos; no sustituye el padrón municipal ni la validación en calle.

**Hallazgo:** la evidencia de escritorio para 67 y 161 en el corredor Laprida queda reforzada y ahora incluye direcciones de referencia por sentido. No convertir esas direcciones automáticamente en paradas físicas, coordenadas, ni IDs internos: la fuente no prueba la existencia/ubicación actual del poste, accesibilidad, sentido real en el terreno ni vigencia del servicio.

**Siguiente paso de datos:** contrastar las direcciones de 67/161 con el padrón municipal histórico y con la respuesta del Municipio; luego hacer relevamiento de calle. Mantener 110 como línea candidata no confirmada por esta fuente para Laprida. No importar nada a Supabase ni publicar paradas con estos datos secundarios.

### Aclaración de vigencia del dataset BA Data «Colectivos: paradas»

La página de organización de Transporte y Obras Públicas actualmente muestra el dataset «Colectivos: paradas» como referencia geográfica de paradas AMBA, con recursos XLSX/JSON/CSV/ZIP y fecha de última actualización visible 21-09-2026. Esto no elimina la advertencia sobre el alcance del archivo: el recurso/vista previa que se había podido inspeccionar exponía campos de comuna/barrio de CABA. Antes de considerarlo apto para Vicente López, hay que descargar el recurso vigente y filtrar por coordenadas/localidad; el título AMBA no alcanza como prueba de cobertura.

Fuentes:
- Catálogo oficial de datasets: https://data.buenosaires.gob.ar/organization/transporte-y-obras-publicas
- Ficha «Colectivos: paradas»: https://data.buenosaires.gob.ar/dataset/colectivos-paradas
- Baqino 67: https://baqino.com.ar/linea/67/
- Baqino 161: https://baqino.com.ar/linea/161/

### API Transporte GCBA — seguimiento enviado

El usuario confirma que envió el correo a apitransporte@buenosaires.gob.ar solicitando verificar el registro y reenviar/confirmar la credencial. Estado actualizado: **correo enviado por el usuario; respuesta pendiente**. Ya se intentó también el formulario de recuperación; no volver a recomendar repetirlo como siguiente paso. Cuando llegue respuesta/token, verificar cobertura y frescura para Laprida antes de usarlo. No guardar el token en documentación ni repositorio; usar un secret del entorno servidor.


## Corrección tras inspección del archivo oficial BA Data (2026-11-28)

La revisión directa del endpoint CKAN `package_show?id=colectivos-paradas` confirmó que el paquete tiene metadatos modificados el 2026-11-25, pero el recurso CSV `paradas-de-colectivo.csv` conserva `last_modified` 2019-08-08 y descripción explícita de paradas de la Ciudad de Buenos Aires. Se descargó el CSV oficial desde el CDN y se inspeccionaron sus filas: 7.027 registros, extensión geográfica lon -58.5304892…-58.34234 / lat -34.7006587…-34.53648 y cero coincidencias de calle «Laprida». Los ejemplos identifican barrios porteños como San Telmo.

Esto resuelve la ambigüedad: aunque el paquete general diga AMBA y sus metadatos sean recientes, el archivo vigente publicado es el recurso histórico de CABA y no cubre el corredor Laprida de Villa Martelli. No utilizarlo para el piloto. El archivo temporal descargado se eliminó al finalizar el análisis; no se incorporó al repositorio ni a Supabase.

La evidencia secundaria de Baqino sí aporta direcciones de paradas por sentido para 67 y 161B sobre Laprida, pero no sustituye un padrón oficial ni el relevamiento físico. Ver el detalle en `docs/pilot-laprida.md`.


## Auditoría descargada del padrón municipal de paradas (2026-11-28)

La vista oficial «Paradas de colectivos» de Vicente López permite exportar un XLSX. Se descargó el archivo mediante el endpoint de exportación enlazado por la propia vista y se inspeccionó localmente. La ficha declara última publicación 18-12-2019 y frecuencia anual. El XLSX descargado contiene 999 registros y campos de latitud, longitud, nombre de parada, línea, ramal, sentido, estado y nombre modificado.

Filtro de nombre que contiene «Laprida»: **42 registros**, distribuidos en 37 de línea 161 / ramal 161B y 5 de línea 110 / ramal 110B. No hay registros de línea 67 en ese subconjunto. Estados: 35 `Ok`, 5 `Modificacion`, 1 `ok` y 1 `Baja`. El campo `sentido` contiene 0/1, pero su significado no está documentado en la ficha; no asignar ida/vuelta por inferencia.

Se generó `docs/municipal-stop-candidates-laprida-2019.csv` con las 42 filas originales y dos columnas de control agregadas (`field_verified=NO`, `internal_stop_id=PENDIENTE`). No se alteraron coordenadas ni nombres.

**Clasificación:** fuente primaria municipal histórica y georreferenciada; útil para comparación y priorización de campo, insuficiente para producción por su fecha de publicación, estados pendientes y ausencia de definición de sentido. La falta de línea 67 en este archivo no prueba ausencia actual del servicio. No importar a Supabase ni publicar hasta recibir padrón actualizado y completar verificación física.

Vista oficial y metadatos: https://vicentelopez.opendata.junar.com/dataviews/247620/paradas-de-colectivos/


## Confirmación adicional de jurisdicción y antigüedad — 2026-11-29

- La publicación oficial de Argentina.gob.ar sobre líneas del AMBA incluye expresamente las líneas **67 y 161** dentro de las líneas de jurisdicción nacional. Esto permite orientar la gestión de datos hacia Secretaría de Transporte/CNRT/SIGO, pero no confirma por sí mismo el recorrido actual por Laprida ni sus paradas. Fuente: https://www.argentina.gob.ar/transporte/ya-podes-pagar-el-colectivo-con-tarjetas-de-debito-credito-o-qr-desde-el-celular/amba.
- La Resolución 42/2026 crea SIGO como evolución del sistema de gestión de flota. Establece que los datos SIGO/SUBE son oficiales; la Secretaría/CNRT compilan y actualizan información, que se remite en formato GTFS; y la Dirección Nacional de Implementación y Seguimiento del SUBE administra los accesos y aprueba solicitudes. Por lo tanto, la vía adecuada para 67/161 es solicitar los datos GTFS y, si corresponde, posiciones no confidenciales mediante el canal oficial; no asumir que existe un endpoint público irrestricto. Fuente: https://www.argentina.gob.ar/normativa/nacional/norma-427529/texto.
- Precisión del KML nacional: aunque la ficha general del dataset informa actualización 12-04-2023, el recurso individual «Recorrido por línea» figura con último cambio 15-06-2022 y actualización eventual. No tratarlo como recorrido vigente sin contraste. Fuente: https://datos.transporte.gob.ar/dataset/recorridos-de-servicios-de-colectivos-amba/archivo/434c8107-b3ae-46cc-919e-a98b603c1ced.

**Consecuencia para el piloto:** mantener 67 y 161 como líneas objetivo de la solicitud de información a SIGO/Secretaría de Transporte; pedir para cada una GTFS vigente (routes, trips, stops, stop_times, calendar/calendar_dates, shapes y feed_info), período de validez, fecha de última actualización, jurisdicción/ramal y disponibilidad de posiciones de vehículos con timestamp. Hasta recibir y validar esa información, no publicar líneas, paradas, horarios ni ETA como vigentes.


## Revisión de catálogo oficial y preparación de inventario — 2026-11-29

### BA Data: recursos recientes, pero fuera del piloto

La organización oficial de Transporte y Obras Públicas lista al 25-11-2026 los recursos «Colectivos: paradas», «Colectivos: GTFS Frequency» y «Colectivos: GTFS». El recurso de paradas se describe genéricamente como AMBA; sin embargo, la inspección directa del CSV descargable ya documentada en este archivo demostró que sus 7.027 registros son de CABA y no contienen Laprida. Los feeds GTFS de colectivos de BA Data se describen como correspondientes a CABA. La fecha reciente de actualización del catálogo no debe confundirse con la fecha del contenido del archivo ni con cobertura en Vicente López.

Fuentes oficiales:
- Organización y fechas de actualización: https://data.buenosaires.gob.ar/organization/transporte-y-obras-publicas
- Colectivos: GTFS Frequency: https://data.buenosaires.gob.ar/dataset/colectivos-gtfs-frequency
- Colectivos: GTFS: https://data.buenosaires.gob.ar/dataset/colectivos-gtfs
- Colectivos: paradas: https://data.buenosaires.gob.ar/dataset/colectivos-paradas

### Auditoría reproducible del padrón municipal histórico

Se agregó scripts/audit-municipal-candidates.mjs, con prueba automatizada scripts/test-municipal-candidates.mjs. El informe reproducible se guarda en docs/municipal-stop-candidates-audit-2026-11-29.json.

Resultado sobre el archivo municipal publicado en 2019:
- 42 registros históricos: 37 de línea 161B y 5 de línea 110B.
- 38 coordenadas físicas únicas; 4 coordenadas están compartidas por registros 110B/161B.
- Estados originales: 35 Ok, 1 ok, 5 Modificacion y 1 Baja.
- 42/42 registros siguen sin verificación de campo y sin ID interno definitivo.
- 0 registros de línea 67.
- El informe queda marcado explícitamente HISTORICAL_CANDIDATES_ONLY y publishable:false.

Los cuatro pares de coordenadas compartidas deben tratarse como una misma ubicación geográfica candidata con más de una línea, no como dos paradas separadas por defecto. Aun así, la ubicación física, el poste, el sentido, el estado y la vigencia necesitan verificación: compartir coordenadas no autoriza fusionar IDs operativos ni generar carteles.

### Decisión

No importar estos candidatos a public.stop ni dibujarlos como paradas vigentes a pasajeros. Usarlos únicamente como inventario de investigación para solicitar actualización al municipio y planificar verificación de campo. Para 67, el padrón municipal de 2019 no aporta registros sobre Laprida; la presencia de la línea se apoya por ahora en documentación de recorrido secundaria y debe confirmarse con la autoridad/operador.


## Confirmación normativa de recorridos — 2026-11-29

### Línea 161, Recorrido B por Villa Martelli

Se encontró un anexo oficial de parámetros operativos de la línea 161, fechado el 17-07-2024. Define expresamente el Recorrido B «por Villa Martelli» y su itinerario de ida incluye Francisco N. de Laprida después de salir del carril del Metrobús Norte-Maipú; el regreso también incluye Francisco Narciso de Laprida antes de ingresar nuevamente al carril del Metrobús. El anexo establece una frecuencia regulatoria de referencia para horas pico del Recorrido B de entre un servicio cada 5:30 y cada 6:30 minutos, pero esto NO es un horario en parada ni una garantía de frecuencia observada hoy.

Fuente primaria: https://www.argentina.gob.ar/sites/default/files/if-2024-75277725-apn-dntap_mtr.pdf

Conclusión: queda confirmada documentalmente la circulación del Recorrido B de la línea 161 por Laprida en el anexo operativo de 2024. Aún faltan paradas físicas vigentes, GTFS/horarios por parada y verificación de cambios posteriores.

### Línea 67

La Resolución 50/2019 confirma que la cabecera del ramal A de la línea 67 se encontraba en Güemes y French, Villa Martelli, y autoriza prolongarla hacia Munro. El cuadro tarifario oficial publicado en 2023 identifica como puntos del recorrido D. French y Gral. Güemes y Av. Mitre y Av. Gral. Paz. Estas fuentes apoyan que la línea sirve el entorno de Villa Martelli, pero no reemplazan una descripción primaria vigente que certifique cada tramo de Laprida ni las paradas actuales.

Fuentes primarias:
- Resolución 50/2019: https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-50-2019-321773
- Cuadro tarifario oficial línea 67 (valores desde enero de 2023): https://www.argentina.gob.ar/sites/default/files/cnrt/L067.pdf

Conclusión: mantener línea 67 como objetivo prioritario de confirmación oficial de trazado/paradas. No transformar direcciones de páginas secundarias en coordenadas ni horarios.
