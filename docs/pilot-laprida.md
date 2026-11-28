# Relevamiento piloto — Francisco Narciso de Laprida

Estado: primer relevamiento documental, 2026-11-28. **No es todavía el inventario de instalación.** La lista definitiva sale de cruzar un catálogo geográfico que cubra Vicente López con recorridos/GTFS vigente y una inspección de calle.

## Delimitación

- Área: toda la calle **Francisco Narciso de Laprida dentro de Villa Martelli, partido de Vicente López**.
- Fuera de alcance: Olivos y otros corredores/avenidas como zonas piloto independientes.
- Unidad de instalación: una señal QR por **parada física**. La página de esa parada lista todas las líneas y sentidos que efectivamente se detienen allí.
- No confundir una línea que cruza Laprida con una línea que tiene una parada sobre Laprida. Solo las paradas ubicadas en el corredor reciben QR.

## Líneas identificadas preliminarmente

| Línea | Evidencia encontrada | Qué falta validar |
|---|---|---|
| 67 | El itinerario publicado por Argentina.gob.ar para la línea 67 describe ambos sentidos por Francisco Narciso de Laprida: desde Av. Bartolomé Mitre hacia Talcahuano y, en el regreso, desde Domingo French por Laprida hacia Av. Mitre. El anexo consultado fue modificado por última vez en 2014. | Recorrido y paradas actuales, ubicación/coordenadas, ramales y cobertura GPS real. |
| 161 | El itinerario de CNRT reproducido por Omnilíneas describe el ramal B (por Villa Martelli) por Av. Maipú, Francisco Narciso de Laprida y Av. de los Constituyentes; el regreso también recorre Laprida. Bondis-AR confirma el trazado en su resumen de recorrido. La resolución citada es de 2003, así que es evidencia histórica, no garantía de vigencia. | Confirmar recorrido vigente, paradas físicas, sentidos, ramal y horarios actuales. |
| 110 | Aparece como línea cercana en algunas páginas de movilidad, pero las referencias consultadas la ubican en calles próximas (por ejemplo, Méjico y Uruguay / Méjico y Florencio Varela), no como parada confirmada sobre Laprida. | No incluir en el inventario de Laprida hasta verificar una parada física sobre la calle. |

## Primeros puntos de parada candidatos

La fuente secundaria Baqino publica para la línea 67 las siguientes ubicaciones numeradas sobre Laprida, sentido hacia Hospital Rawson:

- Francisco Narciso de Laprida 4502–4586
- Francisco Narciso de Laprida 4408–4426
- Francisco Narciso de Laprida 4218
- Francisco Narciso de Laprida 4020
- Francisco Narciso de Laprida 3814
- Francisco Narciso de Laprida 3606
- Francisco Narciso de Laprida 3452–3456

La misma fuente lista ubicaciones del sentido hacia Villa Martelli, pero la extracción disponible no permite asegurar todavía cuáles quedan sobre Laprida y cuáles corresponden a otras calles del recorrido. No cargarlas como paradas definitivas sin revisar un catálogo geográfico adecuado.

Moovit también identifica el punto **Laprida y Ameghino** como parada utilizada por 67 y 161, con referencia a Laprida y Brasil como parada cercana. Es evidencia auxiliar, no fuente maestra.

## Evidencia municipal complementaria (2026-11-27)

El Municipio de Vicente López publica listados de **Puntos Seguros** de Villa Martelli que incluyen varias esquinas de Laprida: Humaitá, Estados Unidos, William C. Morris, Padre Vanini, Constituyentes y Balcarce. También menciona Laprida entre Mitre y Bolivia en una comunicación sobre renovación de veredas. Esto sirve para corroborar nomenclatura y tramos/localización del corredor, **pero no es un inventario de paradas de colectivo** y no debe usarse para asignar líneas ni crear registros de parada.

- Puntos Seguros municipal (PDF): https://www.vicentelopez.gov.ar/contenido/archivos/2024-05-27-928-archivo.pdf
- Comunicación municipal sobre obras en Laprida entre Mitre y Bolivia: https://www.vicentelopez.gov.ar/gestion/renovacion-de-veredas-por-av-maipu

La búsqueda de fuentes públicas no encontró hasta ahora un padrón municipal abierto de paradas de colectivos con coordenadas y líneas para Villa Martelli. La brecha sigue abierta; pedir ese dato a la autoridad local/provincial/nacional será necesario si no aparece un feed oficial alternativo.

## Fuentes y nivel de confianza

1. **Argentina.gob.ar / CNRT — línea 67 (fuente oficial de recorrido, anexo 2014):** https://www.argentina.gob.ar/sites/default/files/067.pdf  
   Confirma que el itinerario autorizado publicado de la línea 67 circula por Laprida en ambos sentidos, pero el documento es antiguo y no acredita por sí solo el estado operativo actual.
2. **Omnilíneas — línea 161, itinerario atribuido a CNRT:** https://www.omnilineas.com.ar/buenos-aires/colectivo/linea-161/  
   Reproduce los ramales y el itinerario de la línea 161; el ramal B describe Laprida entre Av. Maipú y Av. de los Constituyentes. La resolución citada es de 2003, por lo que se usa como antecedente y no como confirmación operativa actual.
3. **Bondis-AR — línea 161:** https://bsas.bondisar.com.ar/lineas/161/  
   Describe el recorrido por Laprida; fuente secundaria.
4. **Baqino — recorrido y paradas de línea 67:** https://baqino.com.ar/linea/67/  
   Proporciona ubicaciones de paradas por dirección; usar como pista para cotejar contra datos oficiales y la calle.
5. **Moovit — Laprida y Ameghino:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Laprida_Y_Ameghino-Buenos_Aires-site_212524883-1602  
   Muestra 67 y 161 asociadas a la parada; fuente secundaria y potencialmente variable.
6. **BA Data — Colectivos: paradas:** https://data.buenosaires.gob.ar/dataset/colectivos-paradas  
   Aunque la ficha general dice AMBA, la vista previa del CSV usa campos de comuna y barrio de CABA y muestra registros de CABA. **No está demostrado que incluya Villa Martelli; no usarlo como fuente maestra para este piloto.** Recurso CSV: https://data.buenosaires.gob.ar/es_AR/dataset/colectivos-paradas/resource/d0e599d2-3e78-4fb2-9255-30a2be0525f8.
7. **Nación — Recorridos de servicios de colectivos AMBA:** https://datos.transporte.gob.ar/dataset/recorridos-de-servicios-de-colectivos-amba  
   Incluye un KML de recorridos por línea, con licencia CC-BY 4.0 y actualización publicada 12-04-2023. Sirve para contrastar geometrías, no como inventario de paradas u horarios actuales. Recurso: https://datos.transporte.gob.ar/dataset/d67bd5a0-bd6e-4b02-a7ba-a9dd329b0d5e/resource/434c8107-b3ae-46cc-919e-a98b603c1ced/download/lineas_jn_rmba_cnrt.kml.

## Procedimiento para cerrar el inventario

1. Obtener y revisar el KML nacional de recorridos AMBA para identificar las geometrías que cruzan Laprida. No confundir esa geometría con paradas.
2. Identificar un catálogo oficial de paradas que realmente incluya Vicente López. La vista previa del recurso de BA Data consultado parece ser CABA; si no cubre el partido, registrar la brecha y pedir el dato al municipio/autoridad competente.
3. Obtener un GTFS vigente que cubra Villa Martelli. Cruzar `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt` y calendario para identificar paradas realmente servidas.
4. Dibujar o delimitar la traza completa de Laprida dentro de Villa Martelli y filtrar puntos por proximidad a la calle, con tolerancia documentada. Revisar manualmente falsos positivos de calles paralelas o cruces.
5. Agrupar servicios por parada física. Mantener separados sentidos opuestos cuando sean puntos de ascenso distintos, aunque tengan el mismo nombre de esquina.
6. Hacer inspección de calle: señal existente, poste/refugio, sentido, accesibilidad, coordenadas y permiso necesario.
7. Recién entonces asignar IDs internos, generar un QR por parada física y decidir el lote inicial de instalación según presupuesto y permisos. El número de carteles no recorta el alcance del relevamiento.

## Segunda pasada de relevamiento — paradas candidatas (2026-11-27)

Esta pasada agrega referencias más concretas por intersección. Son **candidatas de escritorio**, no coordenadas listas para instalar carteles. Moovit es una fuente secundaria y sus páginas pueden variar por fecha, sentido y plataforma; antes de crear registros definitivos hay que verificar físicamente cada parada y cotejarla con una fuente oficial.

| Punto candidato sobre Laprida | Líneas que la fuente asocia | Evidencia y cautela |
|---|---|---|
| Laprida y Estados Unidos | 67 y 161 | Moovit ofrece una página específica de la parada con horarios de ambas líneas; última actualización visible 14-11-2026. Es el indicio más concreto de esta pasada. |
| Laprida y Vieytes | 67 y 161 | Moovit la identifica como parada cercana al destino Laprida / Florencio Varela y enumera ambas líneas. Confirmar ubicación exacta del poste y sentido. |
| French y Laprida (parada sobre la esquina, sentido por confirmar) | 67 | Cualbondi tiene una ficha específica para “French y Laprida” con línea 67. |
| Laprida y French (parada del lado opuesto / punto cercano, sentido por confirmar) | 110 y 161 | En la ficha de “French y Laprida”, Cualbondi identifica a 40–80 m puntos “Laprida y French” con servicios 110 y 161. Moovit también lista ambas denominaciones como paradas distintas. No fusionar los puntos ni asignar líneas a ambos sentidos sin inspección. |
| Laprida y Perú | 67 y 161 | Moovit lista esta intersección como parada y asocia las dos líneas al punto. Falta verificación de calle. |
| Laprida y Berutti | 161 y 110 | Moovit publica horarios de sábado para ambas líneas en esta parada. Es una pista nueva: no descartar la 110 sin comprobar físicamente si el punto de ascenso está sobre Laprida y dentro del corredor. |
| Laprida y Colombia | Sin línea asignada con suficiente precisión en el resultado consultado | Moovit la lista como parada próxima a Villa Martelli; falta obtener ficha individual y líneas asociadas. |
| Laprida y Ameghino | 67 y 161 | Moovit publica una ficha individual de la parada con horarios de ambas líneas; última actualización visible 10-11-2026. La 110 aparece solo entre líneas que pasan cerca, no como servicio listado en esa tabla de horarios. |
| Laprida y Franklin | 67 y 161 | Cualbondi identifica una parada específica con ambas líneas y registra puntos cercanos en ambos sentidos. La 110 figura como recorrido cercano que no para allí; no sumarla. Fuente secundaria. |
| Laprida y Paraguay | 67 y 161 | Cualbondi identifica la parada con ambas líneas y dos puntos próximos de ascenso por sentido. Fuente secundaria; verificar si son postes distintos y su ubicación exacta. |

### Líneas: actualización de confianza

- **67:** varias páginas de paradas de Moovit la asocian a intersecciones de Laprida; Bondis-AR describe el recorrido por Laprida en ambos sentidos. La ficha de Bondis-AR dice que no dispone de GPS en vivo en su plataforma, pero eso no prueba la ausencia de feed GPS en todas las fuentes.
- **161:** Moovit la asocia a paradas en Laprida y una tarifa oficial CNRT/Argentina.gob.ar de 2023 identifica el punto F. N. Laprida y Mitre para el recorrido B por Villa Martelli. Es evidencia de recorrido/servicio, no inventario completo de paradas actuales.
- **110:** Moovit muestra horarios para la parada Laprida y Berutti. Mantener como candidata sujeta a verificación, no excluirla solo porque otras paradas de la línea estén en calles cercanas.

### Fuentes nuevas consultadas

1. **Moovit — Laprida y Estados Unidos:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Laprida_Y_Estados_Unidos-Buenos_Aires-site_212559723-1602 (página de parada con horarios 67/161; última actualización visible 14-11-2026).
2. **Moovit — Laprida y Berutti:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Laprida_Y_Berutti-Buenos_Aires-stop_20118801-1602 (horarios publicados para 161 y 110).
3. **Moovit — Laprida / Florencio Varela:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Francisco_Narciso_de_Laprida_Florencio_Varela-Buenos_Aires-site_27232266-1602 (identifica Laprida y Vieytes y asocia 67/161 al punto).
4. **Moovit — Villa Martelli, paradas:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Villa_Martelli-Buenos_Aires-site_25684200-1602 (lista Laprida y Colombia, Laprida y Estados Unidos y líneas de la zona; no todas las líneas listadas pasan por Laprida).
5. **Argentina.gob.ar / CNRT — cuadro tarifario línea 161:** https://www.argentina.gob.ar/sites/default/files/cnrt/L161.pdf (documento de 2023; Recorrido B por Villa Martelli, con referencia a F. N. Laprida y Mitre).
6. **Ministerio de Transporte — KML de recorridos AMBA:** https://datos.transporte.gob.ar/dataset/d67bd5a0-bd6e-4b02-a7ba-a9dd329b0d5e/resource/434c8107-b3ae-46cc-919e-a98b603c1ced/download/lineas_jn_rmba_cnrt.kml. El portal confirma formato KML y fecha de último cambio del recurso 15-06-2022; el dataset registra actualización 12-04-2023. La descarga directa no pudo procesarse en esta sesión, así que el KML todavía no fue inspeccionado.
7. **Ministerio de Transporte — ficha del recurso KML:** https://datos.transporte.gob.ar/dataset/recorridos-de-servicios-de-colectivos-amba/archivo/434c8107-b3ae-46cc-919e-a98b603c1ced (confirma formato y metadatos).
8. **BA Data — Colectivos: paradas:** https://data.buenosaires.gob.ar/dataset/colectivos-paradas. La descripción general dice AMBA, pero las descripciones de los recursos dicen Ciudad de Buenos Aires. No asumir cobertura de Villa Martelli hasta descargar y comprobar coordenadas.
9. **Moovit — Laprida y Ameghino:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Laprida_Y_Ameghino-Buenos_Aires-site_212524883-1602 (horarios de 67 y 161; última actualización visible 10-11-2026).
10. **Moovit — Laprida y French:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Laprida_Y_French-Buenos_Aires-site_212524893-1602 (distingue Laprida y French, con 110/161, de French y Laprida, con 67; confirma que no deben fusionarse).
11. **Argentina.gob.ar — línea 67, cuadro tarifario 2023:** https://www.argentina.gob.ar/sites/default/files/cnrt/L067.pdf (referencia histórica de secciones tarifarias; no contiene el inventario de paradas sobre Laprida).
12. **Municipio de Vicente López — Puntos Seguros:** https://www.vicentelopez.gov.ar/contenido/archivos/2024-05-27-928-archivo.pdf (confirma varias esquinas del corredor como ubicaciones municipales, pero son puntos seguros, no paradas de colectivo).
13. **Municipio de Vicente López — renovación de veredas:** https://www.vicentelopez.gov.ar/gestion/renovacion-de-veredas-por-av-maipu (menciona obras previas en Laprida entre Mitre y Bolivia; referencia geográfica, no de transporte).
10. **Cualbondi — Laprida y Franklin:** https://cualbondi.com/ar/parada/2000782/ (asocia 67 y 161 a la parada; aclara que 110 pasa cerca pero no se detiene allí).
11. **Cualbondi — Laprida y Perú:** https://cualbondi.com/ar/parada/2000790/ (asocia 67 y 161; además identifica Laprida y Paraguay a unos 200 m como otra parada).
12. **Cualbondi — French y Laprida:** https://cualbondi.com/ar/parada/2002389/ (ficha individual con línea 67 y referencias cercanas a puntos Laprida y French con líneas 110 y 161; refuerza que deben tratarse como puntos diferenciados por sentido).
13. **Cualbondi — Laprida y Estados Unidos:** https://cualbondi.com/ar/parada/2000792/ (asocia 67 y 161; muestra Colombia como parada próxima).


## Registro de estado

- [x] Corredor confirmado: toda Francisco Narciso de Laprida, Villa Martelli.
- [x] Regla de producto confirmada: un QR por parada física, compartido por todas las líneas de esa parada.
- [x] Línea 67 identificada en fuente oficial de recorrido.
- [x] Línea 161 identificada en itinerario reproducido como CNRT y fuentes secundarias.
- [x] Detectada limitación de cobertura del catálogo de paradas de BA Data (no asumir que incluye Villa Martelli).
- [x] Incorporada evidencia municipal de puntos de referencia sobre Laprida, correctamente separada de paradas de colectivo.
- [ ] Descargar y revisar localmente el KML nacional de recorridos AMBA (el portal confirma el recurso, pero la descarga no se pudo inspeccionar en esta sesión).
- [ ] Obtener catálogo geográfico oficial de paradas con cobertura de Vicente López (no localizado en las fuentes públicas consultadas; solicitarlo a la autoridad competente).
- [ ] Validar GTFS vigente y calendario de servicios.
- [ ] Confirmar en calle y con fuente maestra cada punto candidato, línea y sentido del corredor.
- [x] Ampliar candidatos de escritorio con Laprida y Franklin, Laprida y Paraguay y los dos puntos de French/Laprida (Cualbondi; evidencia secundaria, pendiente de verificación).
- [ ] Inspección de calle y permisos.
- [ ] Definir lote inicial de carteles.
