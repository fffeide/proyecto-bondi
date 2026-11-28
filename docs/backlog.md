# Backlog maestro — Proyecto Bondi

Última actualización: 2026-11-28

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
| Datos de transporte Laprida | En curso — gestión de fuentes oficiales | Se halló padrón municipal histórico (2018/2019), SIGO (acceso restringido) y API Transporte GCBA. El usuario ya solicitó token de API Transporte pero el correo no llegó; recuperar/reclamar credencial y luego probar cobertura. 67/161 siguen como candidatas; GPS no verificado. |
| Datos / calidad | Validadores de feeds GTFS y GPS con cuarentena de anomalías y métricas por línea/ramal | P0 | M | 2 | **Pendiente.** Nunca confiar solo en trip_id; validar timestamp, corredor, route/trip, shape, sentido, velocidad y frescura. API Transporte GCBA solo experimental. |
| Importador GTFS | Diseño documentado | Contrato inicial escrito; todavía no hay feed real validado ni datos importados. |
| Frontend | Preview Ya Viene implementada | **Hecho — preview visual.** `src/index.js` contiene la interfaz mobile-first, tabs Parada/Mapa/Info y estados vacíos honestos. No es producto operativo ni consume datos reales. Falta revisión visual externa y conexión futura a fuentes verificadas. |
| Cloudflare | Preview rediseñada desplegada | Worker `proyecto-bondi`, URL `https://proyecto-bondi.fedeeeloiss.workers.dev/`, versión `2824febc-1326-4fa1-a181-39b78fb4809e` al 100%. No es producción ni muestra datos operativos. |
| Legal y permisos | Pendiente / externo | Faltan titular legal adulto/entidad, revisión profesional y permisos de instalación. |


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

## Estado verificado del frontend Bondi nuevo — 2026-11-28

- El diseño entregado por el usuario vive en el repositorio separado `fffeide/bondi-frontend`. Se importó como referencia en `fffeide/proyecto-bondi`, rama `integration/bondi-frontend-v1`; la rama está 25 commits por delante de `main` y no está fusionada.
- La primera auditoría encontró que el JavaScript servido era una copia exacta del prototipo y conservaba datos falsos (líneas/ETA, comercios, cupones, ranking, puntos, login simulado y temporizadores), pese a que la documentación decía que ya se habían quitado.
- Corrección aplicada solo en la rama de integración: nuevo adaptador de interfaz sin simulaciones; búsqueda contra `GET /api/stops?q=...`; estados vacíos para beneficios, actividad y cuenta; mapa marcado como no disponible; sin solicitud de geolocalización; fuentes remotas eliminadas y CSP/Permissions-Policy ajustadas para no permitir geolocalización ni Google Fonts.
- Validación estática y parseo sintáctico del JS/Worker/checker: correctos. El comando `npm run check:frontend` todavía no fue ejecutado en un entorno Node; falta prueba de navegador, responsive 375 px y flujos de extremo a extremo.
- El Worker `proyecto-bondi` sigue sirviendo la versión anterior Ya Viene. Cloudflare informa como despliegue activo la versión 33 (`7ebd135a-1b92-4cd6-9887-e3bcb307a665`, 100%); el source map confirma el HTML anterior y el Worker no contiene los assets del frontend nuevo. No se desplegó la rama de integración.
- Supabase y sus migraciones no se modificaron durante esta corrección.

**Siguiente secuencia:** ejecutar `npm run check:frontend` en Node; levantar `wrangler dev` con la configuración de esta rama; revisar visualmente la interfaz original en móvil/desktop; verificar que no reaparezcan mocks y que los estados 503 sean claros; recién después preparar PR hacia `main`. No fusionar ni desplegar sin autorización explícita.


## Verificación técnica Bondi — 2026-11-28 (continuación)

- Se clonó la rama `integration/bondi-frontend-v1` en el PC Windows del usuario y se ejecutó `npm install` seguido de `npm run check:frontend`: salida correcta, código 0.
- Se corrigió overflow horizontal del buscador móvil (390 px) con reglas flex/min-width; añadido al checker.
- Se generó y añadió `package-lock.json` para que `npm ci` sea posible; se añadieron permisos explícitos para scripts de build de esbuild/workerd.
- Se levantó Wrangler local en `http://127.0.0.1:8787`. Smoke test: `/` 200, `/health` 200, `/api/stops` 503 antes de conectar el catálogo. Se generó captura headless a 390×844; detectó desbordamiento horizontal que ya fue corregido en la rama. Falta regenerar captura tras la corrección.
- Fuente oficial de paradas CABA fue descartada para el piloto de Villa Martelli: su metadata declara cobertura de Ciudad de Buenos Aires.
- Se inspeccionó OpenStreetMap para el eje de Francisco Narciso de Laprida en Villa Martelli: 21 nodos de parada llamados «Laprida y ...» a menos de 12 m del eje; se identificaron patrones de relaciones OSM para líneas 67, 110 ramal 2 y 161 ramal M.
- Importación creada en Supabase Proyecto Bondi `etuvrowgxkdgwqunerlk`: `659b38b1-7ba0-4473-85f6-82bc2314de5b`, estado `draft`, 21 paradas, 3 rutas, 6 patrones y 39 asociaciones parada-patrón. RLS mantiene los borradores ocultos al público; prueba con publishable key devuelve `[]`. No se alteraron políticas ni se publicó.
- Worker de la rama ya consulta únicamente filas publicadas de Supabase mediante `GET /api/stops`; el binding usa la publishable key (no se expone secret/service role). La importación OSM no se considera GTFS oficial ni contiene horarios o GPS en vivo.
- Documentación completa en `docs/frontend-integration.md` dentro de la rama de integración.

**Pendiente:** terminar una instalación limpia `npm ci` sobre la rama más reciente y repetir `npm run check:frontend`; validar el endpoint del Worker contra Supabase con la importación en draft (espera 200 + lista vacía o mensaje de borrador); regenerar screenshot; corregir/validar el responsive; verificar físicamente las paradas y los recorridos con fuente oficial/municipio/operadores antes de cambiar el estado de importación a `published`. No desplegar ni fusionar todavía.
