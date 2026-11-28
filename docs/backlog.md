# Backlog maestro — Proyecto Bondi

Última actualización: 2026-11-27

Este documento es el backlog vivo del proyecto. Consolida el PRD original, las decisiones posteriores, el trabajo ya aplicado en GitHub/Supabase, el relevamiento de Laprida y los bloqueos reales de infraestructura. El PRD inicial es referencia de alcance y formato; no reemplaza ni revierte decisiones posteriores.

## Convenciones

- **Prioridad:** **P0** imprescindible para el MVP/seguridad; **P1** importante; **P2** después del piloto.
- **Esfuerzo:** S = 1–2 días; M = 3–5 días; L = 1–2 semanas.
- **Sprint:** ciclos de 2 semanas. Las tareas bloqueadas pueden moverse sin cambiar su prioridad.
- **Estado:** Hecho = verificado/aplicado; En curso = trabajo iniciado con salida parcial; Pendiente = no implementado; Bloqueado = depende de datos, acceso, tercero o decisión externa.
- No se considera implementado algo por estar documentado. No publicar ni desplegar sin autorización expresa.

## Decisiones vigentes (no reabrir salvo nueva instrucción)

- Nombre interno: **Proyecto Bondi**. “Parada Viva” fue provisional; el nombre público sigue pendiente.
- Es el único producto que llevará públicamente la firma **by Tábora**.
- Piloto: toda la calle **Francisco Narciso de Laprida dentro de Villa Martelli, Vicente López**. No incluir Olivos ni Av. Mitre como zonas piloto independientes.
- Unidad de instalación: un QR único por **parada física**. Una página reúne las líneas y sentidos que realmente paran en ese punto; sentidos opuestos pueden ser paradas físicas distintas.
- El número final de carteles se decide tras el relevamiento; no asumir que serán 20.
- Web/PWA liviana; consultar y reportar sin registro. No app nativa, SUBE ni NFC en el MVP.
- Datos con procedencia explícita: **En vivo** solo con posición vehicular reciente; **Horario programado** para horarios GTFS; **Frecuencia estimada** para GTFS-Frequency; **Reporte de pasajeros** para aportes comunitarios.
- No simular precisión cuando falte GPS/GTFS vigente. Mantener visible la hora/frescura de los datos.
- No almacenar IP ni ubicación continua. Hash de dispositivo rotativo/salado con retención limitada. Reportes de seguridad con opciones cerradas, sin texto libre.
- No habilitar escrituras públicas directas en tablas sensibles. Ingesta mediante funciones/servicios de servidor con validación y rate limit.
- No instalar carteles sin permiso del municipio o responsable del soporte.
- No publicar/desplegar sin autorización explícita.

## Estado ejecutivo

| Área | Estado real | Qué significa |
|---|---|---|
| Repositorio GitHub | Hecho | Existe `fffeide/proyecto-bondi`; contiene documentación, esquema y tipos, pero todavía no una aplicación web. |
| Supabase | Hecho — base inicial | Proyecto `etuvrowgxkdgwqunerlk`, región `sa-east-1`, estado saludable. Esquema inicial de 15 tablas y RLS habilitado. |
| Privilegios API | Hecho — baseline | Migración de mínimo privilegio aplicada y verificada; escrituras públicas directas no concedidas. |
| Políticas RLS por rol | Pendiente | No abrir tablas privadas hasta definir y probar pertenencia sponsor/municipio/admin. |
| Datos de transporte Laprida | En curso | Corredor delimitado y candidatos documentados; faltan fuentes actuales verificadas, coordenadas y relevamiento de calle. |
| Importador GTFS | Diseño documentado | Contrato inicial escrito; todavía no hay feed real validado ni datos importados. |
| Frontend | Bloqueado / no iniciado | No existe frontend en el repo. El HTML entregado es PRD/especificación, no código. MotionSites MCP no está disponible en esta sesión. |
| Cloudflare | Bloqueado para despliegue | Worker `proyecto-bondi` existe como placeholder “Hello world”; no hay configuración Workers Builds asociada detectada ni app desplegable en el repo. No modificar ni desplegar hasta resolverlo. |
| Legal y permisos | Pendiente / externo | Faltan titular legal adulto/entidad, revisión profesional y permisos de instalación. |

## Backlog priorizado

| Épica | Historia / tarea | Prioridad | Esfuerzo | Sprint | Estado / criterio de aceptación |
|---|---|---:|:---:|:---:|---|
| Fundación | Crear repositorio privado y estructura documental del proyecto | P0 | S | 0 | **Hecho.** Repo `fffeide/proyecto-bondi` con README y documentación base. |
| Fundación | Crear proyecto Supabase en región São Paulo | P0 | S | 0 | **Hecho.** Proyecto `etuvrowgxkdgwqunerlk`, estado ACTIVE_HEALTHY. |
| Fundación | Crear esquema inicial de datos y relaciones | P0 | M | 0 | **Hecho.** 15 tablas, enums, claves y relaciones iniciales; snapshot en `supabase/schema.sql`. |
| Fundación | Habilitar RLS en todas las tablas | P0 | S | 0 | **Hecho.** 15/15 tablas con RLS habilitado. |
| Seguridad | Aplicar grants de mínimo privilegio a anon/authenticated | P0 | S | 0 | **Hecho.** Migración `20261128005839_least_privilege_data_api_grants`; verificación sin grants de escritura pública indebidos. |
| Seguridad | Mantener tablas sensibles sin acceso público hasta tener políticas | P0 | S | 0 | **Hecho como baseline.** `report`, `scan_event`, `sponsor`, `sponsorship`, `municipality`, `coupon` y `observed_headway` no tienen políticas públicas permisivas ni grants. |
| Documentación | Documentar fuentes, alcance Laprida, contrato GTFS y baseline de seguridad | P0 | M | 0 | **Hecho.** `docs/data-sources.md`, `docs/pilot-laprida.md`, `docs/gtfs-importer.md`, `docs/security-baseline.md`. |
| Fundación | Recuperar SQL original de las dos primeras migraciones y reconciliar historial local/remoto | P0 | M | 1 | **Pendiente.** Requiere Supabase CLI + Docker; no reconstruir migraciones por suposición. |
| Datos | Registrarse en API Transporte GCBA y probar credenciales/endpoints disponibles | P0 | S | 1 | **Pendiente.** Confirmar alta, autenticación, respuestas reales y límites; la documentación por sí sola no prueba disponibilidad. |
| Datos | Descargar GTFS-Frequency vigente y verificar cobertura de Villa Martelli | P0 | M | 1 | **Pendiente.** Validar ZIP, licencia, fecha, rutas y cobertura espacial; no convertir frecuencias en horarios exactos. |
| Datos | Obtener GTFS tradicional vigente y validar calendario de servicios | P0 | M | 1 | **Pendiente.** Comprobar disponibilidad real, `calendar`, `calendar_dates`, `frequencies` y fechas de vigencia. |
| Datos | Revisar KML nacional AMBA y cruzar geometrías con Laprida | P1 | M | 1 | **En curso.** Recurso y licencia identificados; descarga/inspección local todavía pendiente. |
| Datos | Conseguir catálogo oficial de paradas que incluya Vicente López | P0 | M | 1 | **Pendiente.** BA Data “Colectivos: paradas” no está validado para Villa Martelli; pedir datos a autoridad competente si no aparece feed. |
| Datos | Verificar qué líneas tienen GPS en vivo y medir frescura | P0 | M | 1 | **Pendiente.** Probar por línea, sentido y ventana temporal; 67/161 son candidatas de recorrido, no cobertura GPS confirmada. |
| Datos | Delimitar geometría completa de Laprida y filtrar paradas candidatas | P0 | M | 1 | **En curso.** Hay candidatos de escritorio; falta cruce reproducible con catálogo/GTFS geográfico válido. |
| Datos | Verificar físicamente cada parada, coordenadas, poste/refugio, sentido y líneas | P0 | L | 2 | **Pendiente.** Inventario documental no equivale a inventario de instalación. Mantener separados puntos opuestos y paradas cercanas. |
| Datos | Solicitar al municipio/autoridad el padrón oficial de paradas y condiciones de señalética | P0 | M | 2 | **Pendiente / externo.** No instalar sin permiso. |
| Plataforma | Completar modelo GTFS: calendario, excepciones, frecuencias, shapes y metadatos | P0 | M | 2 | **Pendiente.** El esquema actual no representa todavía todas esas entidades; definir migración antes de importar feed real. |
| Plataforma | Implementar importador GTFS server-side, seguro y versionado | P0 | L | 3 | **Pendiente.** ZIP seguro, checksum, validación estructural/espacial, staging y publicación transaccional sin romper versión vigente. |
| Plataforma | Implementar lectura pública solo de datos GTFS publicados | P0 | M | 3 | **Pendiente.** Rutas/consultas por parada; ninguna credencial service role en navegador. |
| Frontend | Definir e implementar frontend PWA desde el PRD vigente | P0 | L | 2 | **Bloqueado por herramienta/flujo de frontend.** El HTML de especificación no es frontend. MotionSites MCP no está conectado a esta sesión; no sustituir herramienta sin indicación. |
| Frontend | Página pública de parada con líneas, sentidos y próximas salidas | P0 | L | 3 | **Pendiente.** Carga rápida en 4G, sin login, accesible desde QR y con estados vacíos/error claros. |
| Frontend | Mostrar procedencia y frescura junto a cada dato | P0 | S | 3 | **Pendiente.** “En vivo”, “Horario programado”, “Frecuencia estimada” y “Reporte de pasajeros” sin mezclar fuentes. |
| Frontend | Mapa/recorrido por línea en la página de parada | P1 | M | 4 | **Pendiente.** Depende de shapes o geometría validada; no dibujar recorridos inferidos como oficiales. |
| Carteles | Diseñar plantilla de cartel con marca del proyecto y municipio opcional | P0 | S | 3 | **Pendiente.** Marca pública aún no definida; no usar “Parada Viva” como marca aprobada. |
| Carteles | Crear IDs estables y generador de QR por parada física | P0 | M | 3 | **Pendiente.** QR HTTPS canónico, probado y ligado a un único stop/sign; una página puede listar varias líneas. |
| Carteles | Probar QR en distintos teléfonos, cámaras y condiciones de señal | P0 | S | 3 | **Pendiente.** Cumplir objetivo de apertura rápida; página liviana y caché de información estática. |
| Reportes | Crear endpoint seguro “pasó el X” y ocupación (vacío/normal/lleno) | P0 | M | 4 | **Pendiente.** Sin registro ni escritura directa; validar stop/route, ventana temporal y valores permitidos. |
| Reportes | Implementar rate limit por dispositivo y línea (máx. 1 cada 2 min) | P0 | M | 4 | **Pendiente.** Hash rotativo/salado, deduplicación y controles del lado servidor; no confiar en cliente. |
| Reportes | Moderación, confianza y caducidad de reportes | P1 | M | 5 | **Pendiente.** Estados pending/ok/hidden/flagged; mostrar solo reportes que superen reglas configuradas. |
| Analytics | Registrar escaneos por parada sin IP ni ubicación continua | P0 | M | 4 | **Pendiente.** Retención limitada, hash rotativo/salado y minimización; registrar solo campos necesarios. |
| Analytics | Panel interno simple de escaneos y actividad | P1 | M | 5 | **Pendiente.** Agregados, acceso privado y sin exponer datos individuales innecesarios. |
| Plataforma | Diseñar y probar políticas RLS por rol (admin, municipio, sponsor) | P0 | M | 4 | **Pendiente.** Cada entidad ve solo sus recursos; tests anon/auth/sponsor/municipio/admin antes de paneles. |
| Plataforma | Crear función de ingesta de escaneos y reportes con límites de abuso | P0 | M | 4 | **Pendiente.** Endpoint de servidor con validación, rate limit y secretos fuera del cliente. |
| Plataforma | Crear entorno de desarrollo/preview y pipeline de pruebas | P0 | M | 4 | **Pendiente.** Separar desarrollo/preview/producción; tests automáticos previos a despliegue. |
| Cloudflare | Resolver configuración de Workers Builds / Pages y destino del deploy | P0 | M | 2 | **Bloqueado.** Repo actual no contiene frontend, package.json ni Wrangler config; Worker `proyecto-bondi` observado como placeholder y sin build config asociada. No ejecutar deploy. |
| Cloudflare | Configurar build reproducible y validar con dry-run | P0 | M | 4 | **Pendiente.** Solo después de que exista app y se confirme el destino correcto; sin publicar producción. |
| Seguridad | Pruebas automatizadas de RLS, grants y separación de datos por rol | P0 | M | 5 | **Pendiente.** Incluir casos positivos y negativos por rol y regresión tras migraciones. |
| Seguridad | Revisión de privacidad, retención, hash rotativo y minimización | P0 | M | 5 | **Pendiente.** Especificación implementada y comprobable en código; sin IP/ubicación continua. |
| Legal | Definir adulto/entidad titular, jurisdicción, contacto y datos publicables | P0 | S | 1 | **Bloqueado / externo.** No inventar datos; al ser el responsable del proyecto menor, debe intervenir el adulto/entidad legalmente correspondiente. |
| Legal | Revisar términos, privacidad, aviso de reportes y tratamiento de datos con profesional | P0 | M | 5 | **Pendiente / externo.** Redactar según comportamiento real de la app y revisar con abogado/gestoría antes de publicar. |
| Legal | Obtener autorización/convenio para señalética y definir responsabilidades | P0 | M | 2 | **Pendiente / externo.** Acordar quién instala, mantiene, retira y responde por daños. |
| Sponsors | Validar disposición de pago con 5–6 comercios cercanos | P1 | S | 2 | **Pendiente.** Validar precio/beneficio real antes de fijar tarifas; precios del PRD son hipótesis. |
| Sponsors | Implementar un slot discreto de sponsor por parada | P1 | M | 5 | **Pendiente.** Nunca tapar llegadas, fuente de datos ni controles de reporte. |
| Sponsors | Panel de sponsor con sus paradas y métricas agregadas | P1 | L | 6 | **Pendiente.** RLS por sponsor verificado; no exponer otras cuentas. |
| Sponsors | Reporte mensual de escaneos para comercios | P1 | M | 6 | **Pendiente.** Solo métricas agregadas y metodología clara. |
| Sponsors | Cupones con código y conteo de canjes | P2 | M | 7 | **Pendiente.** Requiere autenticación/flujo de canje y controles antiabuso. |
| Carteles | Flujo para reportar cartel roto/robado/desaparecido | P1 | S | 5 | **Pendiente.** Sin texto libre; asociar a sign_id y moderación. |
| Carteles | Activación del cartel por instalador mediante escaneo | P1 | M | 5 | **Pendiente.** Flujo autenticado y registro de quién activó qué cartel. |
| Seguridad | Reporte de problemas de parada mediante opciones cerradas | P1 | M | 6 | **Pendiente.** Sin mapa de calor público ni texto libre en MVP; umbral y caducidad antes de mostrar. |
| Municipio | Panel de paradas, estado de carteles y reportes agregados | P2 | L | 8 | **Pendiente.** Datos limitados al municipio correspondiente y con auditoría de acciones. |
| Plataforma | Panel admin separado, acceso restringido y 2FA | P1 | L | 6 | **Pendiente.** Cloudflare Access/Tailscale a evaluar; registro de auditoría obligatorio. |
| Plataforma | Login Google/email para funciones que sí requieran cuenta | P2 | M | 7 | **Pendiente.** No exigir cuenta para consultar ni reportar; solo para funciones futuras de cuenta. |
| Plataforma | NFC en carteles | P2 | M | 9 | **Fuera del MVP.** Evaluar después de validar QR y costos. |
| Plataforma | App nativa, alertas y rutas guardadas | P2 | L | 10+ | **Fuera del MVP.** Solo si el uso real justifica la inversión. |

## Relevamiento Laprida: estado y evidencias

- Corredor confirmado: toda Francisco Narciso de Laprida en Villa Martelli.
- Línea 67: itinerario oficial publicado por Argentina.gob.ar describe circulación por Laprida en ambos sentidos, pero el documento es antiguo; validar vigencia y paradas actuales.
- Línea 161: antecedentes de recorrido por Laprida y evidencia secundaria en puntos del corredor; validar vigencia y paradas actuales.
- Línea 110: aparece asociada a algunas paradas candidatas (por ejemplo, Laprida y Berutti / puntos cercanos a French); no descartarla ni incorporarla definitivamente sin confirmar el punto físico exacto.
- Candidatos de escritorio documentados: Laprida y Estados Unidos, Vieytes, French/Laprida (dos puntos diferenciados), Perú, Berutti, Colombia, Ameghino, Franklin y Paraguay.
- Los candidatos no son coordenadas de instalación ni registros definitivos. No crear `stop` definitivos desde fuentes secundarias solamente.
- El catálogo BA Data “Colectivos: paradas” no está probado para Villa Martelli; la vista previa consultada muestra campos/filas de CABA.
- KML nacional AMBA identificado (CC BY 4.0; actualización publicada 2023), pero la descarga no se pudo inspeccionar en la sesión anterior.
- GCBA documenta endpoints GTFS y posiciones, pero no garantiza cobertura operativa de Vicente López. GTFS-Frequency son intervalos, no predicciones exactas.
- Fuentes, enlaces y detalle por candidato: [docs/pilot-laprida.md](./pilot-laprida.md) y [docs/data-sources.md](./data-sources.md).

## Base de datos y seguridad: estado aplicado

Proyecto Supabase: `etuvrowgxkdgwqunerlk`, región `sa-east-1`, PostgreSQL 17.

Tablas iniciales:
`gtfs_import`, `route`, `stop`, `stop_time`, `trip`, `sign`, `scan_event`, `report`, `observed_headway`, `municipality`, `sponsor`, `sponsorship`, `coupon`, `profile`, `membership`.

Migraciones remotas registradas:
- `20261128000835_bondi_initial_schema`
- `20261128000916_bondi_fk_indexes_and_membership_uniqueness`
- `20261128005839_least_privilege_data_api_grants`

La tercera migración revocó privilegios amplios de tablas/secuencias/funciones para `anon` y `authenticated`, y concedió solo lectura pública de datos GTFS/carteles publicados, además de acceso limitado de usuario autenticado a su perfil/membership. Verificación: 15/15 tablas con RLS; sin grants inseguros de escritura para anon/authenticated. Siete tablas sensibles sin políticas siguen cerradas intencionalmente; no “arreglar” los avisos INFO agregando políticas permisivas.

La cadena SQL original de las dos primeras migraciones aún no fue recuperada al repo. `supabase/schema.sql` es snapshot, no sustituto del historial.

## Infraestructura y despliegue

- Repositorio: `fffeide/proyecto-bondi`, rama principal `main`.
- El repo actualmente contiene documentación, esquema Supabase y tipos; no contiene frontend, `package.json`, build output ni configuración Wrangler.
- El HTML que aportó el usuario es especificación funcional, no código fuente de la web.
- El último intento de `npx wrangler deploy` falló porque Wrangler no encontró una carpeta de assets estáticos.
- El Worker `proyecto-bondi` observado en Cloudflare devuelve “Hello world”; la API de Cloudflare no encontró una configuración Workers Builds asociada al script. No se debe sobreescribir ni desplegar hasta resolver el destino correcto.
- MotionSites Studio MCP (`https://studio.motionsites.ai/api/mcp`) no está disponible como herramienta invocable en esta sesión. No afirmar que se usó ni sustituirlo silenciosamente por otro constructor.
- Próximo paso técnico: resolver el flujo de creación/exportación del frontend y luego integrarlo al repo; mantener preview y producción separados.

## Auditoría web (20 requisitos)

La auditoría web solicitada se conserva como línea de trabajo, pero no debe confundirse con una web ya existente. No se ha proporcionado URL pública del sitio y el repositorio no contiene frontend. Por eso estos puntos no están verificados ni implementados; no inventar resultados.

| Épica | Historia / tarea | Prioridad | Esfuerzo | Sprint | Estado / dependencia |
|---|---|---:|:---:|:---:|---|
| Legal web | Aviso legal con datos reales del titular | P0 | S | 1 | **Bloqueado.** Requiere adulto/entidad responsable, datos confirmados y revisión profesional. |
| Legal web | Política de privacidad fiel al tratamiento real | P0 | M | 5 | **Pendiente.** Depende de inventario real de datos, proveedores, finalidades y retención. |
| Web | HTTPS y host canónico único | P0 | S | 4 | **Pendiente.** Aplicar cuando exista dominio/hosting web real. |
| Web | Consentimiento: bloquear analítica/píxeles no esenciales hasta aceptar | P0 | M | 5 | **Pendiente.** No añadir trackers por defecto; rechazo y revocación accesibles. |
| SEO | Title y meta description únicos por ruta | P1 | S | 5 | **Pendiente.** Cuando existan rutas reales indexables. |
| SEO | Schema.org coherente con la entidad real | P1 | S | 5 | **Pendiente.** No declarar un negocio local ficticio. |
| SEO | sitemap.xml y robots.txt | P1 | S | 5 | **Pendiente.** Generar desde rutas públicas canónicas. |
| SEO | Consistencia NAP y horarios con ficha Google | P2 | S | 6 | **No aplica por ahora / revisar.** Es una plataforma, no asumir local comercial propio. |
| Marca | Favicon desde logo oficial | P1 | S | 4 | **Pendiente.** Requiere logo aprobado. |
| Accesibilidad | Alt text correcto | P1 | S | 5 | **Pendiente.** Auditar cuando haya frontend e imágenes. |
| Rendimiento | WebP/AVIF e imágenes optimizadas (<200 KB objetivo) | P1 | M | 5 | **Pendiente.** Medir y documentar excepciones. |
| Rendimiento | Lighthouse móvil >90 como objetivo | P1 | M | 6 | **Pendiente.** No medido; optimizar con métricas reproducibles. |
| Accesibilidad | Contraste WCAG AA y foco visible | P1 | M | 5 | **Pendiente.** Verificar componentes reales. |
| Responsive | Prueba en viewport de 375 px | P0 | S | 4 | **Pendiente.** Sin overflow, solapamientos ni controles inaccesibles. |
| Web | Página 404 propia con HTTP 404 real | P1 | S | 5 | **Pendiente.** |
| Calidad | Rastreo de enlaces rotos | P1 | S | 5 | **Pendiente.** |
| Seguridad | Antispam sin CAPTCHA invasivo | P0 | M | 4 | **Pendiente.** Honeypot/tiempo/rate limit y validación server-side; Turnstile solo si se decide. |
| Conversión | WhatsApp visible y funcional | P2 | S | 6 | **No definido.** No inventar número ni agregar CTA irrelevante al producto. |
| Privacidad | Analítica solo con consentimiento | P0 | M | 5 | **Pendiente.** Depende de consentimiento y proveedor elegido; priorizar analítica agregada mínima. |
| UX | Una acción primaria por página | P1 | S | 5 | **Pendiente.** Evaluar por objetivo de cada ruta, no imponerlo mecánicamente. |

## Sprints propuestos

Los sprints son una secuencia de trabajo orientativa de dos semanas, no fechas prometidas. Se pueden solapar tareas documentales y de investigación.

| Sprint | Objetivo | Salida verificable |
|---|---|---|
| 0 — Fundación (hecho) | Repo, Supabase inicial, esquema, RLS y baseline de privilegios | Base segura inicial y documentación consolidada. |
| 1 — Datos y desbloqueos | Recuperar migraciones; validar feeds; pedir catálogo oficial de paradas; definir titular legal y permisos; resolver herramienta/flujo frontend | Fuentes y bloqueos documentados con pruebas reproducibles; sin inventar paradas ni credenciales. |
| 2 — Modelo y frontend base | Completar modelo GTFS; iniciar PWA desde PRD; definir arquitectura Cloudflare/preview | Aplicación ejecutable en preview, todavía sin despliegue público. |
| 3 — Página de parada | Importador GTFS inicial; consulta pública por parada; procedencia/frescura; QR de prueba | Página funcional con datos de una fuente validada y QR de test. |
| 4 — Reportes y telemetría | Ingesta segura de reportes y escaneos; límites; responsive; pipeline de preview | Flujo anónimo de reporte/escaneo probado sin escrituras directas. |
| 5 — Seguridad y legal | RLS por rol, tests, privacidad, términos, consentimiento y moderación | Pruebas automatizadas y documentos revisados antes de cualquier piloto. |
| 6 — Sponsors | Slot discreto, panel básico y métricas agregadas | Sponsor de prueba ve solo sus paradas y estadísticas. |
| 7 — Validación operativa | Inspección física, permisos, pruebas de QR, validación con comercios | Lote piloto definido por evidencia y permisos. |
| 8 — Municipio y expansión | Panel municipal, reportes agregados y propuesta institucional | Propuesta basada en datos reales del piloto. |
| 9+ — Después | NFC, cupones avanzados, app nativa, alertas y rutas guardadas | Solo avanzar si métricas y adopción justifican el costo. |

## Dependencias externas / decisiones pendientes

- URL pública/dominio del producto, si ya existe; el repo no permite inferirla.
- Adulto/entidad legalmente responsable, datos publicables y canal de contacto legal.
- Acceso/credenciales y condiciones de la API de Transporte, si requiere alta.
- Catálogo oficial de paradas y GTFS que cubran realmente Villa Martelli.
- Permisos municipales/propietarios para instalar señalética y condiciones de mantenimiento.
- Logo y nombre público aprobados.
- Acceso/flujo de MotionSites Studio MCP o entrega del código exportado; no se sustituye silenciosamente por otra herramienta.
- Revisión legal profesional de privacidad, reportes, señalética y contratos.
- Autorización expresa antes de cualquier despliegue o instalación.

## Registro de cambios

- 2026-11-27: consolidado alcance Laprida, inventario preliminar, fuentes y baseline de seguridad.
- 2026-11-28: documentado el fallo de Wrangler y la ausencia de frontend/configuración de build en el repo; Worker placeholder no modificado.
- 2026-11-27: reorganizado el backlog como plan acumulativo con prioridad P0/P1/P2, esfuerzo S/M/L, sprints de dos semanas y estados reales; se preservan decisiones, investigación, tareas y avances previos. El PRD inicial queda como referencia, no como reemplazo del estado actual.
