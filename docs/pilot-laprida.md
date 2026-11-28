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
- No se envió ninguna solicitud institucional desde esta sesión.
