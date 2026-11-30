# Backlog maestro — Proyecto Bondi

Última actualización: 2026-11-30

Este documento es el backlog vivo del proyecto. Consolida el PRD original, las decisiones posteriores, el trabajo ya aplicado en GitHub/Supabase, el relevamiento de Laprida y los bloqueos reales de infraestructura. El PRD inicial es referencia de alcance y formato; no reemplaza ni revierte decisiones posteriores.

## Convenciones

- **Prioridad:** **P0** imprescindible para el MVP/seguridad; **P1** importante; **P2** después del piloto.
- **Esfuerzo:** S = 1–2 días; M = 3–5 días; L = 1–2 semanas.
- **Sprint:** ciclos de 2 semanas. Las tareas bloqueadas pueden moverse sin cambiar su prioridad.
- **Estado:** Hecho = verificado/aplicado; En curso = trabajo iniciado con salida parcial; Pendiente = no implementado; Bloqueado = depende de datos, acceso, tercero o decisión externa.
- No se considera implementado algo por estar documentado. No publicar ni desplegar sin autorización expresa.

## Decisiones vigentes (no reabrir salvo nueva instrucción)

- Responsable adulta del sitio: **Mariela Lois** (madre del usuario; aceptación confirmada por el usuario); correo público: **holatabora.ar@gmail.com**.
- Dominio público/canónico: **https://bondi.tabora.ar**, ya asociado al Worker `proyecto-bondi` en Cloudflare con TLS habilitado. La publicación de cambios sigue requiriendo autorización expresa.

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

### Estado de las decisiones ADR

Las propuestas futuras no reabren decisiones vigentes. Detalle y alcance en [`docs/decisions/`](./decisions/README.md).

| ADR | Estado |
|---|---|
| 001 | Parcial: CSP/SRI aplicados; autoalojar Leaflet/fuentes y retirar estilos inline sigue pendiente |
| 002 | Pendiente: licencia comercial/proveedor de mapas y posible proxy |
| 003 | Parcial: caché, rate limits y statement_timeout aplicados; max_rows remoto y RPC pendientes |
| 004 | Aplicado: permisos por columna de `sign` verificados |
| 005 | Aplicado: workers.dev y previews desactivados; staging separado pendiente |
| 006 | Parcial: motion.css y foco accesible implementados; PWA y auditoría completa pendientes |

## Estado ejecutivo

| Área | Estado real | Qué significa |
|---|---|---|
| Repositorio GitHub | **Sincronizado — main** | `fffeide/proyecto-bondi` contiene frontend público, panel admin, Worker, docs, validadores, CI, CodeQL y Dependabot. El repositorio contiene el frontend, el panel admin, el Worker, la documentación y las automatizaciones de seguridad. |
| Supabase | **Catálogo piloto aplicado** | Proyecto `etuvrowgxkdgwqunerlk`, región `sa-east-1`, PostgreSQL 17.12. 20 tablas públicas, RLS 20/20 y 9 migraciones remotas. Cinco tablas `pilot_*` para catálogo y auditoría. |
| Privilegios API | **Endurecidos** | Grants de mínimo privilegio aplicados; `sign` solo expone `sign_id`, `stop_id`, `type` y `status` a roles de navegador. `anon` tiene `statement_timeout=3s`; `authenticated`, 8s. |
| Políticas RLS | **Catálogo piloto protegido** | Lectura pública solo de filas publicadas; operaciones de catálogo solo para membership admin. Siete tablas operativas antiguas siguen cerradas sin grants de navegador; no abrirlas para silenciar INFO. |
| Datos Laprida | **En curso — sin publicación** | Hay 37 candidatos históricos 161B no verificados y líneas documentales; no se publicaron paradas ni se inventaron sentidos, recorridos o ETAs. Relevamiento presencial pendiente. |
| Frontend | **Público + panel admin desplegados** | `/admin.html` y APIs de administración están en producción. El flujo OTP todavía requiere prueba real de correo/navegador; no se declara validado end-to-end. |
| Cloudflare | **Producción activa y protegida** | Worker `proyecto-bondi` asociado a `bondi.tabora.ar`; seis bindings de rate limit; `workers_dev=false` y `preview_urls=false`. La última versión observada está activa al 100%. |
| Legal, mapas y permisos | **Pendiente / externo** | Revisar textos con persona adulta/profesional, permiso de señalética y licencia comercial de mapas antes de lanzar comercialmente. |

## Cierre de Sprint 1 — 2026-11-28

El Sprint 1 **no puede declararse completado**: se agotaron las verificaciones que podían hacerse desde las conexiones disponibles, pero las tareas P0 restantes dependen de un feed que cubra Villa Martelli, credenciales del proveedor, el archivo municipal actualizado, permisos/decisiones de un adulto responsable y un entorno local con CLI + Docker.

**Avances verificables**
- Supabase remoto confirma exactamente tres migraciones aplicadas: `20261128000835_bondi_initial_schema`, `20261128000916_bondi_fk_indexes_and_membership_uniqueness` y `20261128005839_least_privilege_data_api_grants`.
- Las 15 tablas siguen con RLS habilitado. No se ejecutó DDL ni se abrió acceso público adicional.
- Se encontró el padrón municipal oficial histórico de paradas de Vicente López, con referencias a 67 y 161; su antigüedad (2018/2019) impide tratarlo como vigente.
- Se verificaron fichas actuales de GTFS Frequency, GTFS tradicional, API Transporte y KML nacional; ninguna aporta por sí sola evidencia de cobertura actual y GPS de 67/161 en Laprida.
- Se actualizaron `docs/data-sources.md` y `docs/pilot-laprida.md` con los hallazgos, limitaciones y decisiones de no importar datos no verificados.

**Criterio de salida todavía no satisfecho**
- No hay GTFS vigente descargado y validado para Villa Martelli.
- No hay GPS medido para las líneas candidatas.
- No hay inventario actual de paradas con coordenadas y sentido.
- No se recuperó la cadena de migraciones original.
- No se definió titular legal adulto/entidad.

**Acciones externas concretas**
1. Municipio de Vicente López: solicitar padrón actualizado georreferenciado, con IDs, líneas, ramales, sentidos, fecha de relevamiento y licencia.
2. Autoridad de transporte provincial/nacional y empresas 67/161: pedir GTFS vigente y feed de posiciones/credenciales, con cobertura AMBA/Villa Martelli explícita.
3. Adulto responsable/entidad: definir titular y gestionar permisos.
4. Entorno de desarrollo: ejecutar recuperación de migraciones con Supabase CLI + Docker cuando esté disponible.

No se desplegó ni publicó nada, no se insertaron paradas de prueba y no se modificó el esquema remoto.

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
| Fundación | Recuperar SQL original de las dos primeras migraciones y reconciliar historial local/remoto | P0 | M | 1 | **Bloqueado por entorno.** Supabase remoto confirma tres migraciones aplicadas (`20261128000835`, `20261128000916`, `20261128005839`); no están los dos SQL originales en el repo y esta sesión no dispone de Supabase CLI + Docker. No reconstruir por suposición. |
| Datos | Registrarse en API Transporte GCBA y probar credenciales/endpoints disponibles | P0 | S | 1 | **Reorientado a SIGO/RAIP.** GCBA documenta servicios CABA; la Resolución 42/2026 crea SIGO para jurisdicción nacional/adherida con datos GTFS y acceso autorizado. Solicitar datos públicos/no confidenciales; no etiquetar GPS como vivo. |
| Datos | Descargar GTFS-Frequency vigente y verificar cobertura de Villa Martelli | P0 | M | 1 | **Bloqueado por cobertura/descarga.** Ficha actualizada 25-11-2026, ZIP y licencia CC-BY-2.5-AR; descripción delimita CABA. El ZIP no fue inspeccionado y no hay evidencia de cobertura de Laprida. |
| Datos | Obtener GTFS tradicional vigente y validar calendario de servicios | P0 | M | 1 | **Bloqueado por fuente.** La ficha oficial mantiene aviso de suspensión de GTFS/API para revisión y corrección; no tratar el enlace ZIP como feed operativo. |
| Datos | Revisar KML nacional AMBA y cruzar geometrías con Laprida | P1 | M | 1 | **Bloqueado por descarga.** Licencia CC-BY 4.0 y dataset actualizado 12-04-2023; el navegador rechazó MIME KML y la descarga local no pudo resolverse. No se inspeccionó geometría. |
| Datos | Conseguir catálogo oficial de paradas que incluya Vicente López | P0 | M | 1 | **En curso — gestión identificada.** Padrón oficial histórico con vistas 67/161; contacto actual del portal: datos.abiertos@vicentelopez.gov.ar. Solicitar XLSX vigente y metadata; aún no es fuente de producción. |
| Datos | Verificar qué líneas tienen GPS en vivo y medir frescura | P0 | M | 1 | **Bloqueado por autorización/fuente.** SIGO contempla datos oficiales y GTFS, pero el acceso requiere categorías del Anexo I o autorización expresa. Pedir información pública/no confidencial; no hay posiciones GPS medidas para 67/161. |
| Datos | Delimitar geometría completa de Laprida y filtrar paradas candidatas | P0 | M | 1 | **En curso — pendiente de archivos actuales.** Se mantienen candidatos documentales; el KML AMBA no se pudo inspeccionar y el padrón es antiguo. No se calculan coordenadas ni se crean stops. |
| Datos | Verificar físicamente cada parada, coordenadas, poste/refugio, sentido y líneas | P0 | L | 2 | **Pendiente.** Inventario documental no equivale a inventario de instalación. Mantener separados puntos opuestos y paradas cercanas. |
| Datos | Solicitar al municipio/autoridad el padrón oficial de paradas y condiciones de señalética | P0 | M | 2 | **Pendiente / externo.** No instalar sin permiso. |
| Plataforma | Completar modelo GTFS: calendario, excepciones, frecuencias, shapes y metadatos | P0 | M | 2 | **Pendiente.** El esquema actual no representa todavía todas esas entidades; definir migración antes de importar feed real. |
| Plataforma | Implementar importador GTFS server-side, seguro y versionado | P0 | L | 3 | **Pendiente.** ZIP seguro, checksum, validación estructural/espacial, staging y publicación transaccional sin romper versión vigente. |
| Plataforma | Implementar lectura pública solo de datos GTFS publicados | P0 | M | 3 | **Pendiente.** Rutas/consultas por parada; ninguna credencial service role en navegador. |
| Frontend | Implementar preview Ya Viene mobile-first | P0 | L | 2 | **Hecho — preview visual.** Integrada en `src/index.js` y desplegada. Se eliminaron funciones demo engañosas y dependencias externas. Falta inspección visual desde navegador/dispositivo. |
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
| Cloudflare | Configurar auto-deploy GitHub→Cloudflare y separar preview/producción | P0 | M | 2 | **Pendiente.** La primera preview se subió por API y está activa; Workers Builds no aparece configurado para este Worker. No afirmar que cada push despliega automáticamente. |
| Cloudflare | Preview Ya Viene en `workers.dev` | P0 | S | 2 | **Hecho.** Versión `2824febc-1326-4fa1-a181-39b78fb4809e` activa al 100%; URL `https://proyecto-bondi.fedeeeloiss.workers.dev/`. Falta revisión visual y prueba HTTP desde navegador externo. |
| Seguridad | Pruebas automatizadas de RLS, grants y separación de datos por rol | P0 | M | 5 | **Pendiente.** Incluir casos positivos y negativos por rol y regresión tras migraciones. |
| Seguridad | Revisión de privacidad, retención, hash rotativo y minimización | P0 | M | 5 | **Pendiente.** Especificación implementada y comprobable en código; sin IP/ubicación continua. |
| Legal | Definir adulto/entidad titular, jurisdicción, contacto y datos publicables | P0 | S | 1 | **Bloqueado / requiere decisión de adulto responsable.** No se inventan identidad, domicilio, CUIT ni contacto legal. |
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
- El repo contiene documentación, esquema Supabase, tipos y el frontend de preview Ya Viene en `src/index.js`, con `package.json` y `wrangler.jsonc`.
- El HTML que aportó el usuario es especificación funcional, no código fuente de la web.
- El último intento de `npx wrangler deploy` falló porque Wrangler no encontró una carpeta de assets estáticos.
- El Worker `proyecto-bondi` ya sirve la primera web de preview; `workers.dev` y Preview URLs están habilitados. Deploy API confirmado, versión `0899e123-bba0-46fe-b727-f8f18b7b8bd3` al 100%. No hay configuración Workers Builds asociada: el deploy actual fue manual por API y el auto-deploy de GitHub no está demostrado.
- MotionSites Studio MCP (`https://studio.motionsites.ai/api/mcp`) no estuvo disponible; por instrucción del usuario se construyó una primera versión propia sin afirmar que se usó MotionSites.
- Próximo paso técnico: revisión visual real en móvil/desktop; luego integrar datos verificados y mantener preview y producción separados.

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

## Estado de sprints — reconciliado al 2026-11-30

Los sprints son ciclos orientativos. Esta tabla reemplaza la planificación inicial del 28-11, que quedó desactualizada tras la incorporación del catálogo piloto, el panel de administración y la publicación en el dominio canónico.

| Sprint | Estado | Resultado real / pendiente |
|---|---|---|
| 0 — Fundación | **Completado** | Repositorio, Supabase, esquema inicial, RLS, privilegios mínimos y documentación base. |
| 1 — Datos y desbloqueos | **Parcial / bloqueado externamente** | Fuentes y candidatos de Laprida investigados; no hay padrón vigente, GTFS confirmado ni GPS medido. El titular adulto del sitio está definido, pero permisos de señalética y revisión legal siguen pendientes. La cadena local de las dos primeras migraciones aún requiere reconciliación. |
| 2 — Plataforma, catálogo y experiencia | **Parcial, con entregas en producción** | 20 tablas, RLS 20/20, 9 migraciones remotas, catálogo piloto y auditoría, panel admin y frontend desplegados. PR #9 restauró las secciones «Paradas cercanas» y «Cómo llegar» y reemplazó «Avisos» por el indicador de puntos. El catálogo público sigue vacío. El indicador de puntos es solo UI: no existe todavía cuenta de pasajero ni saldo persistente. |
| 3 — Datos reales de Laprida | **Siguiente prioridad P0** | Obtener padrón municipal vigente y feed GTFS que cubra Villa Martelli; verificar paradas físicas, coordenadas, sentidos y líneas; importar a staging, validar y publicar solo registros con evidencia. Sin esos datos no se habilitan llegadas, distancias ni ETA. |
| 4 — Cuenta de pasajero y puntos | **Pendiente; reglas de producto abiertas** | Definir cómo se ganan, descuentan y vencen puntos; luego implementar autenticación de pasajeros, perfil, ledger inmutable, historial y endpoints server-side. No reutilizar la autenticación exclusiva del panel admin como si fuera login de pasajeros. |
| 5 — Reportes y telemetría | **Pendiente** | Ingesta server-side de reportes y escaneos, rate limit, deduplicación, moderación y retención mínima; sin IP ni ubicación continua. |
| 6 — Seguridad, legal y operación | **Parcial / pendiente** | Catálogo con RLS y pruebas transaccionales; falta protección de contraseñas filtradas en Auth, prueba real del OTP admin, pruebas RLS ampliadas, revisión legal y permisos de instalación. Auditar además dependencias externas y CSP antes del lanzamiento. |
| 7 — Sponsors y beneficios | **Pendiente** | Onboarding, contratos, campañas reales, canjes y métricas agregadas; no mostrar comercios ni cupones ficticios. |
| 8 — Validación operativa y municipio | **Pendiente** | Relevamiento presencial, autorización de carteles, pruebas QR, operación piloto y propuesta institucional. |
| 9+ — Después del MVP | **Fuera de alcance inmediato** | NFC, app nativa, alertas y funciones avanzadas solo si el uso real lo justifica. |

### Próximas tareas concretas

1. Conseguir el padrón georreferenciado vigente de Vicente López y confirmar GTFS/recorridos que incluyan Villa Martelli.
2. No cargar ni publicar los 37 candidatos históricos como paradas verificadas.
3. Probar el flujo OTP del panel admin con correo externo y validar expiración, refresh, logout y respuestas 401/429.
4. Auditar CSP y dependencias externas (Leaflet, cartografía, geocodificación y fuentes); no retirar permisos sin comprobar que el mapa siga funcionando.
5. Definir las reglas de puntos antes de diseñar tablas o conceder permisos para pasajeros.

## Dependencias externas / decisiones pendientes

- URL pública/dominio del producto, si ya existe; el repo no permite inferirla.
- Adulto/entidad legalmente responsable, datos publicables y canal de contacto legal.
- **API Transporte GCBA:** el alta ya fue solicitada según el usuario, pero el correo con token no llegó. Recuperar token o reclamar a `apitransporte@buenosaires.gob.ar`; después probar cobertura y frescura para 67/161. No confundir con la API nacional AMBA.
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


- 2026-11-28: aclarado que el alta de API Transporte GCBA ya fue solicitada por el usuario, pero el token no llegó por correo. Se registra como credencial pendiente de recepción/recuperación, no como fuente descartada; falta probar cobertura real de 67/161 en Villa Martelli.


- 2026-11-28: decisión de calidad: API Transporte GCBA queda como fuente experimental, no maestra. Nueva tarea P0: implementar quality gates independientes para GTFS, paradas y posiciones GPS; rechazar/quarantinar datos inconsistentes y mantener el producto útil sin GPS.


- 2026-11-28: revalidada la infraestructura Cloudflare: Worker `proyecto-bondi` con código placeholder, sin bindings, `workers.dev` desactivado y sin configuración Workers Builds asociada. El usuario pidió ver el deploy; queda autorizado avanzar cuando se integre el frontend real exportado, sin publicar el placeholder.


- 2026-11-28: primera preview real de Proyecto Bondi desplegada en Cloudflare Workers (`https://proyecto-bondi.fedeeeloiss.workers.dev/`). Worker `proyecto-bondi`, versión `9aa80bb6-b4c1-4d7a-8f69-3696fb457ecf`, 100% del tráfico. Se añadió web responsive sin horarios/ETA falsos. Falta configurar y probar auto-deploy GitHub→Cloudflare.


- 2026-11-28: integrado y desplegado el rediseño Ya Viene en `src/index.js`. Se quitaron las ETAs simuladas/decrementales, destinos y recorridos ficticios, sponsors/descuentos de ejemplo, login demo, acción «Ahora» sin función y solicitudes a servicios de Google. La preview no consulta APIs de terceros, no solicita ubicación, no usa analítica y no contiene datos operativos. 67/161 se presentan solo como líneas candidatas, pendientes de validar en cada parada.


- 2026-11-28: reemplazada la home de Ya Viene por una arquitectura mobile-first inspirada en apps de movilidad: mapa ilustrativo a pantalla completa, buscador principal superpuesto, accesos rápidos y bottom sheet expandible con resultados de muestra claramente etiquetados. Navegación Inicio/Guardados/Cuenta funcional; la autenticación real sigue pendiente y no se simula. Paleta nueva blanco/gris/negro con amarillo solo como acento. No se añaden mapas externos, Google, geolocalización ni analítica.


## Continuación UX y autenticación — 2026-11-28

- Home reestructurada con patrón map-first: mapa de fondo, buscador principal, accesos rápidos, panel inferior expandible y navegación Inicio/Guardados/Cuenta. Paleta neutra blanco/gris/negro con amarillo de acento.
- Ejemplos de interfaz presentes, identificados expresamente como datos de muestra; no representan paradas, recorridos ni horarios operativos confirmados.
- Pendiente de producto: detalle de parada conectado a inventario validado y resultados de búsqueda sobre datos reales; hoy la búsqueda solo filtra el conjunto ilustrativo local.
- Autenticación: UI de cuenta existe, pero no se conectó a Supabase Auth. Cloudflare Worker actualmente no tiene bindings configurados. Supabase Email OTP requiere configuración de entrega de correo para producción; el SMTP compartido de Supabase solo entrega a direcciones autorizadas del equipo y tiene límites bajos. Antes de habilitar login real, revisar SMTP/Resend, URL de sitio y redirect allowlist, plantillas OTP, rate limits y flujo de sesión. No exponer service_role ni credenciales SMTP al navegador. Mantener la petición de autenticación proxied server-side si se decide que Supabase no reciba IPs de visitantes.
- Referencias técnicas verificadas: Supabase Passwordless Email OTP y SMTP docs (28-11-2026). No se modificó la configuración de Auth ni se enviaron correos.

- 2026-11-28: búsqueda de muestra ahora abre una pantalla de detalle de parada; filas del panel también son activables por toque/teclado. La ficha muestra líneas ilustrativas y explica que no hay horarios/llegadas reales. Autenticación sigue pendiente de configuración de entrega de correo y arquitectura de sesión segura.


## Iteración UX + cuentas — 2026-11-28

### Implementado en la preview
- **Identidad visual:** acentos cálidos y azul, estados de interacción y transiciones discretas; se mantiene el mapa ilustrativo claramente diferenciado de cartografía real.
- **Modo oscuro:** alternancia manual desde la home, con adaptación de paneles, navegación, inputs y tarjetas. Respeta `prefers-reduced-motion`.
- **Ubicación:** botón explícito que pide permiso solo al tocarlo. La coordenada se mantiene en el callback local; no se envía al Worker ni a Supabase. Aún no se puede calcular la parada más cercana porque no hay paradas verificadas cargadas.
- **Llegadas:** la ficha explica que todavía no existe fuente de horarios/GPS validada. No se muestra ETA numérica hasta tener GTFS/GTFS-Frequency o posiciones confiables.
- **Sponsors:** slot preparado, sin comercios inventados ni anuncios falsos. Solo debe mostrar sponsors con acuerdo activo y asignación real a parada.
- **Supabase Auth:** proxy same-origin del Worker para solicitar y verificar OTP por email. Cookie de sesión HttpOnly, Secure y SameSite=Strict; el navegador no recibe ni guarda el access token. El Worker usa la publishable key, nunca service_role.
- **Privacidad:** CSP permite conexiones solo al mismo origen; el navegador llama al Worker, que hace el intercambio con Supabase. La geolocalización queda fuera de cualquier request.

### Pendientes / límites explícitos
- **Correo OTP:** la integración de endpoints está desplegada, pero no se ha probado envío real. El proyecto necesita un proveedor SMTP apto para usuarios externos y plantillas/ajustes de Auth correctos. No afirmar que el login ya funciona hasta probar entrega, verificación, expiración y cierre de sesión.
- **Sesión:** MVP actual usa cookie de access token con vencimiento máximo de una hora; falta refresh token rotativo, revocación y pruebas de sesión expirada.
- **Cuentas y permisos:** faltan políticas RLS por rol (sponsor/municipio/admin), onboarding de comercios, invitaciones y pruebas de aislamiento. No conceder permisos públicos a tablas sensibles.
- **Favoritos:** aún no se persisten ni sincronizan con Supabase; requiere tabla/políticas por usuario y endpoint seguro.
- **Sponsors:** falta onboarding, validación del comercio, contratos, asignación de paradas, estado de campaña, panel y métricas agregadas. El slot no debe mostrar nada hasta tener una relación activa y aprobada.
- **Paradas cercanas y tiempo aproximado:** falta importar GTFS actual y paradas verificadas del corredor Laprida, validar coordenadas/direcciones y medir cobertura/frescura de GPS. Sin eso, no calcular distancia, llegada ni minutos.
- **Mapa:** sigue siendo una ilustración, no un mapa geográfico; falta elegir cartografía propia/open-data que respete la decisión de no enviar IP/ubicación a terceros.

### Criterios de aceptación próximos
1. Un usuario puede solicitar OTP, recibirlo, verificarlo, recuperar sesión, cerrar sesión y volver a iniciar; pruebas con correo externo real.
2. Un sponsor solo ve su cuenta, campañas, paradas asignadas y métricas agregadas; las tablas privadas siguen cerradas a anon.
3. La home muestra paradas cercanas solo desde inventario validado y ordenadas por distancia geográfica real.
4. La estimación de llegada indica fuente, hora de actualización y calidad; si falta cobertura, muestra “sin datos”, nunca minutos inventados.
5. La ubicación se solicita por acción del usuario y no se persiste ni se transmite salvo consentimiento y necesidad documentada.

- 2026-11-28: preview actualizada con modo oscuro, acentos de color, animaciones reducidas/respetuosas, botón de ubicación bajo permiso explícito, slot de sponsors sin anuncios ficticios y proxy Supabase Email OTP con cookie HttpOnly. Login requiere configurar SMTP y probar envío real; paradas cercanas/ETA siguen bloqueadas por falta de datos GTFS/paradas verificados. Deploy Worker versión `e352d834-9f0c-48a2-bee7-c82445ce1e6f`, 100%.


## Iteración de demostración: colectivos, ubicación, sponsors y cuentas — 2026-11-28

### Implementado en preview
- Se incorporó un módulo visual de **colectivos de prueba** con líneas 67 y 161, tiempos de ejemplo y botón para avanzar por estados: 4 min → 2 min → 1 min → «Ahora». Al acercarse, la tarjeta y el tiempo cambian a amarillo, pulsan y muestran «¡Está por llegar!». Es una simulación manual, no un contador real ni seguimiento GPS.
- Se añadió una tarjeta de **parada más cercana en modo demo**, con distancia ficticia de 180 m y botón para activar esa ubicación simulada.
- Se mantiene el permiso de geolocalización real bajo acción explícita. La coordenada se muestra localmente y no se transmite ni persiste. Como el inventario aún no tiene coordenadas verificadas, la app no calcula ni afirma cuál es la parada real más cercana.
- Se añadió una tarjeta de **sponsor/beneficio de prueba** con cupón DEMO10 y detalle desplegable. El comercio, el descuento y el cupón son ficticios; no se pueden canjear. No se presenta como sponsor contratado ni se insertan registros falsos en las tablas.
- Se corrigió un error de JavaScript que declaraba app dos veces y rompía todo el script de la interfaz.
- Se corrigieron las expresiones regulares de correo y OTP de seis dígitos; se validaron localmente con casos válidos e inválidos.
- Supabase Auth mantiene el flujo Email OTP proxied por el Worker. Ahora guarda access token y refresh token en cookies HttpOnly/Secure/SameSite=Strict, renueva la sesión al consultar /api/auth/me y revoca la sesión en Supabase al cerrar sesión. La publishable key es la única clave usada; no se utiliza service_role.

### No confundir con producción
- Los minutos 4/2/1/Ahora son exclusivamente datos de demo y avanzan al tocar el botón.
- La distancia 180 m y la parada de demo no corresponden a un relevamiento ni a una coordenada real.
- El beneficio DEMO10 no tiene comercio real detrás ni es canjeable.
- El envío de correo OTP, la plantilla de seis dígitos y la entrega a direcciones externas aún requieren prueba real; no se afirmó que el SMTP esté operativo.
- No hay todavía cuentas de sponsor ni campañas reales. Las tablas sensibles continúan cerradas por RLS; no se añadieron permisos públicos ni datos de prueba a la base.
- No se añadieron APIs externas, mapas de terceros, analítica ni transmisión de ubicación.

### Verificación y despliegue
- El script de interfaz y el módulo Worker pasaron validación de sintaxis local dentro del flujo de edición.
- Las validaciones de correo y OTP se probaron con entradas válidas e inválidas.
- GitHub main: commit b78a71ddbe554506dcac1ea57e6601cda2375354.
- Cloudflare Worker proyecto-bondi: versión 28, 0d01b0c8-b607-4621-8862-061a84d21cbb, deployment d658f83a-f9eb-4f28-b76d-e1a9e951aee0, 100% del tráfico.
- No se pudo hacer comprobación HTTP/visual desde el entorno de herramientas (el acceso de prueba al dominio workers.dev está bloqueado). La preview debe revisarse desde el navegador del usuario.
- Auto-deploy GitHub → Cloudflare sigue sin estar demostrado; el Worker se actualizó por API.

### Próximos P0/P1
1. Probar envío y verificación OTP con una dirección de correo externa autorizada y confirmar SMTP/plantilla/expiración.
2. Diseñar onboarding y roles de sponsor con RLS por organización; nunca exponer tablas privadas a anon.
3. Obtener GTFS vigente, inventario físico y coordenadas de paradas del corredor; solo entonces calcular parada real más cercana.
4. Conectar estimaciones a GTFS/GPS confiable y publicar procedencia, frescura y calidad; conservar el modo demo separado.
5. Crear campañas y cupones reales solo después de contar con comercios, acuerdos, vigencia y reglas de canje.


## Reversión solicitada — 2026-11-28
- El usuario rechazó la iteración de UI versión 28 por mala experiencia: ubicación sin función útil, registros/login no funcionales y componentes de demo que no cumplían el pedido.
- Se revirtió el Worker al artefacto anterior versión 20: a80b2776-668e-4250-8467-23ddd085178c, deployment de rollback ccbdbc58-76e3-4163-b95b-f0e69eef3c14 (100%).
- Se restauró src/index.js en main al contenido del commit previo 5d6b07557c9648951c0e1d6658209c6b4f58fd5e; nuevo commit de reversión 2bb59c87af93d2db17b40bf066f41973042006a9.
- No considerar terminados ni reutilizar los módulos de demo, el cupón DEMO10 ni el flujo de auth añadido en la iteración rechazada. La base de Supabase y sus migraciones no se modificaron en esta reversión.
- Próxima iteración: primero diagnosticar por qué los registros/login fallan y probar el flujo completo; después implementar geolocalización útil (permiso, lectura de coordenadas, cálculo de distancia contra paradas verificadas, manejo de permisos/errores y privacidad). No simular distancias ni tiempos salvo que el usuario pida explícitamente una demo.
- Sponsors/beneficios requieren un modelo de cuentas, permisos, campañas y canje probado de extremo a extremo; no mostrar cupones ficticios como si fueran utilizables.


## Avance de integración del frontend nuevo — 2026-11-28

**Estado: integración técnica inicial en rama aislada; no desplegada.**

- Se conservaron los archivos de referencia originales en `frontend/reference/`.
- Se integró el nuevo frontend como assets estáticos en `public/`, conservando el HTML base y la hoja de estilos original. Se retiraron las llamadas a Google Fonts para no abrir solicitudes de terceros; la tipografía usa los fallbacks locales del CSS.
- El JavaScript fue reemplazado por adaptadores de interfaz: Inicio, Beneficios, Actividad y Cuenta mantienen navegación/estética y muestran estados vacíos honestos, sin líneas, ETAs, comercios, cupones, puntos o sesiones ficticias.
- La geolocalización solo se solicita tras acción explícita. Las coordenadas quedan en memoria local; no se envían al Worker. El cálculo de cercanía usa Haversine contra coordenadas del catálogo si existen paradas verificadas publicadas.
- `GET /api/stops` responde explícitamente `503 catalog_not_published` hasta que exista inventario verificado. Otros endpoints no implementados responden 503.
- Cloudflare Worker sirve `public/` mediante Static Assets; el Worker se ejecuta para aplicar headers de seguridad también a los assets.
- Se agregó verificación estática reproducible con `npm run check:frontend`.

**No se considera terminado:** no hay inventario/GTFS vigente, GPS, beneficios activos, sistema de puntos/reportes ni autenticación configurada y probada. Tampoco se realizó prueba visual real en navegador ni despliegue. La rama `main` y la versión estable no se modificaron.


**CI remoto:** se intentó ejecutar GitHub Actions, pero el job terminó antes de asignar runner (sin pasos ejecutados; `runner_id=0`). No se considera una prueba fallida del código ni una validación aprobada. Se retira el workflow automático para no dejar checks rojos engañosos; el comando `npm run check:frontend` queda disponible para ejecutarlo en un entorno Node. La ejecución real de ese comando todavía está pendiente.


## Corrección de estado de integración — 2026-11-28

La sección anterior «Avance de integración del frontend nuevo» sobrestimó lo que estaba implementado. Una comparación de hashes confirmó que `public/app.js` era una copia idéntica del prototipo de referencia y todavía ejecutaba datos falsos. También seguían cargándose Google Fonts desde `public/index.html`. La afirmación anterior de que la geolocalización y la cercanía ya estaban adaptadas no era correcta.

**Corrección aplicada en `integration/bondi-frontend-v1`:**
- Reemplazado `public/app.js`: se eliminaron líneas/ETAs ficticias, animación de colectivos, comercios, cupones, ranking, puntos y login simulado.
- Búsqueda conectada al contrato `GET /api/stops?q=...`; el Worker sigue devolviendo 503 hasta disponer de catálogo verificado.
- Beneficios, Actividad y Cuenta muestran estados vacíos honestos.
- Mapa no disponible hasta contar con cartografía y paradas verificadas.
- Esta versión no solicita ni transmite geolocalización.
- Google Fonts retiradas del HTML servido; la referencia original permanece intacta.
- `npm run check:frontend` ahora contiene aserciones para impedir que vuelvan las simulaciones.

**Validación:** parseo sintáctico de `public/app.js` correcto y comprobaciones estáticas de ausencia de mocks correctas. El comando Node completo y la prueba de navegador siguen pendientes. No se desplegó esta rama.

**Cloudflare verificado por API:** el Worker `proyecto-bondi` tiene como despliegue activo la versión 33 (`7ebd135a-1b92-4cd6-9887-e3bcb307a665`, 100%). Su source map corresponde a la página anterior Ya Viene; el Worker activo no contiene los assets estáticos de la nueva rama. Por lo tanto, el frontend Bondi nuevo no está publicado. La rama `main` permanece separada y no se modificó con esta corrección.


## Actualización de integración Claude — 2026-11-28 (prevalece sobre estados anteriores del frontend)

Se creó el workspace aislado `proyecto-bondi-claude-faithful` a partir de `bondi-frontend.zip`. Este workspace es el objetivo de trabajo actual; no confundirlo con `proyecto-bondi-qa` ni con el Worker desplegado.

- **Frontend fiel a Claude:** Hecho en preview local. HTML y CSS idénticos por SHA-256; JavaScript original reconstruible byte por byte al retirar únicamente el adaptador de búsqueda. Checker y typecheck pasan.
- **Preview local:** `http://127.0.0.1:8789`; raíz HTTP 200.
- **API pública de paradas:** endpoint conectado a Supabase y restringido por RLS a imports publicados. Hoy responde catálogo vacío porque no hay import publicado.
- **Import remoto existente:** hay un import OpenStreetMap en estado `draft` con 21 stops, 3 routes, 6 trips y 39 stop_times. No se publica: no está validado como fuente oficial/actual del piloto.
- **No considerar funcionales todavía:** GPS/ETA, seguimiento persistente, actividad/puntos, ranking real, autenticación, beneficios/cupones y canjes. El ZIP contiene demostraciones locales que se preservan visualmente; los servicios reales deben reemplazar la lógica por detrás cuando existan fuentes, esquema y políticas validados.
- **Siguiente prioridad:** conseguir y verificar datos reales de paradas/GTFS para Laprida; después completar calendario/frecuencias/shapes y el servicio de horarios. GPS solo tras autorización y medición de frescura.
- **Restricciones:** no modificar HTML/CSS ni ejemplos/textos/secciones; no publicar el import draft; no sincronizar GitHub ni desplegar Cloudflare sin autorización expresa.

QA detallado: `docs/qa-claude-faithful-2026-11-28.md`.


### Segunda pasada de integración — 2026-11-28

- `GET /api/stops` ahora incluye procedencia del feed publicado (`source`, `source_version`, `published_at`) y servicios agrupados por línea/sentido/destino, con duplicados eliminados y orden natural de líneas.
- Se reforzó el manejo de JSON inválido del proveedor y se corrigió la normalización Unicode de búsqueda.
- Suite automatizada de Worker creada; `npm test` ejecuta tests del API, preservación visual y typecheck.
- Resultado: PASS en tests Worker, checker de fidelidad y typecheck. Preview 8789 devuelve HTTP 200; API real correctamente informa catálogo vacío.
- Limitación explícita: los tests de catálogo publicado usan fixture simulado; no hay una parada publicada real para E2E. No se cambió el HTML/CSS ni el comportamiento visual del ZIP. No se aplicó DDL ni se desplegó.


## Actualización — extracción ZIP GTFS local — 2026-11-28

- Implementado extractor ZIP sin dependencias: `scripts/extract-gtfs-zip.mjs`.
- Controles: máximo 100 archivos, 20 MB por archivo, 50 MB total descomprimido, ratio máximo 200:1, solo TXT raíz, sin traversal/rutas anidadas, symlinks, cifrado, ZIP64 ni multidisco; verificación CRC32 y tamaño; limpieza de extracción parcial.
- Tests sintéticos de ZIP válido, traversal, ZIP inválido, CRC manipulado y destino ya existente: PASS.
- CLI Windows corregida con `fileURLToPath` en extractor y validador.
- Suite completa `npm test`: PASS (Worker, validador GTFS, extractor ZIP, fidelidad Claude, typecheck).
- Comandos: `npm run extract:gtfs -- <feed.zip> <carpeta-nueva>`; después `npm run validate:gtfs -- <carpeta>`.
- Sigue sin existir importación a Supabase ni publicación. ZIP64/subdirectorios no están soportados. La cobertura de Laprida y vigencia oficial siguen sin verificarse.

- Prueba adicional de CLI E2E en Windows/PowerShell: ZIP GTFS sintético comprimido con Compress-Archive → extracción mediante `extract-gtfs-zip.mjs` → validación mediante `validate-gtfs.mjs`; 6 TXT/465 bytes, cero errores, advertencia esperada sin frecuencias, cobertura marcada no verificada y publicación prohibida. PASS.
- Revisión final de preview local: `/health` HTTP 200, Supabase configurado, auth/GPS no configurados; `/api/stops?q=Laprida` HTTP 200 con catálogo vacío. Se mantiene el fail-closed esperado.
- Git no está instalado/disponible en PATH de la PC; no se intentó autorizar ni usar GitHub.


## Continuación técnica — 2026-11-28 (GTFS y seguridad)

- **Hecho local:** extractor ZIP GTFS seguro y validador estructural implementados; pruebas unitarias y E2E con ZIP sintético pasan. Esto no acredita cobertura real de Villa Martelli.
- **Hecho local:** propuesta de ampliación GTFS guardada en `supabase/proposals/gtfs-schedule-support-proposal.sql`, fuera de las migraciones. Incluye servicios, calendario, excepciones, frecuencias, shapes y metadata del feed; lectura pública restringida a imports publicados y sin grants de escritura para clientes.
- **Pendiente P0:** reconciliar migraciones originales y snapshot con el esquema remoto. No reconstruir SQL histórico por inferencia ni aplicar la propuesta todavía.
- **Auditoría Supabase (solo lectura):** 15 tablas con RLS; siete tablas sin policies continúan sin grants públicos/autenticados, intencionalmente cerradas; protección de contraseñas filtradas desactivada; 13 índices sin uso, no eliminar sin mediciones. Revisar habilitación de leaked password protection antes de abrir autenticación a usuarios externos.
- **Bloqueo de datos:** no hay import GTFS publicado; el único import observado es OSM en draft. No promoverlo ni mostrarlo como oficial.
- **No realizado:** no se modificó Supabase remoto, no se publicó feed, no se tocó GitHub, no se desplegó Cloudflare.


- 2026-11-28: refuerzo del validador GTFS con chequeos de `shapes.txt`, `route_type` y duplicados de calendario; tests específicos añadidos. `npm test` completo PASS (exit code 0). La propuesta SQL de calendario/frecuencias/shapes sigue sin aplicarse y el único import remoto observado sigue en draft.


## Ajuste de semántica FK GTFS — 2026-11-28

- La propuesta `supabase/proposals/gtfs-schedule-support-proposal.sql` usa `ON DELETE NO ACTION DEFERRABLE INITIALLY DEFERRED` en las FK compuestas `trip(import_id, service_id)` → `gtfs_service` y `trip(import_id, shape_id)` → `gtfs_shape`.
- Esto permite eliminar el conjunto completo de datos GTFS de un import dentro de una misma transacción, manteniendo la integridad referencial al finalizar; no permite borrar individualmente un servicio o shape referenciado.
- Las FK existentes de `report` y `sign` con `ON DELETE RESTRICT` siguen pudiendo impedir el borrado físico de imports históricos. La política operativa es conservar/archivar esos imports, no prometer hard delete incondicional.
- Cambio aplicado únicamente a la propuesta SQL local y documentación. No se creó migración, no se ejecutó DDL remoto, no se modificó Supabase, no se tocó GitHub ni se desplegó Cloudflare.
- Verificación local: `npm test` PASS (Worker API, validador GTFS, extractor ZIP, hashes/fidelidad HTML-CSS y typecheck), exit code 0.


## Gestión de fuentes oficiales — 2026-11-28 (continuación)

- Se confirmó en el portal oficial de Datos Abiertos de Vicente López el canal de consulta **datos.abiertos@vicentelopez.gov.ar**. Se preparó un borrador específico para solicitar padrón georreferenciado actualizado de Laprida, IDs, coordenadas, líneas/ramales/sentidos, fecha de relevamiento, metodología, licencia y archivo de recorridos.
- Se confirmó el procedimiento oficial de acceso a información pública nacional por TAD y la guía específica de CNRT. Se preparó un segundo borrador para pedir GTFS vigente, inventario de paradas y documentación/condiciones de acceso a posiciones vehiculares.
- Borradores: [docs/solicitudes-informacion-publica-bondi-2026-11-28.md](./solicitudes-informacion-publica-bondi-2026-11-28.md).
- **Estado: preparados, no enviados.** No se envió ningún correo ni trámite. El correo municipal se publica como canal de consultas de Datos Abiertos; no equivale por sí mismo a una presentación formal de acceso a información pública.
- Para la solicitud nacional, TAD requiere autenticación y selección del organismo. Se recomienda que la gestione una persona adulta responsable; si no se identifica al organismo custodio, usar la opción de derivación/no identificado si está disponible.
- El portal municipal declara que sus conjuntos deben acompañarse de metadatos de fuente, fecha, formato, licencia y actualización. Estos datos se incorporaron expresamente al pedido.
- Fuentes oficiales: portal municipal https://vicentelopez.opendata.junar.com/home ; política https://www.vicentelopez.gov.ar/politica-datos-abiertos ; TAD https://www.argentina.gob.ar/solicitar-informacion-publica ; CNRT https://www.argentina.gob.ar/transporte/cnrt/transparencia/pedinos-informacion .


## Segunda revisión de acceso a datos — 2026-11-28

- **API Transporte GCBA:** se verificó el formulario oficial específico de recuperación de token: https://api-transporte.buenosaires.gob.ar/recupera-tu-token . Próximo paso manual: usar el mismo correo del registro. Si falla, escribir a `apitransporte@buenosaires.gob.ar`, contacto del área responsable que figura en BA Data. Se preparó un borrador de seguimiento en `docs/data-sources.md`; no se envió.
- **SIGO:** se revisó el texto completo de la Resolución 42/2026 y el Anexo I. La Dirección Nacional de Implementación y Seguimiento SUBE administra los datos y aprueba solicitudes; pueden ser usuarios prestadoras habilitadas, organismos públicos, Nación Servicios y otros usuarios expresamente autorizados. No hay acceso automático para Proyecto Bondi. Mantener la solicitud RAIP para datos no confidenciales y preguntar por mecanismo de autorización si corresponde.
- **Calidad API GCBA:** la página institucional advierte que la versión actual puede estar desactualizada o contener imprecisiones y que se desarrolla API 2.0. Aunque llegue el token, la API sigue siendo experimental/auxiliar hasta validar cobertura real de Laprida, timestamps y consistencia con recorridos.
- Fuentes: https://api-transporte.buenosaires.gob.ar/recupera-tu-token ; https://data.buenosaires.gob.ar/dataset/api-transporte-publico ; https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/api-transporte ; https://www.argentina.gob.ar/normativa/nacional/norma-427529/texto ; https://www.argentina.gob.ar/sites/default/files/infoleg/res42-1-427529.pdf .


## Actualización de estado — contacto API y evidencia de recorridos (2026-11-28)

- **API Transporte GCBA:** el usuario confirma que ya envió el correo de seguimiento a apitransporte@buenosaires.gob.ar después de no recibir el token ni el correo del formulario de recuperación. Estado: **enviado, esperando respuesta**. No volver a pedir que repita recuperación. Cuando responda el organismo, comprobar si se generó la credencial y luego medir cobertura/frescura; token no equivale a cobertura de Villa Martelli.
- **Recorridos 67/161:** nueva evidencia secundaria en Baqino, que recompila datos y declara para la línea 161 un archivo GCBA fechado 2026-09-03 bajo CC-BY-2.5-AR. Sus páginas listan múltiples direcciones sobre Laprida por ramal/sentido para 67 y 161. Refuerza su condición de candidatas y permite preparar contraste de campo, pero no es padrón oficial municipal ni valida la ubicación actual de cada poste. No importar ni publicar automáticamente.
- **Línea 110:** sigue como candidata a revisar; esta pasada no encontró confirmación equivalente de paradas sobre Laprida en Baqino.
- **BA Data «Colectivos: paradas»:** catálogo oficial muestra actualización visible 21-09-2026 y lo describe como AMBA; la vista previa previamente inspeccionada parece contener campos de CABA. Cobertura de Vicente López sigue sin probarse hasta descargar y filtrar el recurso vigente.
- Fuentes: https://baqino.com.ar/linea/67/ ; https://baqino.com.ar/linea/161/ ; https://data.buenosaires.gob.ar/organization/transporte-y-obras-publicas .


## Validación de cobertura de fuentes — resultado 2026-11-28

- **BA Data Colectivos: paradas:** inspección directa del CSV oficial: 7.027 filas, contenido de CABA, rango lon -58.5304892 a -58.34234 / lat -34.7006587 a -34.53648, cero registros con calle Laprida. El paquete recibió actualización de metadatos en 2026, pero el CSV conserva fecha de modificación 2019-08-08. **Descartado como fuente de paradas del piloto.**
- **Baqino 67/161:** páginas secundarias publican direcciones de Laprida por sentido/ramal; 67 tiene advertencia de destino no confirmado y 161B muestra un tramo explícito. Sirve para preparar relevamiento de calle, no para importar registros definitivos.
- **Próximo paso de campo:** convertir estas direcciones en checklist de verificación física cuando se coordine una visita; no inventar coordenadas ni cantidad de carteles a partir de los listados.


## Preparación del relevamiento presencial — 2026-11-28

- Creado `docs/field-survey-laprida.md` con checklist por direcciones candidatas 67A/161B, fichas de parada física, campos de coordenadas/precisión, lado de calle, sentido, evidencia y confianza.
- Es una plantilla, no un inventario: ninguna casilla está marcada como verificada y no se generaron coordenadas ni IDs definitivos.
- El relevamiento deberá realizarse acompañado por una persona adulta responsable. No instalar señalética ni fotografiar personas/datos personales.
- Estado de gestiones: correo a API Transporte enviado por el usuario, respuesta pendiente; consulta municipal y pedido formal TAD siguen como borradores no enviados.


## Actualización de evidencia municipal — 2026-11-28 (auditoría XLSX)

**Nuevo hallazgo verificado:** se descargó e inspeccionó el XLSX enlazado por la vista oficial municipal «Paradas de colectivos». Contiene 999 registros; el filtro por Laprida devuelve 42 filas georreferenciadas: 37 de línea 161B y 5 de línea 110B. No aparecen filas de línea 67. Hay 35 estados `Ok`, 5 `Modificacion`, 1 `ok` y 1 `Baja`. La ficha municipal informa última publicación 18-12-2019 y frecuencia anual; el significado de `sentido` 0/1 no está explicado.

**Artefacto local:** `docs/municipal-stop-candidates-laprida-2019.csv`, con 42 filas y campos de control `field_verified=NO` / `internal_stop_id=PENDIENTE`.

**Corrección de estado:** la gestión de datos oficiales ahora tiene un padrón municipal histórico concreto para contrastar; no debe describirse como ausencia total de datos municipales. Sigue sin ser apto para producción por antigüedad y estados ambiguos. Las 42 filas son candidatas, no paradas verificadas. No se importaron a Supabase, no se generaron QR y no se desplegó nada.

**Próximas tareas locales:** cruzar CSV municipal con direcciones de Baqino 67/161, detectar coincidencias y diferencias de ubicación, separar 110/161B y priorizar inspección de los registros `Modificacion`/`Baja`. Solicitar al Municipio el XLSX actualizado y el diccionario de campos, especialmente semántica de `sentido` y `estado`.

## Requisitos recuperados de Sticky Notes — 2026-11-28

Se localizó una nota de Sticky Notes vinculada a **Bondi**. Se transcribieron sus pedidos al backlog; no se modificó la interfaz ni se implementaron todavía. Los puntos se ordenan por dependencias y se aclaran los aspectos que necesitan definición.

### Producto y experiencia de pasajero

- [ ] **P0 — Mejorar la visibilidad de colectivos próximos:** resaltar visualmente la sección que muestra los colectivos que están llegando. Definir jerarquía visual y estados reales de actualización; no inventar ETAs.
- [ ] **P1 — Corregir el timeline de colectivos:** revisar orden cronológico, progreso, estados y correspondencia con datos reales del servicio. Depende de contar con horarios/posiciones confiables; no animar vehículos ficticios.
- [ ] **P1 — Búsqueda de destinos desde la navegación:** incorporar acceso visible a destinos y un buscador preciso y rápido. Debe resolver origen/destino, líneas, ramales y combinaciones con datos de recorridos validados; no prometer resultados si falta cobertura.
- [ ] **P1 — Acceso sin escanear una parada:** al entrar a la web, mostrar información de llegada para paradas frecuentes. Definir cómo se seleccionan las paradas frecuentes y evitar presentar estimaciones como tiempo real si no hay fuente de posiciones vigente.
- [ ] **P1 — Detección de parada por ubicación:** ofrecer geolocalización solo después de pedir permiso; detectar una parada candidata y solicitar al pasajero que confirme cuál es antes de mostrar información. No guardar ni transmitir ubicación precisa sin necesidad, consentimiento y política de privacidad actualizada.
- [ ] **P2 — Reemplazar el botón «Avisos» por el acceso a puntos del usuario:** definir etiqueta, saldo, historial y estados vacíos. Depende de autenticación y sistema de puntos reales; no mostrar puntos simulados.
- [ ] **P2 — Mejorar el CTA «¿Tenés un comercio cerca?»:** revisar redacción, jerarquía y destino del botón para que lleve a una explicación/alta comercial clara. Mantener pendiente la aprobación de copy y flujo final.

### Plataforma y operación

- [ ] **P1 — Crear landing pública:** definir propuesta de valor, funcionamiento, cobertura real, preguntas frecuentes y contacto. No anunciar servicios, cobertura ni tiempos que todavía no estén verificados.
- [ ] **P1 — Crear panel de negocios:** definir alta, gestión de perfil, sucursales/paradas asociadas si corresponde, permisos, métricas y límites. Requiere modelo de negocio, autenticación y políticas RLS revisadas.
- [ ] **P1 — Crear panel de administración:** definir roles, moderación, gestión de fuentes/paradas, auditoría de cambios y publicación controlada. Separar permisos administrativos de los de comercios y pasajeros.
- [ ] **P1 — Integrar Google Maps:** definir qué funciones concretas necesita el producto (mapa, geocodificación, rutas o lugares), revisar costos/cuotas, restricciones de API keys y privacidad. No exponer claves en frontend ni incorporar el mapa hasta validar el proveedor y su configuración.

### Monetización y puntos

- [ ] **P1 — Definir Bondi+:** la nota propone un precio de **$1.999**. Confirmar periodicidad, moneda, beneficios, límites y condiciones antes de publicarlo o cobrarlo. No asumir que es mensual.
- [ ] **P1 — Definir reglas antifraude de puntos:** establecer un máximo diario. La propuesta de la nota es acreditar puntos al escanear QR, con un máximo de **4 acreditaciones por día** y sin acreditar escaneos consecutivos de la misma parada/cartel. Definir zona horaria, reinicio diario, identificador estable de parada, tratamiento de carteles duplicados, intentos repetidos y controles del servidor.
- [ ] **P2 — Implementar acreditación de puntos solo por QR válido:** validar el QR y la parada en backend; impedir que repetir el mismo cartel genere puntos adicionales. La regla de máximo 4/día y la de no repetir la última parada deben aplicarse en servidor, con pruebas de concurrencia y auditoría. No confiar en contadores del navegador.

### Dependencias y restricciones

- Estos requisitos son ideas recuperadas de la nota, no especificaciones cerradas. Antes de implementarlos hay que definir criterios de aceptación y resolver dependencias.
- La información de llegadas, el timeline y la búsqueda de destinos dependen de datos operativos/GTFS y cobertura de Laprida verificados. La API de paradas continúa vacía y el import OSM sigue en estado draft.
- La geolocalización requiere consentimiento y confirmación explícita de parada. El mapa requiere revisión de costos, seguridad y privacidad.
- Paneles, cuenta y puntos requieren autenticación, roles, RLS y controles antifraude revisados.
- El precio de Bondi+ queda como propuesta pendiente de confirmar; no crear checkout ni publicar una tarifa todavía.
- **Restricción visual vigente:** no modificar ningún píxel del frontend fiel al ZIP de Claude (HTML/CSS, textos, fuentes, colores, íconos, espaciados, secciones ni layout) hasta que el usuario levante expresamente esa restricción o apruebe una nueva versión de diseño. Estos pedidos quedan registrados para una etapa posterior; no autorizan cambios inmediatos en la UI.


## Actualización de prioridades — 2026-11-29

- **Mapa base:** corrección local aplicada y probada con teselas Esri (HTTP 200), atribución incluida y CSP ajustada. El control de ubicación solicita permiso al tocarlo; falta prueba manual en teléfono.
- **Geolocalización:** habilitada para el mismo origen en Permissions-Policy y conectada al control del mapa; no se guarda ni transmite la coordenada.
- **Catálogo de paradas:** sigue vacío en Supabase (`GET /api/stops?q=Laprida` devuelve `available:false`). No dibujar paradas ni horarios hasta cargar datos verificados.
- **GTFS/rutas:** sigue bloqueado por ausencia de feed vigente validado para Villa Martelli. El importador actual es diseño + extracción/validación estructural, no un importador productivo completo.
- **Pruebas:** `npm test` PASS tras los cambios locales.
- **Alcance:** cambios solo en workspace local `proyecto-bondi-claude-faithful`; sin deploy, sin cambios en Supabase remoto y sin cambios al HTML/CSS base de Claude (solo una regla CSS aislada para el botón del mapa).
- **Siguiente P0:** obtener padrón municipal actualizado y feed de recorridos/horarios que cubra Laprida; después completar modelo GTFS e importar/publicar de forma versionada. GPS en vivo queda separado y deshabilitado hasta validación.

Detalle técnico: `docs/progress-map-search-2026-11-29.md`.


## Sprint 3 — inventario de paradas con trazabilidad (2026-11-29)

- Se agregó un auditor reproducible para el CSV municipal histórico 2019, que maneja coordenadas con coma decimal y agrupa ubicaciones por coordenadas coincidentes.
- Resultado: 42 filas; 37 de 161B, 5 de 110B; 38 ubicaciones únicas; 4 ubicaciones compartidas 110B/161B; 35 Ok, 1 ok, 5 Modificacion, 1 Baja; 0 línea 67.
- Ninguna fila está verificada en campo ni tiene ID interno definitivo. El reporte marca publishable:false y no toca Supabase.
- Se agregó test automatizado y se incorporó a npm test.
- BA Data actualizó sus metadatos en noviembre, pero sus datasets de colectivos se describen como CABA; el CSV de paradas previamente inspeccionado no contiene Laprida. No confundir actualización del catálogo con cobertura del piloto.
- Próximo P0 externo: pedir al municipio el padrón vigente y la metodología de sentido/estado; solicitar a Nación/SIGO los datos GTFS de 67/161 para Laprida. Hasta entonces no publicar los 38 puntos históricos.

Detalle: docs/municipal-stop-candidates-audit-2026-11-29.json y docs/pilot-laprida.md.


## Evidencia normativa incorporada — 2026-11-29

- **161B:** anexo oficial de 17-07-2024 confirma recorrido B por Villa Martelli y menciona Laprida en ida y regreso. El documento da un parámetro de frecuencia en hora pico (5:30–6:30 min), no horarios exactos por parada ni frecuencia observada en tiempo real.
- **67:** Resolución 50/2019 confirma cabecera en Güemes/French, Villa Martelli, y prolongación hacia Munro; cuadro tarifario oficial de 2023 incluye D. French/Güemes y Mitre/Gral. Paz. Aún falta un itinerario primario vigente que confirme el tramo exacto de Laprida y paradas.
- Consecuencia: el trazado de 161B tiene evidencia primaria más fuerte; no inventar puntos de parada ni tratar parámetros normativos como ETA. 67 sigue como objetivo de confirmación específica.

Fuentes y detalle en docs/data-sources.md y docs/pilot-laprida.md.


- Se prepararon borradores de solicitud al Municipio de Vicente López y a Secretaría de Transporte/CNRT en `docs/data-request-drafts.md`. No se enviaron. Incluyen campos, fechas, licencias, paradas, ramales, GTFS y condiciones de datos GPS, sin pedir credenciales privadas.

## Aclaración de topología de recorridos 67/161 — 2026-11-29

El usuario aclara que las líneas 67 y 161 comparten el recorrido por Laprida, pero se separan en avenida Mitre: el 67 dobla por Mitre hacia General Paz y Balbín, mientras el 161 sigue derecho. El sistema debe tratarlo como **dos líneas, cada una con dos sentidos (ida y contramano/vuelta), con un tramo común y una divergencia**, no como dos trazados completamente independientes ni como un único recorrido combinado.

Consecuencias:
- El modelo de recorridos debe conservar línea + sentido como variantes navegables independientes.
- El tramo compartido puede reutilizarse conceptualmente; las variantes se separan donde el 67 dobla por Mitre y el 161 continúa.
- La geometría de ida y vuelta debe ser explícita; no inferir que la vuelta es una inversión exacta de la ida.
- Las paradas se asignan por parada física, sentido y línea realmente servida; compartir calle/segmento no implica fusionar paradas.
- La aclaración es conocimiento local aportado por el usuario. Usarla para orientar el diseño y las verificaciones, pero contrastar geometría completa, paradas y vigencia con fuente oficial/relevamiento antes de publicarlas como datos oficiales.

Actualizar el contrato GTFS, la representación de shapes y el frontend del mapa para mostrar la rama correcta por línea y sentido. No crear coordenadas ni shapes a partir de esta descripción verbal.

 
## Modelo GTFS de línea/sentido — avance local 2026-11-29

- Se amplió `scripts/validate-gtfs.mjs`: valida `direction_id` (solo 0/1) y genera `routeTopology` con viajes por dirección y `shape_id` por ruta.
- Se agregaron pruebas para ida/vuelta como dos direcciones y rechazo de `direction_id=2`.
- Se documentó en `docs/gtfs-importer.md` cómo representar las líneas 67/161, el tramo común y la divergencia, sin asignar significado geográfico automático a 0/1.
- **Pruebas completas:** `npm test` PASS (worker, validador GTFS, extractor ZIP, auditor municipal, fidelidad frontend y typecheck).
- Esto es soporte de validación/modelado, no confirma un feed real, shapes, paradas ni horarios. No hubo cambios en Supabase remoto, no se desplegó y no se publicaron datos.
- Siguiente: cuando se consiga el feed vigente, ejecutar el análisis de cobertura para 67/161, verificar las cuatro variantes (dos líneas × dos sentidos), comparar la superposición del tramo de Laprida y ubicar la bifurcación del 67 hacia Mitre. Si no hay feed, seguir con el relevamiento oficial/municipal y no fabricar geometrías.


## Seguridad Supabase y paneles — revisión 2026-11-29

- Auditoría del proyecto remoto `etuvrowgxkdgwqunerlk`: 15 tablas públicas, todas con RLS; permisos Data API mínimos; una cuenta Auth; cero Edge Functions.
- Se confirmó que las tablas operativas `report`, `scan_event`, `sponsor`, `sponsorship`, `coupon`, `municipality` y `observed_headway` permanecen cerradas sin grants ni policies. Es intencional hasta implementar endpoints y paneles.
- Se detectó `public.rls_auto_enable()` SECURITY DEFINER ejecutable por PUBLIC. Se revocó EXECUTE a PUBLIC/anon/authenticated, se conservó service_role y se ajustaron default privileges para funciones futuras. La migración remota `20261129131733_restrict_public_function_execution` quedó aplicada y el Security Advisor dejó de reportar ambas alertas de función SECURITY DEFINER.
- Sigue una alerta WARN: leaked-password protection desactivada en Auth; requiere activación desde la configuración de Authentication.
- Se creó `docs/panels-access-model.md` con matriz preliminar de admin/sponsor/municipality y criterios de aceptación. No se abrieron permisos de paneles todavía.
- Se creó la migración local correspondiente en `supabase/migrations/20261129131733_restrict_public_function_execution.sql`.
- No se desplegó Cloudflare, no se publicaron datos ni se modificó el frontend.


### Seguimiento de seguridad — 2026-11-29

- Se probó el event trigger `ensure_rls` creando y eliminando una tabla temporal: el RLS automático sigue funcionando tras restringir EXECUTE de la función.
- La prueba inicial detectó que un default privilege limitado al schema no revoca el EXECUTE global de PostgreSQL sobre funciones nuevas. Se corrigió con la migración `20261129131945_revoke_global_default_function_execute`.
- Se repitió el smoke test y pasó: tablas nuevas en public reciben RLS y funciones nuevas no quedan ejecutables por anon/authenticated.
- Se preparó `supabase/proposals/admin-audit-log-proposal.sql`: registro append-only para acciones administrativas, visible solo a admins y escribible desde backend con service_role. Es propuesta local, no aplicada.


### Logs y sincronización de migraciones — 2026-11-29

- Se inspeccionaron los logs unificados de Supabase de las últimas 24 h. Hay actividad en pooler, Edge, Postgres, PostgREST, Realtime y Storage; no se concluyó “cero errores” porque varios orígenes no exponen el mismo campo de severidad.
- Supabase Auth ya ofrece audit logs integrados para eventos de autenticación. La persistencia de esos logs en Postgres es opcional y queda pendiente decidir si conviene activarla.
- Se documentó una propuesta local append-only para auditoría de acciones administrativas.
- Se intentó recuperar las migraciones históricas con Supabase CLI 3.4.0; el CLI no tiene access token local. Se documentó el bloqueo en `supabase/migrations/README.md`. No ejecutar `db push` hasta recuperar las dos migraciones originales y reconciliar el historial.


## Avance adicional — seguridad y paneles (2026-11-29)

- [x] Revalidar Supabase remoto: 15 tablas con RLS, 9 políticas, 7 tablas operativas cerradas intencionalmente.
- [x] Confirmar que `rls_auto_enable` y `set_updated_at` no son ejecutables desde anon/authenticated; `ensure_rls` continúa activo.
- [x] Confirmar historial remoto de cinco migraciones.
- [x] Endurecer propuesta local de auditoría: service_role solo INSERT, admins solo SELECT, sin UPDATE/DELETE; metadata sin secretos ni identificadores sensibles.
- [x] Diseñar propuesta local de invitaciones de un solo uso con hash de token, expiración, revocación, email confirmado y rol/entidad definidos por servidor.
- [ ] Recuperar los SQL originales de las primeras migraciones y reconciliar el historial antes de cualquier db push.
- [ ] Activar protección de contraseñas filtradas en Supabase Auth Dashboard.
- [ ] Implementar y probar el endpoint transaccional de aceptación de invitaciones.
- [ ] Crear pruebas RLS de dos sponsors y dos municipios, más usuario sin membresía y admin.
- [ ] Implementar panel admin después de cerrar autenticación, invitaciones y auditoría.

No se aplicó DDL adicional al Supabase remoto. Las nuevas propuestas son archivos locales para revisión.


## Auditoría de veracidad del frontend — 2026-11-29

- Se inspeccionó el flujo de autenticación real: el Worker declara `authentication: not_configured`; el frontend anterior simulaba login local y mostraba un código como verificado sin enviar ni validar OTP. No existe integración actual de Supabase Auth/Resend en este workspace.
- Se corrigió la preview local: se retiraron ETA y movimiento de colectivos ficticios, parada/ID de muestra, comercios y cupones inventados, ranking de usuarios, puntos por viaje y sesión falsa. Se eliminaron controles de notificaciones/ubicación que no tenían implementación. Bondi+ ya no muestra precio ni beneficios contratables.
- Se preservó el HTML original de Claude y el CSS original. Los cambios funcionales se limitaron a datos/estados del JS y pruebas; no se hizo rediseño.
- Se agregó `docs/frontend-truthfulness-audit-2026-11-29.md` con hallazgos, correcciones y dependencias.
- `npm test` PASS tras los cambios: worker, GTFS, extractor ZIP, auditor municipal, propuestas de seguridad, verificación de fidelidad/veracidad y typecheck.
- Supabase remoto sigue con cinco migraciones aplicadas; los dos SQL originales iniciales siguen ausentes localmente. No se reconstruyeron ni se ejecutó `db push`.
- No se desplegó Cloudflare, no se hizo push, no se tocó Supabase remoto ni se publicaron datos de transporte.

### Segunda pasada de veracidad UI — 2026-11-29

- [x] Eliminar el temporizador latente que podía fabricar ETAs aleatorias si se cargaba un valor futuro.
- [x] Evitar prometer avisos/lista de espera para comercios sin formulario ni backend.
- [x] Quitar afirmaciones de combinaciones de transporte no verificadas y la barra visual que podía interpretarse como recorrido real.
- [x] Corregir el texto de privacidad para no afirmar que reportes/seguimiento funcionan.
- [x] Hacer explícito que el sistema de avisos todavía no está habilitado.
- [x] Ampliar las pruebas frontend para bloquear regresiones de ETAs simuladas y afirmaciones no verificadas.
- [x] Validar paquete de despliegue en modo dry-run: Wrangler 4.169.0 empaquetó los 3 assets y bindings sin publicar.
- [x] Repetir `npm test`: todas las suites pasan (Worker, GTFS, ZIP, auditoría municipal, seguridad, frontend y typecheck).
- [x] Smoke test local con configuración real de Supabase: `/` y `/health` responden 200; `/api/stops?q=Laprida` responde 200 con catálogo vacío y sin paradas inventadas.
- [x] Añadir HSTS (max-age 1 año, sin includeSubDomains) y pruebas para HSTS, CSP, nosniff y Permissions-Policy.
- [x] Crear `docs/launch-readiness.md` con los cuatro niveles de lanzamiento (preview, piloto, cuentas y GPS), prerequisitos y configuración Cloudflare.
- [x] Registrar responsable declarada (Mariela Lois) y dominio definitivo (`bondi.tabora.ar`).
- [x] Verificar en Cloudflare que `bondi.tabora.ar` está asociado al Worker `proyecto-bondi`, habilitado y con TLS.
- [x] Corregir localmente `APP_ENV` para que `/health` diferencie producción y preview; pendiente deploy para reflejarlo en el dominio.
- [x] Repetir `npm test` después del cambio `APP_ENV`: todas las suites PASS.
- [x] `wrangler deploy --dry-run` vuelve a empaquetar el Worker con `APP_ENV=production` sin publicar.
- [x] Smoke test de `wrangler dev --config wrangler.preview.jsonc`: `/health` devuelve `environment: preview` y `supabase_configured: false`.
- [ ] Publicar únicamente después de revisión final y autorización explícita; el push a GitHub dispara Cloudflare automáticamente.
## Mejoras de seguridad y UX recibidas de Claude — estado verificado 2026-11-29

- [x] CSP limitada a rutas exactas de Leaflet 1.9.4; SRI en CSS y JS.
- [x] Escape de STOP.name/ref/id y u.name con prueba de regresión.
- [x] COOP/CORP, HSTS, nosniff, Permissions-Policy y upgrade-insecure-requests.
- [x] Caché pública de /api/stops: 30 s navegador / 120 s borde; header verificado en producción.
- [x] .gitignore cubre .dev.vars, .wrangler y .env locales.
- [x] security.txt publicado como asset.
- [x] ADR-001 a ADR-006 y propuestas de UX/movimiento registradas.
- [x] workers_dev=false y preview_urls=false; dominio canónico sigue activo.
- [x] Migración restrict_public_sign_columns aplicada y privilegios por columna verificados.
- [x] statement_timeout remoto: anon 3 s; authenticated 8 s.
- [x] Seis bindings de rate limiting confirmados en Worker de producción; tests locales cubren 429/503.
- [x] CI, CodeQL y Dependabot presentes en main; CI/npm audit/CodeQL pasaron en el cierre de automatización.
- [x] /health reducido en este PR a {ok, app}; tests actualizados.
- [ ] Revisar manualmente Secret Scanning, Dependabot Alerts y Push Protection; decidir protección de rama compatible con deploy.
- [ ] Verificar max_rows remoto: config.toml local mantiene 1000 y el valor de proyecto no se pudo leer por SQL.
- [ ] Activar/confirmar ajustes de Auth y MFA en Dashboard; el WARN de leaked-password protection sigue visible.
- [ ] Elegir proveedor comercial de mapa o conseguir licencia Esri antes del lanzamiento comercial; no aceptar términos en nombre de la responsable.
- [ ] Autoalojar Leaflet/fuentes y retirar style-src-attr 'unsafe-inline' cuando se pueda levantar la restricción de preservar el CSS original.
- [x] Movimiento inicial y foco accesible: motion.css separado, reduced-motion, 44 px y foco de la hoja inferior.
- [x] Paradas cercanas: cálculo de distancias local; la ubicación no se envía al Worker. El catálogo actual no tiene paradas publicadas.
- [ ] PWA/offline de páginas de parada: pendiente hasta que exista la página pública QR.
- [ ] Página /estado y auditoría completa de contraste/lectores de pantalla: pendientes.
- [ ] Staging separado aún no creado; producción y previews públicas alternativas están deshabilitadas.

## Endurecimiento de URLs públicas — 2026-11-29

- [x] Deshabilitar workers.dev en el Worker de producción y su URL de preview.
- [x] Deshabilitar Version/Preview URLs públicas.
- [x] Declarar workers_dev=false y preview_urls=false en wrangler.jsonc y wrangler.preview.jsonc para persistir la configuración en futuros deploys.
- [x] Verificar tras los despliegues: bondi.tabora.ar continúa funcionando y workers.dev/Version URLs alternativos responden HTTP 404.

## Revisión de seguridad Claude — cierre de hallazgos — 2026-11-29

- [x] Verificar grants reales de public.sign: se confirmó exposición de import_id, installed_at, permit_ref y created_at a anon/authenticated.
- [x] Comprobar que el Worker, frontend y panel no dependen de SELECT * sobre public.sign.
- [x] Crear migración versionada con Supabase CLI y aplicar 20261129205932_restrict_public_sign_columns.
- [x] Verificar privilegios por columna: roles navegador solo leen sign_id, stop_id, type y status; tabla vacía; RLS sigue activo.
- [x] Repetir Security Advisor: persisten solo los 7 INFO intencionales y el WARN de leaked password protection.
- [x] Deshabilitar workers.dev y Version/Preview URLs; mantener bondi.tabora.ar como dominio canónico.
- [ ] Revisar términos de Photon/Esri y evaluar proxy.
- [ ] Configurar rate limiting para API pública y endpoints de administración.
- [ ] Añadir CI/CodeQL/secret scanning y protección de rama.

## Rate limiting de Worker — 2026-11-29

- [x] Configurar límites de autenticación por IP y correo, separados para envío OTP y verificación.
- [x] Limitar catálogo admin por IP antes de validar sesión y por ID de administrador validado; catálogo público por IP.
- [x] Responder 429 con Retry-After y fallar cerrado con 503 si faltan bindings en producción.
- [x] Documentar que los contadores son aproximados por ubicación Cloudflare y que no sustituyen un límite global estricto.
- [x] Actualizar política de privacidad: Cloudflare procesa IP/ruta para límites temporales; Bondi no persiste la IP en su base.
- [x] Publicar y verificar los seis bindings en producción; los seis aparecen en settings del Worker y Wrangler dry-run.


## Proveedores de mapas y geocodificación — 2026-11-29

- [x] Corregir atribución de Esri según su referencia oficial.
- [x] Reducir consultas a Photon: debounce 350 ms, mínimo 3 caracteres, throttle 500 ms, caché de 50 consultas en memoria y 8 resultados.
- [x] Revisar términos oficiales: Photon demo sin SLA; Esri gratuito no comercial.
- [ ] Obtener licencia comercial de Esri o elegir otro proveedor antes del lanzamiento comercial.
- [ ] Si se elige OpenFreeMap, pedir a la persona adulta responsable que revise y acepte sus términos (integración pública requiere 18+).


## Cierre inicial de automatización GitHub — 2026-11-29

- [x] CI ejecutó npm ci, npm test y npm audit en main.
- [x] CodeQL pasó en main y en ambos PRs de actualización de Actions.
- [x] Actualizar actions/checkout y actions/setup-node a v7 mediante Dependabot PRs #4 y #5; ambos fusionados tras pruebas exitosas.
- [x] Verificar Worker versión 48, health rate_limiting_configured=true, /api/stops 200 y alias workers.dev 404.
- [ ] Revisar manualmente Dependency Graph, Dependabot Alerts, Secret Scanning y repository-level push protection en Settings.
- [ ] Decidir si el futuro flujo debe exigir PR y CI antes de deploy; hoy el deploy automático se dispara con push a main.


- 2026-11-30: reconciliación de sprints tras PR #9 y comprobación de producción. La home responde 200, /health 200, /admin.html 200 y /api/stops devuelve catálogo vacío (available=false). El indicador de puntos reemplaza visualmente «Avisos», pero el estado inicial de la app mantiene user=null y pts=0; no hay autenticación ni ledger de puntos de pasajeros. Se prioriza conseguir y validar datos reales de Laprida antes de activar llegadas o distancias. Se registra auditoría pendiente de CSP/dependencias externas y prueba E2E del OTP admin.
