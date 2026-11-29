# Relevamiento de paradas — Laprida, Villa Martelli

Estado: investigación documental; no apto todavía para instalar carteles ni crear registros definitivos.

## Alcance
El piloto comprende toda la calle Francisco Narciso de Laprida dentro de Villa Martelli, Vicente López. No incluye Olivos ni Av. Mitre como zonas piloto independientes. La unidad de inventario es la parada física. Los sentidos opuestos y puntos distintos deben conservar IDs separados. La cantidad de carteles depende del relevamiento.

## Fuentes oficiales
- Padrón municipal histórico: https://vicentelopez.opendata.junar.com/datasets/181098/paradas-de-colectivos/ — declara cobertura Vicente López y licencia Open Data Commons Attribution; última actualización 23-08-2018.
- Vista agregada: https://vicentelopez.opendata.junar.com/dataviews/247620/paradas-de-colectivos/ — última publicación 18-12-2019; archivo de origen `Paradas Vicente Lopez lat long v1.xlsx`.
- Vista línea 67: https://vicentelopez.opendata.junar.com/dataviews/247526/paradas-de-colectivos-linea-67/ — publicación visible 23-08-2018.
- Vista línea 161: https://vicentelopez.opendata.junar.com/dataviews/247536/PARAD-DE-COLEC-27819/ — publicación visible 23-08-2018; archivo fuente `PARADAS LINEAS DE COLECTIVOS V1.xlsx`.
- Portal municipal: https://vicentelopez.opendata.junar.com/home — contacto publicado: datos.abiertos@vicentelopez.gov.ar.
- Recorridos AMBA nacional: https://datos.transporte.gob.ar/dataset/recorridos-de-servicios-de-colectivos-amba — KML, licencia CC-BY 4.0, actualización publicada 12-04-2023; no certifica paradas u horarios vigentes.
- SIGO: Resolución 42/2026 https://www.argentina.gob.ar/normativa/nacional/norma-427529/texto — sistema oficial con datos GTFS; acceso restringido a categorías habilitadas o usuarios autorizados.

## Candidatos documentales — no confirmados
| Sector / cruce | Líneas observadas en fuentes previas | Estado |
|---|---|---|
| Laprida y Estados Unidos | 67, 161 | Candidato; validar ubicación física, sentido y vigencia |
| Laprida y Vieytes | 67, 161 | Candidato; validar |
| French / Laprida y Laprida / French | 67 en un punto; 110/161 en punto cercano según fuentes secundarias | Mantener puntos separados; no fusionar |
| Laprida y Perú | 67, 161 | Candidato; validar |
| Laprida y Berutti | 161, 110 según fuentes secundarias | No confirmar 110 sin padrón vigente |
| Laprida y Colombia | Asociación no concluyente | Pendiente |
| Laprida y Ameghino | 67, 161 | Candidato; validar |
| Laprida y Franklin | 67, 161 | Candidato; validar |
| Laprida y Paraguay | 67, 161 | Candidato; validar |

Las líneas 67 y 161 son candidatas históricas, no confirmación de servicio vigente ni de parada actual en cada cruce. La línea 110 no se incorpora como confirmada.

## Qué falta
1. Padrón municipal actualizado con ID, coordenadas, ubicación, línea, ramal, sentido, fecha de relevamiento y licencia.
2. Confirmación oficial de vigencia de recorridos y paradas de 67/161.
3. Feed GTFS vigente y calendario aplicable, o confirmación formal de que no está disponible.
4. Cobertura y frescura de posiciones GPS por línea; “En vivo” deshabilitado hasta comprobarla.
5. Cruce de paradas contra geometría completa de Laprida.
6. Relevamiento presencial de poste/refugio, lado de calle, sentido, accesibilidad y señalética.
7. Permisos antes de instalar.

## Reglas
- No crear filas definitivas `stop` ni `sign` desde fuentes secundarias o padrones 2018/2019 sin validación.
- No publicar horarios programados sin feed vigente y calendario válido.
- No mostrar “En vivo” sin posición reciente y cobertura probada.
- GTFS-Frequency representa intervalos; no convertirlo en minutos exactos de llegada.
- Un QR por parada física; su página puede listar varias líneas y sentidos.
- El usuario ya envió el correo de seguimiento a soporte de API Transporte GCBA; respuesta pendiente. La consulta municipal y el pedido formal por TAD siguen sin enviarse.


## Evidencia secundaria ampliada — recorridos 67 y 161 (2026-11-28)

Se revisaron las páginas de Baqino, que recompilan recorridos y paradas y declaran usar un archivo del GCBA del 2026-09-03 bajo CC-BY-2.5-AR. No son un padrón municipal de Vicente López ni una fuente primaria del proyecto; sirven para orientar la comprobación en calle.

### Línea 67
- Hacia Villa Martelli (67A ida): la lista muestra Laprida 3489, 3589, 3789, 3995, 4125–4165, 4375 y 4547.
- Hacia Hospital Rawson (67A vuelta): la lista muestra French 750, 656, 502–600 y 320; luego Laprida 4502–4586, 4408–4426, 4218, 4020, 3814, 3606 y 3452–3456.
- La página advierte que no pudo confirmar el destino final del recorrido; no tratar sus extremos como verificados.

### Línea 161
- La lista del ramal 161B hacia Liniers incluye Laprida 1591, 1901–1999, 2079, 2301–2399, 2497, 2683, 2795, 3401–3449, 3589, 3841–3899, 3995, 4125–4165, 4375, 4547, 4651–4699, 4901–4909 y 5051.
- La lista del ramal 161B hacia Plaza Italia incluye Laprida 5228, 5010–5090, 4914, 4722, 4502–4586, 4408–4426, 4218, 4020, 3814, 3606, 3452–3456, 3052–3100, 2902–3000, 2720, 2602–2700, 2310, 2212, 2020, 2002–2100 y 1518.
- La misma página muestra otros ramales 161A que no siguen necesariamente este tramo; no generalizar el patrón del 161B a toda la línea.

**Uso permitido en esta etapa:** armar una lista de direcciones para contrastar con el padrón municipal y recorrer Laprida. No son coordenadas ni IDs de parada; algunas direcciones pueden ser numeración aproximada o estar desactualizadas. Confirmar poste físico, lado de calle, sentido, ramal y vigencia antes de crear cualquier stop/sign.

Fuentes secundarias:
- https://baqino.com.ar/linea/67/
- https://baqino.com.ar/linea/161/

## Validación directa del dataset BA Data «Colectivos: paradas»

Se consultó el endpoint CKAN oficial `package_show` y se descargó el CSV publicado desde el CDN oficial. Resultado de inspección local: **7.027 filas**, rango de longitud -58.5304892 a -58.34234 y latitud -34.7006587 a -34.53648; cero filas cuyo campo CALLE contenga «Laprida». Los registros de muestra identifican calles y barrios de CABA (por ejemplo, Defensa / San Telmo). La ficha del dataset tuvo `metadata_modified` 2026-11-25, pero el recurso CSV registra `last_modified` 2019-08-08 y su descripción dice «Ciudad de Buenos Aires».

**Conclusión firme:** el archivo descargable inspeccionado no cubre Laprida, Villa Martelli. La actualización de metadatos en 2026 no representa una actualización del contenido del CSV. No usar este dataset como padrón de paradas para el piloto.


## Auditoría directa del XLSX municipal de paradas — 2026-11-28

Se descargó directamente desde la opción oficial **Exportar a XLS/XLSX** de la vista municipal:
- Vista: https://vicentelopez.opendata.junar.com/dataviews/247620/paradas-de-colectivos/
- Endpoint de exportación observado: https://vicentelopez.opendata.junar.com/rest/datastreams/254159/data.xls?applyFormat=1
- Nombre de archivo declarado en la ficha: `Paradas Vicente Lopez lat long v1.xlsx`.
- Publicación indicada por el portal: 18-12-2019; frecuencia declarada: anual.
- El archivo descargado contiene 999 registros de datos y las columnas `lat`, `long`, `nombre_parada`, `linea`, `ramal_corto_bo`, `sentido`, `estado`, `nombre_parada_mod`.

### Resultado del filtro por «Laprida»

Se encontraron **42 filas** cuyo campo de nombre contiene «Laprida»:
- **37 filas de LINEA 161 / ramal 161B**.
- **5 filas de LINEA 110 / ramal 110B**.
- **0 filas de línea 67** en este padrón.
- Estados fuente: 35 `Ok`, 5 `Modificacion`, 1 `ok` (misma categoría con capitalización distinta) y 1 `Baja`.
- Cinco registros tienen `nombre_parada_mod` informado; conservar el nombre original y el modificado, no resolver la discrepancia automáticamente.
- Los datos incluyen coordenadas geográficas y código de sentido (0/1), pero el portal no explica en esta vista la semántica del código; no traducirlo a “ida/vuelta” sin documentación.

El archivo de trabajo `docs/municipal-stop-candidates-laprida-2019.csv` conserva estas 42 filas con columnas explícitas `field_verified=NO` e `internal_stop_id=PENDIENTE`. Es un insumo de comparación, no un padrón vigente ni una importación a Supabase.

### Interpretación y límites

Este hallazgo corrige la conclusión anterior de que la vista municipal no aportaba filas sobre Laprida: **sí contiene coordenadas y registros de 161B y 110B sobre Laprida**. Sin embargo, no cambia la decisión de no usarlo en producción:
1. La ficha está publicada por última vez el 18-12-2019; la antigüedad impide asumir vigencia.
2. El campo `estado` incluye `Baja` y `Modificacion`, que deben resolverse contra un padrón actual.
3. La fuente no documenta el significado de `sentido` ni la semántica operativa de cada estado.
4. No aparece línea 67 en las filas filtradas por Laprida, aunque otras fuentes la señalan como candidata. La ausencia en este archivo no demuestra que hoy no circule.
5. La dirección y coordenada del registro no demuestran que el poste siga allí ni que sea una parada accesible/instalable hoy.

**Decisión:** usar las 42 filas como candidatos históricos georreferenciados para cruzar con Baqino y el relevamiento de campo. No crear filas `stop`/`sign`, no generar QR, no etiquetar recorridos como vigentes y no desplegar datos a pasajeros hasta recibir confirmación municipal y validar físicamente cada punto.

Fuente primaria municipal: https://vicentelopez.opendata.junar.com/dataviews/247620/paradas-de-colectivos/


## Auditoría reproducible de candidatos municipales — 2026-11-29

Se ejecutó npm run audit:municipal-candidates -- docs/municipal-stop-candidates-laprida-2019.csv y se guardó el JSON en municipal-stop-candidates-audit-2026-11-29.json.

- 42 filas históricas: 37 línea 161B y 5 línea 110B.
- 38 coordenadas únicas; cuatro coordenadas aparecen en ambas líneas (110B y 161B).
- Estados: 35 Ok, 1 ok, 5 Modificacion, 1 Baja.
- 42/42 siguen sin verificación de campo ni ID interno definitivo.
- No hay registros de línea 67 en este archivo.

El script normaliza coordenadas con coma decimal, agrupa coincidencias geográficas exactas y expone qué líneas comparten ubicación. No cambia los datos de origen, no crea IDs y no publica paradas. Su reporte declara siempre HISTORICAL_CANDIDATES_ONLY y publishable:false.

Interpretación: el padrón de 2019 aporta 38 puntos históricos candidatos, pero no prueba que sigan existiendo ni que las líneas/sentidos continúen vigentes. Las cuatro ubicaciones compartidas son candidatas a parada física común, pendientes de inspección; no fusionar automáticamente paradas operativas.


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

## Aclaración operativa del trazado 67/161 — 2026-11-29

A partir de la aclaración local del usuario, el modelo del piloto debe representar **dos recorridos de línea con un tramo compartido y una divergencia**, cada uno en ambos sentidos:

- **161:** comparte el corredor por Laprida y continúa derecho en el punto donde se separa del 67.
- **67:** comparte el mismo tramo por Laprida y dobla por avenida Mitre para continuar hacia General Paz y Balbín.
- **Sentidos:** cada línea tiene que representarse en ida y contramano/vuelta. No alcanza con guardar una única polilínea sin dirección.
- **Geometría:** reutilizar conceptualmente el tramo común, y modelar por separado las variantes direccionales donde corresponda. No duplicar arbitrariamente el tramo compartido ni unir las dos líneas en una ruta ficticia.
- **Paradas:** compartir recorrido no significa que todas las paradas sean necesariamente idénticas. Cada parada física debe conservar su ubicación, lado de calle, sentido y líneas que efectivamente la sirven.

Esta aclaración es conocimiento local aportado por el usuario y sirve como guía funcional para el modelo. Antes de publicar geometrías, paradas u horarios como oficiales, contrastar el trazado completo y sus sentidos con documentación vigente y relevamiento de campo.

Implicancia para el modelo de datos y frontend: distinguir línea (67 o 161), sentido (ida o vuelta), tramo compartido y tramo divergente; las consultas de mapa deben dibujar la variante correcta según línea y sentido.


## Nueva estrategia: catálogo propio y candidatos internos — 2026-11-29

El proyecto decidió no bloquear el MVP por la ausencia de feeds oficiales o APIs de las empresas. Bondi mantiene un catálogo independiente que puede construirse mediante carga manual y relevamiento presencial.

Para no mezclar información de calidad distinta:
- Las tablas GTFS originales siguen representando importaciones de feeds y sus versiones.
- Las tablas pilot_* representan el inventario curado propio: líneas, paradas físicas, asociaciones línea-parada y recorridos por sentido.
- Un registro documental o candidato puede existir en la base sin ser visible para pasajeros.
- Solo el estado published se expone en la API pública.
- No se asignan códigos de sentido 0/1 a ida/vuelta sin documentación; no se crean asociaciones automáticas desde ese campo.

### Carga inicial

Se incorporaron dos fichas de línea en estado documentary: 67A y 161B. La ficha 67A conserva como evidencia la Resolución 50/2019; la 161B conserva el anexo oficial de 17-07-2024. Ninguna de las dos está publicada como servicio vigente.

Se incorporaron 37 candidatos históricos 161B del padrón municipal 2019 a pilot_stop, todos con:
- status=documentary
- source_type=municipal_historical
- coordenadas y nombre originales
- nota que conserva el estado fuente y el código de sentido original sin interpretarlo
- sin fecha de verificación, sin asociaciones de línea y sin QR

Estos registros son una lista de trabajo para inspección en calle. No equivalen a 37 paradas actuales confirmadas y no se muestran en la web pública.

El panel de administración local permite editar las paradas, ubicarlas sobre el mapa, asociar líneas y sentidos, y dibujar recorridos ida/vuelta como geometrías separadas. Ver docs/pilot-catalog.md.
