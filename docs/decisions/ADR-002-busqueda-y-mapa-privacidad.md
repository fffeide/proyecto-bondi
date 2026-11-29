# ADR-002 · Búsqueda de lugares y mapa base
**Estado:** Revisión completada; decisión de proveedor pendiente — 2026-11-29.

- Photon se usa directamente desde el navegador para búsqueda. El demo público permite uso razonable, pero puede limitar/bloquear tráfico intensivo y no ofrece SLA. Frontend mitigado con debounce 350 ms, mínimo 3 caracteres, throttle 500 ms, caché en memoria de 50 consultas y máximo 8 resultados.
- Esri World Street Map sigue siendo el mapa base actual. Se corrigió la atribución oficial. Los términos gratuitos de Esri son para uso no comercial; un producto que promueve ingresos necesita confirmar licencia comercial o cambiar de proveedor antes de lanzarse comercialmente.
- OpenFreeMap permite uso comercial y no requiere API key, pero no ofrece SLA y sus términos exigen que quien integre el servicio tenga al menos 18 años. Requiere revisión/aceptación de una persona adulta responsable.
- MapTiler Flex y Stadia Starter son alternativas pagas con uso comercial permitido; confirmar precios y cuotas antes de contratar.
- No se usará el servidor comunitario tile.openstreetmap.org como sustituto comercial.

No se implementó proxy ni se cambió el proveedor. Mantener la política de privacidad alineada con el proveedor vigente y actualizarla al cambiarlo.

Detalle y fuentes: [map-provider-review-2026-11-29.md](../map-provider-review-2026-11-29.md).
