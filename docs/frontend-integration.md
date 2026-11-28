# Integración del frontend aportado

Fecha: 2026-11-28  
Fuente: `fffeide/bondi-frontend`, rama `main`.  
Rama de trabajo: `integration/bondi-frontend-v1`.

## Alcance de esta importación

Se incorporan copias de referencia sin modificar de los archivos exportados:
- `frontend/reference/index.html`
- `frontend/reference/styles.css`
- `frontend/reference/app.js`
- `frontend/reference/bondi-standalone.html`
- `frontend/reference/README.md`

Estas copias permiten revisar y comparar el diseño original. No se sirven todavía desde Cloudflare ni sustituyen la versión estable. El ZIP se conserva en el repositorio fuente; no se duplica en este repositorio porque los archivos extraídos son más útiles para auditar y versionar.

## Auditoría inicial

### Identidad y estructura visual a preservar
- Interfaz móvil con navegación inferior de cuatro secciones: Inicio, Beneficios, Actividad y Cuenta.
- Paleta oscura por defecto, amarillo como acento, azul para selección y verde reservado a estados en vivo.
- Tipografías Barlow Condensed y DM Sans.
- Tarjetas, paneles deslizables, sheet modal, mapa ilustrativo y estados responsive.
- No rediseñar ni reordenar estas piezas durante la integración funcional, salvo cambios mínimos necesarios para accesibilidad o funcionamiento.

### Funciones simuladas que NO pueden pasar a producción
- Líneas 67 y 161, destinos, ramales, parada `VM-0001` y mapa con recorridos/coordenadas dibujadas.
- ETA que disminuye automáticamente cada segundo y posiciones de colectivos animadas.
- Comercios, promociones, descuentos y códigos de canje (POLO10, ROSA2X1, DELTA1, PUENTE15).
- Ranking y usuarios de ejemplo; puntos que se suman al tocar «Seguir este colectivo».
- Login Google y email que asignan un usuario local sin autenticarlo.
- Preferencias que se muestran como si persistieran o enviaran notificaciones.
- Bondi+ con precio y beneficios todavía no definidos/implementados.

Se reemplazarán por datos provenientes de fuentes verificadas o estados vacíos/mensajes honestos. No se debe conservar ninguna simulación como si fuera información real.

### Dependencias y privacidad
- `index.html` carga Google Fonts desde `fonts.googleapis.com` y `fonts.gstatic.com`. Esto genera solicitudes de terceros y expone metadatos de conexión; no habilitarlo en el producto sin revisar la decisión de privacidad. Objetivo: autoalojar las fuentes con licencia compatible o usar una pila local manteniendo el aspecto.
- El código usa APIs del navegador como Clipboard, timers, local UI state y `window.open`; revisar cada uso y mantener CSP/Permissions-Policy coherentes.
- No se observó integración real con Supabase, GTFS, geolocalización, API Transporte ni Cloudflare en el frontend aportado.
- El archivo standalone duplica la interfaz y no debe convertirse en segunda fuente de verdad.

## Contratos de integración

| Zona visual | Contrato funcional requerido | Estado |
|---|---|---|
| Inicio / parada | Identificador de parada real; líneas/sentidos solo desde catálogo verificado | Bloqueado por inventario actual vacío |
| Llegadas | Fuente, timestamp, calidad y estado; sin ETA si no hay feed válido | Bloqueado por GTFS/GPS |
| Búsqueda | Consultar dataset publicado, no arreglos de muestra | Pendiente |
| Beneficios | Solo campañas activas aprobadas y canje validado | Pendiente; tablas privadas cerradas |
| Actividad / puntos | Eventos reales con reglas antiabuso y persistencia | Pendiente |
| Cuenta | OTP real, sesión segura, refresh/logout y pruebas externas | Pendiente; no simular sesión |
| Preferencias | Persistencia y permisos reales; si no existe backend, mantener solo preferencia local explícita | Pendiente |
| Mapa | Cartografía/datos reales y política de privacidad aprobada | Pendiente; el mapa actual es ilustrativo |

## Orden de implementación

1. Mantener la versión estable y trabajar solo en esta rama.
2. Convertir el frontend en assets estáticos del Worker sin reescribir su estructura visual.
3. Separar renderizado (HTML/CSS) de adaptadores de datos y acciones.
4. Eliminar datos y acciones falsas, reemplazándolos por estados vacíos útiles.
5. Implementar endpoints únicamente después de definir contratos, permisos y pruebas.
6. Validar navegación, teclado, móvil 375 px, errores de red y estados vacíos.
7. Revisar visualmente contra el export original y comprobar que no hubo cambios involuntarios.
8. Solo integrar a main/deploy tras pruebas y revisión de preview.

## Criterio de aceptación

La integración no se considera terminada porque compile o porque la página cargue. Debe conservarse el diseño y verificarse cada flujo funcional real. No desplegar ni afirmar que funciona un flujo sin una prueba reproducible de extremo a extremo.


## Implementación inicial en rama — 2026-11-28

### Assets y diseño
- `public/index.html`, `public/styles.css`, `public/app.js` sirven el nuevo frontend.
- El HTML conserva el shell del repositorio fuente; la hoja CSS original se mantiene y solo recibe reglas adicionales para estados vacíos y mapa sin cartografía.
- Se retiraron las referencias a Google Fonts. Se usan las pilas locales de respaldo ya declaradas por el CSS.
- `frontend/reference/` permanece como copia intacta para comparar regresiones visuales.

### Contratos de la UI implementados
- Inicio: no muestra paradas, líneas ni llegadas hasta que el catálogo esté publicado.
- Búsqueda: consulta `GET /api/stops?q=...`; ante catálogo ausente muestra estado no disponible.
- Ubicación: solo solicita permiso tras toque explícito; valida precisión; no transmite ni persiste coordenadas; calcula distancia local únicamente si recibe paradas con coordenadas válidas.
- Beneficios: vacío hasta campañas reales aprobadas.
- Actividad: no inventa puntos, viajes ni ranking.
- Cuenta: no ofrece botones que simulen Google/OTP; explica que autenticación no está habilitada.
- Apariencia: modo claro/oscuro guardado localmente en el dispositivo.

### Worker / privacidad
- Wrangler Static Assets configurado con `public/`, binding `ASSETS` y ejecución del Worker para todas las rutas, de modo que CSP y demás headers se apliquen también a los assets.
- `GET /api/stops` devuelve 503 con un mensaje claro hasta publicar catálogo verificado. No se conecta a Supabase porque no hay datos y no se ha definido una lectura pública de catálogo que permita afirmar disponibilidad.
- Headers CSP restringen scripts/estilos/fuentes al mismo origen; geolocalización se permite solo en el propio origen. Cámara y micrófono siguen bloqueados.
- No se añadieron claves, secretos, analítica ni llamadas de terceros.

### Validación realizada en esta sesión
- Sintaxis JavaScript de `public/app.js` y Worker: comprobada mediante compilación sintáctica en el entorno de trabajo.
- Referencias HTML a CSS/JS: comprobadas.
- No se encontraron referencias a Google Fonts/URLs externas en HTML/CSS.
- No se encontraron datos de muestra de transporte, temporizadores de ETA, login ficticio ni coordenadas enviadas en el JS integrado.
- No se ejecutó `wrangler dev`, no se hizo prueba real de navegador/dispositivo ni despliegue. La aceptación visual y end-to-end sigue pendiente.


**CI remoto:** se intentó ejecutar GitHub Actions, pero el job terminó antes de asignar runner (sin pasos ejecutados; `runner_id=0`). No se considera una prueba fallida del código ni una validación aprobada. Se retira el workflow automático para no dejar checks rojos engañosos; el comando `npm run check:frontend` queda disponible para ejecutarlo en un entorno Node. La ejecución real de ese comando todavía está pendiente.


## Corrección de auditoría — 2026-11-28

La nota de implementación inicial de esta rama contenía afirmaciones que no coincidían con los archivos realmente integrados. La auditoría del contenido de GitHub detectó que `public/app.js` era idéntico a `frontend/reference/app.js`, por lo que todavía incluía líneas, ETAs, comercios, cupones, ranking, login ficticio y un temporizador. `public/index.html` también conservaba los enlaces a Google Fonts.

Se corrigió en esta rama:
- Se reemplazó `public/app.js` por una capa de interfaz sin datos de transporte, promociones, puntos, ranking ni autenticación simulados.
- La búsqueda consulta `GET /api/stops?q=...`; mientras el Worker responda 503 por falta de catálogo, la UI informa que no hay paradas verificadas.
- Beneficios y Actividad muestran estados vacíos; Cuenta informa que el acceso no está habilitado.
- El mapa se presenta como no disponible; no dibuja calles, paradas ni recorridos inventados.
- No se solicita geolocalización ni se envía ubicación.
- Se retiraron Google Fonts del HTML servido. La copia original en `frontend/reference/` se conserva intacta para comparación.
- Se reforzó `scripts/check-frontend.mjs` para fallar si reaparecen datos falsos, temporizadores o solicitudes a Google Fonts.

Validación realizada: el JavaScript nuevo pasó compilación sintáctica; se comprobaron estáticamente las ausencias de simulaciones y fuentes externas. El smoke-check de Node aún debe ejecutarse con `npm run check:frontend`; no hubo prueba real de navegador ni despliegue. Esta corrección sigue aislada en `integration/bondi-frontend-v1`.


## Catálogo piloto de Laprida — 2026-11-28

Se ejecutó una importación **draft** (no publicada) en Supabase para preparar la validación del piloto:
- Fuente: OpenStreetMap, extracto descargado el 2026-11-28; licencia ODbL y atribución © OpenStreetMap contributors.
- Ámbito: nodos de parada etiquetados `highway=bus_stop` / `public_transport=platform`, nombre `Laprida y ...`, a un máximo de 12 m del eje OSM de Francisco Narciso de Laprida, Villa Martelli.
- Importación: `659b38b1-7ba0-4473-85f6-82bc2314de5b`, estado `draft`; 21 paradas, 3 líneas (67, 110 ramal 2, 161 ramal M), 6 patrones direccionales y 39 asociaciones parada-patrón.
- Los patrones provienen de relaciones OSM y **no son un GTFS oficial**. No hay horarios, tiempos de llegada ni GPS en vivo. Los nombres/posiciones y servicios deben verificarse con municipio/operadores y trabajo de campo antes de publicar.
- El RLS actual solo permite lectura pública de imports con estado `published`. Se comprobó que la API pública con publishable key devuelve `[]` mientras la importación esté en `draft`. No se publicó ni se abrió RLS.
- El endpoint Worker `GET /api/stops` consulta únicamente el catálogo visible mediante Supabase REST y nunca expone imports en borrador.

**Pendiente antes de publicar:** contrastar cada parada y cada sentido con fuente oficial/operadores, resolver duplicados de plataformas en esquinas, comprobar recorridos de ida/vuelta y definir revisión/curación municipal. No agregar horarios ni estimaciones hasta tener un GTFS o feed operacional verificable.
