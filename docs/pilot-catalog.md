# Catálogo propio del piloto — Bondi

Actualizado: 2026-11-29

## Decisión de producto

Bondi no necesita esperar un feed GTFS ni una API de una empresa para empezar a construir su inventario. El proyecto puede crear y mantener su propio catálogo mediante carga manual y relevamiento presencial.

El catálogo propio es independiente del importador GTFS. Las tablas **pilot_*** no reemplazan las tablas GTFS originales (route, stop, trip, stop_time): permiten crear líneas, paradas físicas y recorridos curados por el equipo del proyecto.

## Estado remoto verificado

Proyecto Supabase: etuvrowgxkdgwqunerlk.

- Cinco tablas nuevas: pilot_line, pilot_stop, pilot_stop_line, pilot_route_path y pilot_catalog_audit.
- RLS habilitado en las cinco.
- Lectura anónima: solo filas con estado published.
- Escrituras: rol authenticated con política que exige membership.role = admin. No hay permisos de escritura para anon.
- La cuenta administradora existente recibió una membresía admin.
- Historial append-only de INSERT/UPDATE/DELETE en pilot_catalog_audit; el cliente no puede ejecutar directamente la función auditora.
- Restricciones de publicación: una parada marcada field_verified o published requiere coordenadas físicas. Todo registro field_verified o published requiere fecha y notas explícitas de verificación.
- Tres migraciones aplicadas y registradas: 20261129194345_pilot_catalog_admin_model, 20261129195333_pilot_catalog_verification_guards y 20261129201004_pilot_stop_verified_coordinates.

No se publicaron paradas ni recorridos. Los registros de catálogo actuales son de trabajo interno.

## Datos iniciales

Se crearon dos fichas de línea en estado documentary:

| Línea | Ramal | Estado | Evidencia inicial |
|---|---|---|---|
| 67 | A | Documental | Resolución 50/2019; confirma el ramal A en el entorno de Villa Martelli, no todo el trazado actual de Laprida |
| 161 | B | Documental | Anexo oficial del 17-07-2024; describe el Recorrido B por Villa Martelli e incluye Laprida en ida y vuelta |

También se cargaron **37 candidatos históricos** de paradas de la línea 161B desde el padrón municipal de Vicente López publicado en 2019:

- Estado de todos: documentary.
- Procedencia: municipal_historical.
- Conservan coordenadas y nombre de origen.
- Las observaciones guardan el estado municipal original, el nombre modificado cuando existe y el código de sentido original.
- El código municipal 0/1 no se interpreta como ida/vuelta porque la fuente no documenta su semántica.
- No se crearon asociaciones línea-parada a partir de ese código.
- No hay carteles QR, horarios, ETAs ni servicios publicados.

Los 37 puntos son candidatos de inspección, no 37 paradas actuales confirmadas. El padrón es histórico y puede contener ubicaciones movidas o dadas de baja.

Fuente municipal: https://vicentelopez.opendata.junar.com/dataviews/247620/paradas-de-colectivos/

## Modelo

- **pilot_line**: número, ramal, nombre, operador opcional, estado y procedencia.
- **pilot_stop**: una ubicación física, coordenadas, lado de calle, nombre y evidencia.
- **pilot_stop_line**: relación entre parada, línea y sentido (ida/vuelta), con destino y evidencia propios.
- **pilot_route_path**: una geometría GeoJSON LineString por línea/ramal y sentido. Cada dirección se dibuja por separado; nunca se invierte automáticamente el recorrido contrario.
- **pilot_catalog_audit**: eventos append-only con actor, tabla, ID, acción y estado anterior/nuevo.

Estados permitidos: draft, documentary, field_verified, published, archived.

Procedencias: manual, municipal_historical, official_current, operator, field_survey, community.

## Panel de administración

Ruta local de desarrollo: http://127.0.0.1:8791/admin.html (mientras el preview local esté ejecutándose).

Incluye:
- Acceso por Supabase Auth (correo; admite código o enlace según la plantilla configurada).
- Verificación de membresía admin en el Worker y en RLS.
- Alta y edición de paradas, líneas/ramales y asociaciones línea-parada.
- Selección de coordenadas sobre mapa.
- Dibujo por clic de recorridos ida y vuelta.
- Estado, fuente, URL, notas y fecha de verificación.
- Historial de cambios.
- Sesión solo en memoria de la pestaña; logout revoca la sesión.

El panel no usa service_role, no permite altas públicas y no almacena tokens en localStorage/sessionStorage.

## Próximo trabajo

1. Publicar el panel cuando se autorice el deploy.
2. Probar el acceso por correo con la cuenta administradora.
3. Recorrer Laprida y contrastar los 37 candidatos: poste/refugio, coordenada, lado, accesibilidad, estado y líneas observadas.
4. Crear paradas nuevas para la línea 67 solo después de observarlas en campo o tener evidencia documental clara.
5. Asociar líneas y sentidos manualmente; dibujar ida/vuelta como geometrías independientes.
6. Mantener los registros en documentary o field_verified hasta completar evidencia suficiente.
7. Publicar solo los datos revisados; nunca generar ETAs ni “En vivo” a partir del catálogo estático.

## Entorno / publicación

El Worker y los assets del panel están implementados en el workspace local y pasan npm test. El preview local se probó en http://127.0.0.1:8791. Estos cambios todavía no están sincronizados con GitHub ni desplegados a bondi.tabora.ar.
