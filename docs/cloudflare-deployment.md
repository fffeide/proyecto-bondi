# Cloudflare — preparación del primer deploy

Fecha de verificación: 2026-11-28

## Primera preview publicada

**Estado: preview desplegada**

- URL: https://proyecto-bondi.fedeeeloiss.workers.dev/
- Worker: `proyecto-bondi`.
- Deploy de Cloudflare confirmado por API: versión `0899e123-bba0-46fe-b727-f8f18b7b8bd3`, 100% del tráfico asignado.
- `workers.dev` y Preview URLs: habilitados.
- Ruta de salud incluida: `/health` devuelve estado de preview y `data_status: not_operational`.
- El código está versionado en `src/index.js`; configuración local en `wrangler.jsonc`.
- Este primer deploy fue subido por API de Cloudflare desde el contenido versionado en GitHub. **No significa que el auto-deploy GitHub→Cloudflare esté configurado**; eso queda por resolver.
- No se pudo hacer una comprobación HTTP externa desde el entorno de esta sesión por una limitación de resolución DNS. Cloudflare confirma la versión activa, pero conviene abrir la URL en un navegador y revisar la vista en el dispositivo.


## Rediseño Ya Viene — 2026-11-28

- Se integró el frontend mobile-first en `src/index.js` y se desplegó una nueva versión del Worker.
- Versión activa anterior: `2824febc-1326-4fa1-a181-39b78fb4809e`. Sustituida el 2026-11-28 por la versión `a80b2776-668e-4250-8467-23ddd085178c`, deployment `cef1a1a4-9c10-468e-8d36-53eb6feadaa8`, 100% del tráfico.
- La interfaz no consulta APIs externas, no carga Google Fonts/Maps, no solicita geolocalización y no usa analítica.
- Se eliminaron los datos operativos simulados, ETA decreciente, rutas/destinos ficticios, promociones, descuentos y autenticación de demostración.
- Se mantienen 67 y 161 como líneas candidatas, no confirmadas para una parada física concreta. No hay horarios ni GPS validados.
- La URL pública sigue siendo una preview no operativa. No se pudo verificar HTTP desde este entorno por un fallo de resolución DNS; Cloudflare sí confirma el upload y la versión asignada al 100%.

## Estado comprobado

- Cuenta Cloudflare autenticada y Worker existente: `proyecto-bondi`.
- El placeholder `Hello world` fue reemplazado por la primera web responsive de preview, servida desde `src/index.js`.
- El Worker no tiene bindings configurados.
- El subdominio `workers.dev` está habilitado y la preview tiene URL pública.
- La consulta de configuración de Workers Builds para el Worker no encontró una configuración asociada (HTTP 404 / recurso no encontrado).
- El repositorio `fffeide/proyecto-bondi`, rama `main`, contiene documentación, esquema Supabase y tipos; no contiene frontend, `package.json`, salida de build ni configuración de despliegue.
- El intento anterior de `npx wrangler deploy` falló porque no había una carpeta de assets estáticos que publicar.

**Conclusión:** ya existe una primera aplicación web y está publicada como preview. Todavía no es producción ni un sistema de transporte operativo.

## Decisión técnica

Para el primer sitio se utilizará **Cloudflare Workers + Workers Static Assets**, que es el camino recomendado por Cloudflare para sitios estáticos, SPA y aplicaciones web nuevas.

El despliegue tendrá dos etapas:

1. **Preview visible:** primera versión propia creada e integrada en GitHub y desplegada en `workers.dev`. Se priorizó una web liviana y honesta sobre una exportación no disponible de MotionSites.
2. **Producción:** solo después de revisar la preview, configurar el dominio canónico/HTTPS, variables y secretos necesarios, controles de seguridad, páginas de error y pruebas de funcionamiento.

No se debe inventar una URL, ni declarar que GitHub auto-deploy está configurado hasta comprobar la configuración de Workers Builds de este Worker. Una conexión de GitHub a nivel de cuenta/dashboard no demuestra por sí sola que este script tenga un pipeline activo.

## Bloqueo actual

MotionSites Studio MCP no estuvo disponible como herramienta invocable. Ante la instrucción del usuario de que el asistente construya el frontend, se creó una primera versión propia en HTML/CSS/Worker, sin afirmar que fue construida con MotionSites. El diseño puede evolucionar después.

## Criterios de aceptación del primer preview

- [ ] Frontend real integrado en el repositorio.
- [ ] Build reproducible desde un checkout limpio.
- [ ] Configuración de Workers Static Assets basada en el directorio de salida real del build.
- [ ] Secretos fuera de GitHub y del bundle del navegador.
- [x] Preview publicada y deployment activo en Cloudflare (falta verificación visual desde navegador del usuario).
- [ ] Comprobación HTTP, rutas, assets, 404 y vista móvil.
- [ ] El sitio identifica claramente que es una preview y no un servicio operativo con datos de transporte verificados.
- [ ] Producción y dominio definitivo permanecen separados de la preview.

## Autorización y límites

El usuario pidió expresamente que el asistente construya la web y publique el deploy para poder verlo. Se publicó una **preview**. Esto no autoriza inventar datos de transporte, instalar carteles ni declarar producción/operación pública.


## Registro de cambios

- 2026-11-28: primera web responsive propia integrada en `src/index.js`; Worker actualizado y deploy confirmado por API. Preview `https://proyecto-bondi.fedeeeloiss.workers.dev/`. Versión vigente `2824febc-1326-4fa1-a181-39b78fb4809e`, 100% del tráfico. Se habilitaron `workers.dev` y Preview URLs. Auto-deploy desde GitHub aún no configurado ni verificado.


- 2026-11-28: rediseño de Ya Viene integrado y desplegado. Nueva versión `e157e213-e08c-42ed-9bd8-31914ce6e35d` (deployment `50be8b92-d235-4ca2-9f6f-003c51394866`). Home mapa-first con buscador y panel inferior; ejemplos rotulados como datos de muestra. Sin Google Maps/Fonts, APIs de terceros, geolocalización ni analítica. Login visual presente, autenticación real aún no conectada. La preview no se verificó visualmente desde esta sesión.


- 2026-11-28: versión 20 `a80b2776-668e-4250-8467-23ddd085178c` desplegada al 100%, deployment `cef1a1a4-9c10-468e-8d36-53eb6feadaa8`. Incluye detalle de parada ilustrativo y resultados de búsqueda activables.


- 2026-11-28: iteración de demo desplegada. Versión 28 0d01b0c8-b607-4621-8862-061a84d21cbb, deployment d658f83a-f9eb-4f28-b76d-e1a9e951aee0, 100%. Incluye tarjeta animada de colectivo de prueba con estados de llegada, parada/distancia de demo, beneficio ficticio DEMO10 y geolocalización real solo bajo permiso. Se corrigieron errores JS y validación OTP; la sesión Supabase ahora tiene refresh token en cookie HttpOnly. No se pudo verificar HTTP/visual desde las herramientas; revisar en navegador. OTP SMTP y datos reales siguen sin validar.


- 2026-11-28: rollback solicitado por el usuario. Worker restaurado a versión 20 (a80b2776-668e-4250-8467-23ddd085178c), deployment ccbdbc58-76e3-4163-b95b-f0e69eef3c14, 100%. src/index.js restaurado en main desde commit 5d6b07557c9648951c0e1d6658209c6b4f58fd5e mediante commit 2bb59c87af93d2db17b40bf066f41973042006a9. La iteración 28 queda rechazada; no reutilizar su demo de ubicación, ETA, cupón ni auth.
