# ADR-005 · Entornos, workers.dev y previews
**Estado:** Propuesta. Relacionado: SEC-04.

Verificar si `workers_dev` y `preview_urls` están activos y qué versión sirven. Evaluar desactivarlos en producción o protegerlos con Cloudflare Access. Crear staging separado (Worker y proyecto/rama Supabase separados) antes de cambios de producción.

No se modificó la configuración remota ni se desactivaron URLs en este cambio.
