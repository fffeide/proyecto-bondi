# Revisión de proveedores de mapas y geocodificación — 2026-11-29

## Estado actual
- Renderizado: Leaflet 1.9.4.
- Mapa base: Esri World Street Map raster en server.arcgisonline.com.
- Búsqueda: Photon público de Komoot en photon.komoot.io, llamado directamente desde el navegador.
- No se implementó un proxy de geocodificación ni se almacenan consultas de búsqueda en la base de Bondi.

## Esri World Street Map
La atribución del mapa fue corregida según el artículo oficial de Esri (última actualización publicada: 20-07-2026):

> Tiles © Esri — Sources: Esri, DeLorme, HERE, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), MapmyIndia, Tomtom.

Esri distingue entre uso no comercial y comercial. Sus términos para servicios web permiten el uso no comercial a terceros sin cargo, siempre que no se genere ingreso ni se promueva la generación de ingreso; el uso comercial requiere licencia y tarifa aplicable. Dado que Bondi es un producto con intención comercial, no debe asumirse que el servicio gratuito actual cubre el lanzamiento comercial.

**Decisión:** conservarlo solo para prototipo/pruebas mientras se obtiene confirmación/licencia o se selecciona otro proveedor. La licencia del mapa base es un bloqueo previo al lanzamiento comercial.

Fuentes:
- https://www.esri.com/en-us/legal/terms/web-site-service
- https://support.esri.com/en-us/knowledge-base/what-is-the-correct-way-to-cite-an-arcgis-online-basema-000012040

## Photon (geocodificación)
El servidor público de demostración acepta proyectos con un volumen razonable, pero declara que el uso intensivo puede ser limitado o bloqueado y que no ofrece garantías de disponibilidad ni aviso previo de cambios.

Mitigaciones implementadas en frontend:
- Debounce aumentado de 130 ms a 350 ms.
- Mínimo de 3 caracteres antes de consultar.
- Throttle local de 500 ms entre consultas.
- Caché en memoria de hasta 50 consultas por sesión.
- Máximo de 8 resultados por consulta.
- Se conserva AbortController para cancelar búsquedas anteriores.

Estas medidas reducen el tráfico accidental, pero no convierten el servicio demo en un proveedor con SLA. Para crecimiento, evaluar una instancia propia o un proveedor contratado. El usuario y su IP siguen comunicándose directamente con Photon; la política de privacidad lo informa.

Fuente:
- https://github.com/komoot/photon

## Alternativas evaluadas

| Proveedor | Uso comercial | Coste/condición | Observaciones |
|---|---|---|---|
| OpenFreeMap público | Permitido | Gratis, sin API key | Sin SLA; sus términos exigen que quien integre el servicio tenga al menos 18 años. Requiere revisión y aceptación por una persona adulta responsable. |
| MapTiler Flex | Permitido con plan pago | Desde USD 30/mes publicado | Free es solo para testing/no comercial; confirmar cuotas actuales. |
| Stadia Maps Starter | Permitido con plan pago | Desde USD 20/mes publicado | Free no permite uso comercial; confirmar cuotas actuales. |
| Esri ArcGIS Location Platform | Con licencia comercial | Precio según uso/plan | Alternativa oficial de Esri para aplicaciones comerciales. |
| OSMF tile.openstreetmap.org | No es una opción comercial adecuada | Sin SLA, best effort | El servidor comunitario no está destinado a servicios comerciales; puede bloquear uso abusivo. |

Fuentes:
- https://openfreemap.org/
- https://openfreemap.org/tos/
- https://www.maptiler.com/terms/cloud/
- https://www.maptiler.com/cloud/pricing/
- https://stadiamaps.com/terms-of-service/
- https://stadiamaps.com/pricing/
- https://operations.osmfoundation.org/policies/tiles/
- https://osmfoundation.org/wiki/Licence_and_Legal_FAQ

## Decisión pendiente
No se cambió el proveedor de tiles ni se aceptaron términos en nombre de Mariela. Antes de un lanzamiento comercial:
1. Obtener licencia comercial de Esri o elegir proveedor comercialmente permitido.
2. Si se elige OpenFreeMap público, la persona adulta responsable debe revisar y aceptar sus términos (requisito de edad mínima de 18 años para integrar el servicio).
3. Revisar nuevamente la política de privacidad según el proveedor elegido.
