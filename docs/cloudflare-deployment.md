# Cloudflare — preparación del primer deploy

Fecha de verificación: 2026-11-28

## Estado comprobado

- Cuenta Cloudflare autenticada y Worker existente: `proyecto-bondi`.
- El código actualmente publicado en el Worker es únicamente un placeholder que responde `Hello world`.
- El Worker no tiene bindings configurados.
- El subdominio `workers.dev` está desactivado para este Worker; por eso no hay una URL pública de preview que mostrar.
- La consulta de configuración de Workers Builds para el Worker no encontró una configuración asociada (HTTP 404 / recurso no encontrado).
- El repositorio `fffeide/proyecto-bondi`, rama `main`, contiene documentación, esquema Supabase y tipos; no contiene frontend, `package.json`, salida de build ni configuración de despliegue.
- El intento anterior de `npx wrangler deploy` falló porque no había una carpeta de assets estáticos que publicar.

**Conclusión:** no hay todavía una aplicación web que Cloudflare pueda desplegar. Habilitar `workers.dev` ahora solo expondría el placeholder; no se hace.

## Decisión técnica

Para el primer sitio se utilizará **Cloudflare Workers + Workers Static Assets**, que es el camino recomendado por Cloudflare para sitios estáticos, SPA y aplicaciones web nuevas.

El despliegue tendrá dos etapas:

1. **Preview visible:** integrar el frontend real exportado desde MotionSites Studio, validar build, habilitar `workers.dev` y publicar una versión de preview identificada como no productiva.
2. **Producción:** solo después de revisar la preview, configurar el dominio canónico/HTTPS, variables y secretos necesarios, controles de seguridad, páginas de error y pruebas de funcionamiento.

No se debe inventar una URL, ni declarar que GitHub auto-deploy está configurado hasta comprobar la configuración de Workers Builds de este Worker. Una conexión de GitHub a nivel de cuenta/dashboard no demuestra por sí sola que este script tenga un pipeline activo.

## Bloqueo actual

MotionSites Studio MCP no está disponible como herramienta invocable en esta sesión. Para respetar la decisión previa del proyecto, no se reemplaza silenciosamente por otro constructor. Se necesita el código exportado de MotionSites (o que la integración de MotionSites esté disponible) para incorporarlo al repositorio.

## Criterios de aceptación del primer preview

- [ ] Frontend real integrado en el repositorio.
- [ ] Build reproducible desde un checkout limpio.
- [ ] Configuración de Workers Static Assets basada en el directorio de salida real del build.
- [ ] Secretos fuera de GitHub y del bundle del navegador.
- [ ] Preview publicada en una URL verificable de Cloudflare.
- [ ] Comprobación HTTP, rutas, assets, 404 y vista móvil.
- [ ] El sitio identifica claramente que es una preview y no un servicio operativo con datos de transporte verificados.
- [ ] Producción y dominio definitivo permanecen separados de la preview.

## Autorización y límites

El usuario pidió expresamente avanzar para poder ver el deploy en Cloudflare. Esto autoriza preparar y publicar la **primera preview** una vez que exista el frontend real. No autoriza inventar datos de transporte, instalar carteles ni declarar producción/operación pública.
