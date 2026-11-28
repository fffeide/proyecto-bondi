# Relevamiento piloto — Francisco Narciso de Laprida

Estado: primer relevamiento documental, 2026-11-28. **No es todavía el inventario de instalación.** La lista definitiva sale de cruzar el catálogo geográfico de paradas con recorridos/GTFS vigente y una inspección de calle.

## Delimitación

- Área: toda la calle **Francisco Narciso de Laprida dentro de Villa Martelli, partido de Vicente López**.
- Fuera de alcance: Olivos y otros corredores/avenidas como zonas piloto independientes.
- Unidad de instalación: una señal QR por **parada física**. La página de esa parada lista todas las líneas y sentidos que efectivamente se detienen allí.
- No confundir una línea que cruza Laprida con una línea que tiene una parada sobre Laprida. Solo las paradas ubicadas en el corredor reciben QR.

## Líneas identificadas preliminarmente

| Línea | Evidencia encontrada | Qué falta validar |
|---|---|---|
| 67 | El itinerario publicado por Argentina.gob.ar para la línea 67 describe ambos sentidos por Francisco Narciso de Laprida: desde Av. Bartolomé Mitre hacia Talcahuano y, en el regreso, desde Domingo French por Laprida hacia Av. Mitre. El anexo consultado fue modificado por última vez en 2014. | Recorrido y paradas actuales, ubicación/coordenadas, ramales y cobertura GPS real. |
| 161 | Fuentes de recorrido describen el ramal Villa Martelli por Francisco Narciso de Laprida; Moovit muestra 67 y 161 en la parada Laprida y Ameghino. | Confirmar qué tramo exacto de Laprida recorre, paradas oficiales, sentidos, ramal vigente y horarios. |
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

La misma fuente lista ubicaciones del sentido hacia Villa Martelli, pero la extracción disponible no permite asegurar todavía cuáles quedan sobre Laprida y cuáles corresponden a otras calles del recorrido. No cargarlas como paradas definitivas sin revisar el dataset geográfico.

Moovit también identifica el punto **Laprida y Ameghino** como parada utilizada por 67 y 161, con referencia a Laprida y Brasil como parada cercana. Es evidencia auxiliar, no fuente maestra.

## Fuentes y nivel de confianza

1. **Argentina.gob.ar / CNRT — línea 67 (fuente oficial de recorrido, anexo 2014):** https://www.argentina.gob.ar/sites/default/files/067.pdf  
   Confirma que el itinerario autorizado publicado de la línea 67 circula por Laprida en ambos sentidos, pero el documento es antiguo y no acredita por sí solo el estado operativo actual.
2. **Baqino — recorrido y paradas de línea 67:** https://baqino.com.ar/linea/67/  
   Proporciona ubicaciones de paradas por dirección; usar como pista para cotejar contra el catálogo oficial y la calle.
3. **Bondis-AR — línea 161:** https://bsas.bondisar.com.ar/lineas/161/  
   Describe el recorrido por Laprida; fuente secundaria.
4. **Moovit — Laprida y Ameghino:** https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-Laprida_Y_Ameghino-Buenos_Aires-site_212524883-1602  
   Muestra 67 y 161 asociadas a la parada; fuente secundaria y potencialmente variable.
5. **BA Data — Colectivos: paradas:** https://data.buenosaires.gob.ar/dataset/colectivos-paradas  
   Fuente prioritaria para descargar el catálogo geográfico y construir la lista de puntos; hay que verificar cobertura efectiva en Vicente López porque la descripción del dataset es amplia y algunos recursos pueden estar rotulados como Ciudad de Buenos Aires.

## Procedimiento para cerrar el inventario

1. Descargar el CSV/GeoJSON oficial de **Colectivos: paradas** y comprobar si incluye coordenadas de Villa Martelli. Si no incluye Vicente López, registrar la brecha y buscar el origen oficial AMBA alternativo; no inventar paradas.
2. Obtener un GTFS vigente que cubra Villa Martelli. Cruzar `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt` y calendario para identificar paradas realmente servidas.
3. Dibujar o delimitar la traza completa de Laprida dentro de Villa Martelli y filtrar puntos por proximidad a la calle, con tolerancia documentada. Revisar manualmente falsos positivos de calles paralelas o cruces.
4. Agrupar servicios por parada física. Mantener separados sentidos opuestos cuando sean puntos de ascenso distintos, aunque tengan el mismo nombre de esquina.
5. Hacer inspección de calle: señal existente, poste/refugio, sentido, accesibilidad, coordenadas y permiso necesario.
6. Recién entonces asignar IDs internos, generar un QR por parada física y decidir qué 20 (si el presupuesto limita el primer lote) se instalan primero. El número de carteles no recorta el alcance del relevamiento.

## Registro de estado

- [x] Corredor confirmado: toda Francisco Narciso de Laprida, Villa Martelli.
- [x] Regla de producto confirmada: un QR por parada física, compartido por todas las líneas de esa parada.
- [x] Línea 67 identificada en fuente oficial de recorrido.
- [x] Línea 161 identificada en fuentes secundarias.
- [ ] Descargar y revisar el catálogo geográfico oficial de paradas.
- [ ] Validar GTFS vigente y calendario de servicios.
- [ ] Confirmar cada punto de parada, línea y sentido en el corredor.
- [ ] Inspección de calle y permisos.
- [ ] Definir lote inicial de carteles.
