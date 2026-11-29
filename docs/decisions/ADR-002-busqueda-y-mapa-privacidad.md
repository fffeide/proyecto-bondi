# ADR-002 · Búsqueda de lugares y mapa base
**Estado:** Propuesta. Relacionado: SEC-11.

Photon recibe el texto buscado y la IP del visitante; el proveedor de teselas también recibe solicitudes de la zona visible. Antes del piloto hay que revisar y documentar los términos de Photon/Komoot y Esri.

Opciones a evaluar:
- Proxy propio `/api/places` con rate limit, caché y bounding box limitado a Buenos Aires.
- Proveedor con plan/contrato o proveedor autorizado de teselas.

Actualizar la política de privacidad según la arquitectura que finalmente se implemente. No se ha cambiado el proveedor ni creado el proxy.
