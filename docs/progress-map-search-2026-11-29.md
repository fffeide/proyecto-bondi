

## Sprint 2 — correcciones reales del mapa (2026-11-29)

### Cambios locales aplicados
- Se sustituyó CARTO por el servicio público de teselas Esri World Street Map. La URL de una tesela de prueba respondió HTTP 200 con contenido `image/jpeg` desde el equipo de desarrollo; no se configuró ni se expuso una API key.
- Se agregó la atribución de Esri requerida en el control del mapa.
- Se actualizó CSP para permitir teselas únicamente desde `server.arcgisonline.com`; se quitó la excepción de CARTO.
- Se cambió `Permissions-Policy` de `geolocation=()` a `geolocation=(self)`.
- Se agregó un control dentro del mapa que solicita ubicación solo tras pulsarlo. Muestra punto azul y círculo de precisión; maneja permiso denegado, error y timeout. La ubicación se procesa en el navegador y no se envía ni guarda en el servidor.
- Se amplió `scripts/check-frontend.mjs` para comprobar proveedor de teselas, ausencia de CARTO y presencia de geolocalización iniciada por el usuario.

### Verificación
- `npm test`: PASS completo después de los cambios (worker, validador GTFS, extractor ZIP, frontend/fidelidad y sintaxis).
- Preview local `http://127.0.0.1:8789`: HTTP 200. Cabeceras servidas incluyen CSP con Esri y `Permissions-Policy: geolocation=(self)`.
- `GET /api/stops?q=Laprida`: respuesta válida pero catálogo vacío (`available:false`, `stops:[]`).
- No se probó el permiso real de ubicación desde un teléfono/navegador en esta sesión; debe probarse pulsando el control y aceptando el permiso.

### Bloqueos que siguen vigentes
- No hay paradas verificadas publicadas en Supabase para Laprida.
- No hay GTFS actual validado que cubra Villa Martelli ni geometrías `shapes` publicables.
- No hay posiciones GPS medidas para 67/161; no mostrar llegadas “En vivo”.
- La fuente municipal disponible sigue siendo histórica (2019) y sus 42 filas candidatas no se importaron.
- No se desplegó, publicó, tocó Supabase remoto ni se cambió el diseño base de Claude.

### Próximas prioridades (orden)
1. Conseguir/validar padrón actualizado de paradas y confirmar cada parada física del corredor Laprida.
2. Conseguir GTFS/recorridos vigentes de 67, 161 y cualquier otra línea que efectivamente pase por el corredor; validar geometrías y cobertura.
3. Completar esquema/importador para `calendar`, `calendar_dates`, `frequencies` y `shapes`, luego publicar una importación versionada.
4. Conectar mapa a paradas y recorridos publicados, selección de línea/parada y horarios con procedencia.
5. Investigar GPS como integración separada; habilitar “En vivo” solo tras superar controles de frescura y consistencia.
