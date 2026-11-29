# ADR-001 · CSP estricta y dependencias externas
**Estado:** Parcialmente aplicado (2026-11-29). Relacionado: SEC-01, SEC-03.

**Contexto:** el frontend carga Leaflet desde jsDelivr y fuentes desde Google Fonts. La CSP anterior permitía todo el host jsDelivr.

**Propuesta:**
1. Ahora: autorizar rutas exactas de Leaflet 1.9.4 y exigir SRI en JS y CSS.
2. Sprint posterior: autoalojar Leaflet en `public/vendor/` y quitar jsDelivr.
3. Cuando se permita modificar el CSS/HTML original: autoalojar fuentes OFL, quitar Google Fonts y migrar atributos `style` a clases para retirar `style-src-attr 'unsafe-inline'`.

**Consecuencia:** menos dependencia externa y superficie CSP más acotada; se asume mantener manualmente la versión de Leaflet.
