# Proyecto Bondi

**Proyecto Bondi** es un producto de movilidad urbana de Tábora. El piloto busca mejorar la experiencia de espera del colectivo mediante carteles QR en paradas, horarios GTFS, datos en tiempo real cuando estén disponibles y reportes comunitarios moderados.

> El nombre público del producto todavía está pendiente. "Parada Viva" fue un nombre provisional del documento inicial y no debe tratarse como marca definitiva.

## Alcance del piloto

- 20 paradas en Villa Martelli, Olivos y Av. Mitre.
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

## Seguridad y privacidad

- No almacenar ubicación continua ni IP para analítica de pasajeros.
- Los identificadores de dispositivo deben ser hashes rotativos/salados y con retención limitada.
- Reportes de seguridad mediante opciones cerradas, sin texto libre.
- No habilitar escrituras directas anónimas sobre tablas.
- Definir políticas RLS específicas para admin, municipio y sponsor antes de construir paneles.

## Estado

Base inicial creada. Todavía no es un sistema listo para producción: faltan las políticas RLS por rol, funciones seguras de ingesta, importador GTFS, pruebas automatizadas y la app web.
