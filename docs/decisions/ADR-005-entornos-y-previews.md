# ADR-005 · Entornos, workers.dev y previews
**Estado:** Implementado — 2026-11-29.

- Producción usa el dominio canónico https://bondi.tabora.ar.
- wrangler.jsonc fija workers_dev: false y preview_urls: false.
- wrangler.preview.jsonc también fija ambas opciones en false; la preview se realiza localmente con Wrangler y no necesita una URL pública.
- El cambio evita que los aliases workers.dev y las URLs de versión/previsualización expongan el mismo Worker por rutas alternativas.
- El dominio personalizado permanece activo; se verificó después del despliegue.
- Las opciones están declaradas explícitamente en ambos archivos para que futuras publicaciones no vuelvan a habilitar los alias por defecto.

Para habilitar un entorno público de prueba en el futuro, crear un Worker separado, sin bindings de producción, con acceso protegido y datos aislados.
