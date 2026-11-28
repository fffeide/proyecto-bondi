# Backlog maestro — Proyecto Bondi

Última actualización: 2026-11-27

Este backlog consolida el alcance funcional del proyecto, el trabajo de datos y arquitectura ya iniciado, y la auditoría de calidad/legal/SEO solicitada. Es un plan de trabajo, no una certificación de cumplimiento.

## Reglas de ejecución

- No inventar datos personales, fiscales, domicilio, titularidad, teléfonos, horarios ni datos comerciales.
- No cambiar el diseño visual existente como parte de la auditoría salvo pedido expreso.
- No publicar ni desplegar cambios de la web sin autorización expresa del usuario.
- Separar lo verificado, lo pendiente de inspección y lo bloqueado por información del titular.
- No habilitar analítica, píxeles ni cookies no esenciales antes del consentimiento.
- No habilitar escrituras públicas directas en tablas sensibles; usar endpoints/funciones controladas y límites de abuso.
- La revisión legal final debe hacerla un abogado o gestoría antes de publicar.

## P0 — Identidad legal, privacidad y seguridad de la web (auditoría 1–4)

> Estado inicial: pendiente de inspección de la web concreta. El dominio/URL todavía no fue proporcionado en esta conversación. No redactar avisos definitivos ni tocar producción hasta identificar el sitio y obtener los datos reales.

| ID | Tarea | Criterio de aceptación | Bloqueo / dependencia | Estado |
|---|---|---|---|---|
| WEB-01 | Identificar URL, dominio y páginas reales del sitio | URL de producción y entorno de pruebas identificados; inventario de rutas | Usuario debe proporcionar la URL | Bloqueado |
| WEB-02 | Aviso legal con datos reales del titular | Titular, identificación fiscal si corresponde, domicilio y contacto verificados; texto coherente con jurisdicción y actividad | Datos aportados/confirmados por titular; revisión profesional | Bloqueado |
| WEB-03 | Política de privacidad fiel al tratamiento real | Inventario de datos, finalidades, base jurídica, destinatarios/proveedores, retención, derechos y contacto; coincide con código y servicios activos | Inspección técnica + datos del responsable; revisión profesional | Pendiente |
| WEB-04 | HTTPS y dirección canónica única | Certificado válido; HTTP redirige a HTTPS; host canónico único (www o apex) y redirecciones sin bucles; recursos sin mixed content | URL y control del dominio/hosting | Pendiente |
| WEB-05 | Consentimiento de cookies/tecnologías | Antes del consentimiento no se cargan analítica, píxeles ni tecnologías no esenciales; rechazo tan accesible como aceptación; retirar/cambiar consentimiento | Inventario de scripts, tags y almacenamiento del sitio | Pendiente |

### Datos que hay que pedir antes de redactar el aviso legal
- Nombre/razón social del titular legal (sin inferirlo del nombre de marca).
- Identificación fiscal aplicable, solo si corresponde y el titular decide aportarla.
- Domicilio legal o profesional que deba publicarse según asesoramiento.
- Email u otro canal de contacto legal.
- País/jurisdicción y, si corresponde, datos registrales.
- Confirmación de quién será el titular si el responsable del proyecto es menor de edad: debe intervenir el adulto/entidad que legalmente corresponda.

No copiar datos de perfiles, repositorios, cuentas o conversaciones como si fueran datos legales confirmados.

## P1 — SEO técnico, identidad y presencia pública (auditoría 5–9)

| ID | Tarea | Criterio de aceptación | Estado |
|---|---|---|---|
| WEB-06 | Title y meta description por página | Cada ruta indexable tiene título y descripción únicos, útiles y no duplicados | Sin verificar |
| WEB-07 | Datos estructurados schema.org | Tipo correcto para la entidad real; solo datos verificables. No declarar un negocio local ficticio si el sitio es un servicio/plataforma | Pendiente de definir entidad |
| WEB-08 | sitemap.xml y robots.txt | Sitemap enumera solo URLs canónicas indexables; robots no bloquea recursos necesarios ni páginas que deban indexarse | Sin verificar |
| WEB-09 | Consistencia NAP y horarios con Google Business Profile | Nombre, dirección, teléfono y horarios coinciden exactamente con la ficha vigente; si no existe ficha o el servicio no tiene local abierto al público, documentar “no aplica” | Requiere URL y ficha Google |
| WEB-10 | Favicon derivado del logo | Favicon legible en tamaños habituales, formatos adecuados y metadatos correctos; respetar logo oficial | Requiere logo fuente |

## P2 — Accesibilidad, medios y rendimiento (auditoría 10–14)

| ID | Tarea | Criterio de aceptación | Estado |
|---|---|---|---|
| WEB-11 | Texto alternativo de imágenes | Todas las imágenes informativas tienen alt descriptivo; decorativas usan alt vacío; evitar alt redundante | Sin verificar |
| WEB-12 | Optimización de imágenes | Formato moderno (WebP/AVIF cuando proceda), dimensiones adaptativas y objetivo <200 KB por imagen sin degradación perceptible; excepciones documentadas | Sin verificar |
| WEB-13 | Rendimiento móvil | Lighthouse/PageSpeed móvil >90 como objetivo, con medición reproducible; priorizar Core Web Vitals y no falsear resultados | Sin medir |
| WEB-14 | Contraste y accesibilidad | Contraste WCAG AA para texto normal y componentes; foco visible, estados y controles perceptibles | Sin auditar |
| WEB-15 | Diseño responsive a 375 px | Sin scroll horizontal accidental, textos legibles, controles utilizables y contenido sin solapamientos en viewport de 375 px | Sin probar |

## P3 — Robustez, formularios y conversión (auditoría 15–20)

| ID | Tarea | Criterio de aceptación | Estado |
|---|---|---|---|
| WEB-16 | Página 404 propia | Respuesta HTTP 404 real, identidad visual existente y navegación útil de regreso | Sin verificar |
| WEB-17 | Enlaces rotos | Rastreo interno y externo; corregir enlaces 4xx/5xx y redirecciones innecesarias; documentar excepciones externas | Sin verificar |
| WEB-18 | Protección antispam sin CAPTCHA | Honeypot/validación temporal/rate limit y controles de servidor; Turnstile solo si se acepta un desafío no interactivo y se valida en servidor; no confiar en controles cliente | Sin verificar |
| WEB-19 | Botón de WhatsApp visible | CTA visible y funcional, con enlace al número oficial confirmado; no inventar teléfono | Requiere número confirmado y validar pertinencia |
| WEB-20 | Analítica respetuosa con consentimiento | No inicializar analítica hasta consentimiento; respetar rechazo y revocación; minimizar datos y retención | Depende de WEB-05 y proveedor elegido |
| WEB-21 | Un botón principal por página | Una acción primaria visual por página; acciones secundarias con jerarquía menor; validar contra objetivo de cada ruta | Sin auditar |

## P4 — Producto y datos del piloto Laprida (trabajo previo)

### Alcance confirmado
- Corredor: toda Francisco Narciso de Laprida dentro de Villa Martelli, partido de Vicente López.
- No ampliar el piloto a Olivos ni a Av. Mitre como zonas independientes.
- Un QR por parada física. Una sola página de parada reúne todas las líneas y sentidos que efectivamente paran allí.
- No confundir una línea que cruza Laprida con una parada ubicada sobre Laprida.
- El número de carteles se decide después del relevamiento; no limitar el inventario de estudio a 20.
- Web/PWA liviana, consulta y reporte sin registro, GTFS y tiempo real solo cuando las fuentes lo permitan.
- Etiquetar claramente “En vivo”, “Horario programado”, “Frecuencia estimada” y “Reporte de pasajeros” según el origen real.
- No app nativa, integración SUBE ni NFC en el primer alcance.
- El nombre público del producto sigue pendiente; “Parada Viva” fue provisional y no es marca aprobada.

### Backlog de datos y operación

| ID | Tarea | Criterio de aceptación | Estado |
|---|---|---|---|
| DATA-01 | Descargar y revisar KML nacional de recorridos AMBA | Guardar fuente, fecha, licencia y checksum; identificar geometrías que recorren Laprida sin tratarlas como paradas | En curso: recurso identificado; descarga/inspección pendiente |
| DATA-02 | Conseguir catálogo geográfico de paradas con cobertura comprobada de Vicente López | Verificar cobertura geográfica real; no usar BA Data “Colectivos: paradas” como fuente maestra hasta demostrar cobertura de Villa Martelli | Pendiente |
| DATA-03 | Obtener GTFS vigente y comprobar calendario | Validar cobertura, fecha de actualización, rutas, trips, stop_times, calendar/calendar_dates y frequencies | Pendiente |
| DATA-04 | Delimitar traza completa de Laprida y filtrar candidatos | Método espacial y tolerancia documentados; revisar falsos positivos manualmente | Pendiente |
| DATA-05 | Inventariar paradas físicas y sentidos | Cada punto confirmado en calle, coordenadas, líneas/ramales y sentido; sentidos opuestos separados si son puntos distintos | En curso: candidatos Laprida/Estados Unidos, Vieytes, French, Perú, Berutti y Colombia; falta verificación |
| DATA-06 | Verificar cobertura de tiempo real por línea | Fuente y frescura comprobadas; no presentar como “En vivo” datos ausentes o antiguos | Pendiente |
| DATA-07 | Inspección de calle y permisos | Estado de poste/refugio, accesibilidad, seguridad, permiso y responsable de instalación por parada | Pendiente |
| DATA-08 | Definir lote inicial de carteles | Selección basada en evidencia, viabilidad y presupuesto; QR único por parada física | Pendiente |
| DATA-09 | Generar identificadores y QR | IDs estables, QR probados, destino HTTPS canónico y página que agrupe todos los servicios de esa parada | Pendiente |

### Fuentes de datos y limitaciones ya detectadas
- GCBA documenta feeds GTFS, GTFS Frequency, posiciones de vehículos y alertas; la documentación no garantiza por sí sola disponibilidad operativa ni cobertura de Vicente López.
- El recurso tradicional de Colectivos: GTFS mantiene advertencias de revisión/suspensión; no asumir que está actualizado.
- Colectivos: GTFS Frequency ofrece intervalos, no horarios exactos por parada.
- La vista previa de BA Data “Colectivos: paradas” observada muestra campos de CABA; no se ha probado que incluya Villa Martelli.
- El KML nacional AMBA consultado es útil para geometrías, pero la actualización publicada es antigua y no sustituye un GTFS vigente ni un inventario de paradas.
- Las líneas 67 y 161 son candidatas identificadas en evidencia histórica/secundaria; sus recorridos, paradas y operación actuales deben validarse antes de incorporarlas como definitivas.
- La línea 110 no se incluye como servicio sobre Laprida hasta confirmar una parada física en el corredor.

## P5 — Backend, seguridad y preparación técnica (trabajo previo)

| ID | Tarea | Criterio de aceptación | Estado |
|---|---|---|---|
| TECH-01 | Recuperar cadena de migraciones local | Supabase CLI/Docker disponibles; comparar migraciones locales con historial remoto; no reconstruir SQL perdido por suposición | Pendiente |
| TECH-02 | Mantener grants de mínimo privilegio | Revalidar grants tras cada migración; anon/authenticated sin INSERT/DELETE/TRUNCATE/REFERENCES/TRIGGER; perfil con permisos mínimos | Baseline aplicado |
| TECH-03 | Diseñar políticas RLS por rol | Políticas específicas para admin, municipio y sponsor; no abrir tablas sensibles para silenciar advisors | Pendiente |
| TECH-04 | Crear ingesta controlada de reportes | Validación servidor, rate limit, deduplicación, moderación y límites por dispositivo; sin escritura anónima directa a tablas | Pendiente |
| TECH-05 | Crear registro de escaneos con privacidad | Minimización, hash rotativo/salado, retención definida y sin IP ni ubicación continua | Pendiente |
| TECH-06 | Implementar importador GTFS server-side | ZIP seguro, validación de esquema/relaciones/calendario, checksum, import versionado y publicación transaccional | Pendiente |
| TECH-07 | Pruebas de seguridad y calidad | Tests de RLS, permisos, importador, reportes, abuso, privacidad y regresiones | Pendiente |
| TECH-08 | Entornos y despliegue controlado | Separar desarrollo/preview/producción; secretos fuera del repo; despliegue solo tras autorización | Pendiente |
| TECH-09 | Corregir destino y comando de despliegue Cloudflare | Confirmar repositorio de frontend/Worker; definir comando según el tipo real de proyecto (Pages, Worker o Worker con assets); build reproducible y dry-run satisfactorio | Bloqueado: el repo actual solo contiene documentación, esquema Supabase y tipos; no contiene app, package.json ni wrangler config |

## Orden de ejecución propuesto

1. Obtener URL del sitio y definir exactamente qué web/rutas entran en la auditoría.
2. Recopilar datos reales del titular y mapear el tratamiento de datos y proveedores.
3. Resolver WEB-02, WEB-03, WEB-04 y WEB-05 (legal, privacidad, HTTPS y consentimiento) sin publicar.
4. Continuar con SEO, accesibilidad, rendimiento y robustez (WEB-06 a WEB-21).
5. En paralelo, avanzar el inventario geográfico y la validación de datos de Laprida (DATA-01 a DATA-09).
6. Completar seguridad, importador y pruebas antes de producción (TECH-01 a TECH-08).

## Tareas manuales del usuario / dependencias externas

- Proporcionar la URL exacta del sitio que se auditará y confirmar si es la web pública de Proyecto Bondi.
- Confirmar titular legal y facilitar solo los datos que deban publicarse, con participación del adulto/entidad legalmente responsable cuando corresponda.
- Confirmar canal de contacto legal y datos comerciales públicos, si existen.
- Facilitar URL o acceso a la ficha de Google Business Profile si realmente corresponde a un negocio con ubicación/horario.
- Facilitar el logo original para favicon.
- Gestionar permisos municipales/propietarios para instalar carteles.
- Revisar textos legales con abogado o gestoría antes de publicarlos.
- Dar autorización explícita antes de cualquier despliegue/publicación.

## Registro de cambios del backlog

- 2026-11-27: consolidado el alcance completo de Laprida, regla de QR único por parada física, investigación de líneas/fuentes, preparación de datos y seguridad, y los 20 requisitos de auditoría web (separados en WEB-01 a WEB-21 porque HTTPS, cookies, analítica y accesibilidad requieren tareas técnicas distinguibles).
- 2026-11-28: agregado TECH-09 tras revisar el log de Cloudflare. El comando `npx wrangler deploy` falla porque no encuentra una carpeta de assets estáticos; la inspección del repo `fffeide/proyecto-bondi` confirma que la raíz solo contiene documentación, Supabase y tipos, sin frontend, `package.json` ni configuración Wrangler. No se modifica configuración ni se reintenta el deploy hasta identificar el repositorio/app y el tipo de proyecto Cloudflare.
