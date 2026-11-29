# Integración fiel del frontend Claude — 2026-11-28

## Fuente visual
El archivo frontend/reference/bondi-frontend-original.zip es la fuente original. Se extrajo bondi/index.html, bondi/styles.css y bondi/app.js.

## Invariantes visuales
- public/index.html es byte-identical al HTML de Claude.
- public/styles.css es byte-identical al CSS de Claude.
- Tipografías originales Barlow Condensed y DM Sans.
- Se conservan las cuatro secciones Inicio, Beneficios, Actividad y Cuenta.
- Se conservan los ejemplos de parada, líneas, ETA demo, comercios, cupones, ranking, puntos y pantallas.
- No se cambian textos, clases, tamaños, colores, espaciados, iconos, orden ni componentes.

SHA-256:
- index.html: 389AE49F1C92C92D762E13E53F252B6299BE107D31B6E703E97D1EF338AB5F7D
- styles.css: E0406B50AD58046EF7C9FE4362D00C888B622A490AD4C497C1BE48C99527DDFA
- app.js original: F12571CC93D4B993C049057C6C1DCC48A32B974B0EC10A5EC441C95AB467923D

## Adaptación funcional sin rediseño
- Se mantiene todo el JavaScript de Claude, incluidos sus datos de ejemplo y sus interacciones.
- Única adaptación actual en public/app.js: al buscar un destino, primero consulta GET /api/stops?q=...; si el backend devuelve una parada publicada y con coordenadas válidas, abre el mismo panel de detalle usando esos datos. Si no hay datos o el API falla, se conserva el comportamiento demo original.
- El Worker mantiene su contrato GET /api/stops.
- CSP permite únicamente las fuentes tipográficas ya referenciadas por el HTML original y los atributos inline de estilo que el propio JS de Claude utiliza. No se agregaron scripts de terceros.
- No se tocaron tablas, migraciones, RLS ni datos de Supabase.

## Pendiente
El backend actual solo ofrece lectura de paradas. No existen todavía contratos completos para ETAs/GPS, campañas reales, puntos/actividad ni autenticación en el Worker. Los ejemplos originales se conservan como demo y no se deben confundir con datos reales.
