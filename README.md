# Proyecto Bondi

**Proyecto Bondi** es un producto de movilidad urbana de Tábora. El piloto busca mejorar la experiencia de espera del colectivo mediante carteles QR en paradas, horarios GTFS, datos en tiempo real cuando estén disponibles y reportes comunitarios moderados.

> El nombre público del producto todavía está pendiente. "Parada Viva" fue un nombre provisional del documento inicial y no debe tratarse como marca definitiva.

## Alcance del piloto

- Corredor: **toda la calle Francisco Narciso de Laprida, en Villa Martelli (Vicente López)**. No incluye Olivos ni Av. Mitre como zonas piloto independientes.
- Un QR único por **parada física**. Si varias líneas paran allí, una sola página reúne todas esas líneas y sentidos.
- El número definitivo de carteles sale del relevamiento geográfico de paradas; no se fija de antemano en 20.
- Web/PWA liviana, sin registro para consultar ni reportar.
- Datos GTFS estáticos y tiempo real cuando la fuente lo permita.
- Etiquetado explícito de datos en vivo frente a horarios programados.
- Reportes rápidos de paso y ocupación.
- Un espacio de sponsor por parada.
- Sin app nativa, SUBE ni NFC en la primera etapa.

## Arquitectura inicial

- Supabase Postgres como base de datos.
- GTFS versionado por importación para poder publicar nuevas versiones sin mezclar datos.
- RLS habilitado en todas las tablas.
- Escrituras públicas deshabilitadas por defecto: reportes y escaneos deberán entrar por funciones/servicios controlados con rate limit y validación.
- Los datos privados de sponsors, contratos y gestión no deben exponerse a clientes anónimos.

## Estructura

- `supabase/schema.sql`: snapshot del esquema inicial aplicado en el proyecto Supabase.
- Próximo paso: convertir el snapshot en migraciones versionadas con Supabase CLI y configurar los entornos.
- `docs/pilot-laprida.md`: delimitación geográfica y primer inventario de líneas/paradas, con nivel de evidencia.
- `docs/backlog.md`: backlog maestro que consolida auditoría web (20 requisitos), relevamiento de Laprida, fuentes de datos, seguridad y tareas pendientes.
- `docs/sprint-1-report.md`: cierre verificable del Sprint 1, hallazgos y bloqueos.
- `docs/data-requests.md`: borradores de solicitudes al municipio y a Nación; no enviados.
- `docs/data-sources.md`: fuentes oficiales y estado de validación.
- `docs/gtfs-importer.md`: contrato del importador.
- `docs/cloudflare-deployment.md`: estado y criterios de despliegue en Cloudflare.
- `src/index.js`: primera web responsive de preview, sin datos de transporte inventados.
- `wrangler.jsonc`: configuración de Cloudflare Workers.
- `package.json`: comandos de desarrollo y despliegue.

## Seguridad y privacidad

- No almacenar ubicación continua ni IP para analítica de pasajeros.
- Los identificadores de dispositivo deben ser hashes rotativos/salados y con retención limitada.
- Reportes de seguridad mediante opciones cerradas, sin texto libre.
- No habilitar escrituras directas anónimas sobre tablas.
- Definir políticas RLS específicas para admin, municipio y sponsor antes de construir paneles.

## Estado

Base inicial creada. Ya existe una primera aplicación web de preview en `src/index.js`, servida por el Worker `proyecto-bondi`. No es un servicio operativo ni publica horarios o ubicaciones no verificados. Todavía faltan las políticas RLS por rol, funciones seguras de ingesta, importador GTFS y pruebas automatizadas. El primer trabajo operativo es cerrar el inventario de paradas de Laprida y validar las fuentes reales de recorridos, horarios y posiciones.
