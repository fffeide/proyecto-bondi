# Auditoría de sincronización GitHub — 2026-11-28

## Estado del repositorio

- Repositorio: `fffeide/proyecto-bondi` (público).
- Rama de integración: `integration/bondi-frontend-v1`.
- PR principal de integración: [#1](https://github.com/fffeide/proyecto-bondi/pull/1), abierto, sin fusionar al momento de esta auditoría.
- PR documental de Sticky Notes: [#2](https://github.com/fffeide/proyecto-bondi/pull/2), fusionado en la rama de integración.
- El PR #1 tiene 38 commits y 15 archivos cambiados. GitHub informa `mergeable: false`; no debe fusionarse hasta reconciliar la divergencia.
- `main` y `integration/bondi-frontend-v1` están divergidas: integración está 38 commits adelante y 2 detrás. Los dos commits exclusivos de `main` son actualizaciones de `docs/backlog.md` (estado verificado de integración y comprobaciones locales). La rama de integración contiene cambios posteriores en el mismo archivo, incluidos los requisitos de Sticky Notes. La reconciliación debe preservar ambas series documentales; no resolver el conflicto descartando contenido.
- No se encontraron checks/statuses publicados para el commit inspeccionado de integración. Esto no equivale a una suite aprobada.

## Hallazgos que bloquean la integración a main

### 1. La UI servida no coincide exactamente con la referencia de Claude

Se compararon los archivos de `public/` con las copias de referencia de `frontend/reference/` en la rama:

| Archivo | Servido | Referencia | Resultado |
|---|---:|---:|---|
| `index.html` | 831 bytes / 23 líneas | 1.131 bytes / 27 líneas | Diferente |
| `styles.css` | 13.343 bytes / 124 líneas | 12.558 bytes / 108 líneas | Diferente |
| `app.js` | 10.547 bytes / 226 líneas | 20.469 bytes / 132 líneas | Diferente |

- El HTML servido quitó las tres referencias a Google Fonts que sí están en la referencia. Esto puede cambiar la tipografía y la apariencia.
- El CSS servido contiene reglas adicionales para estados vacíos y responsive; no es idéntico al CSS de referencia.
- El JavaScript servido fue reescrito y no conserva el archivo original byte por byte. También cambia contenido/estados visibles y omite partes de la experiencia original.
- La referencia original está preservada bajo `frontend/reference/`, por lo que se puede usar como fuente de comparación.
- **Bloqueo:** la rama no cumple la regla de fidelidad visual vigente. No integrar a `main` ni seguir modificando HTML/CSS/textos/estructura hasta recuperar la fidelidad exacta o recibir aprobación expresa para una nueva versión. Las funciones reales deben conectarse mediante el adaptador mínimo permitido, sin alterar el diseño.

### 2. Posible conflicto entre CSP y estilos inline

- El Worker envía `style-src 'self'`.
- `public/app.js` genera atributos `style="..."` en el HTML dinámico de estados vacíos.
- Los atributos de estilo inline pueden ser bloqueados por esa política. Falta una prueba de navegador que confirme el comportamiento.
- **Pendiente:** comprobarlo en navegador y, si se confirma, mover esos estilos a clases equivalentes sin cambiar el resultado visual; no relajar CSP con `unsafe-inline` como atajo.

### 3. Estado funcional y de datos

- El frontend muestra estados vacíos y no simula ETAs, GPS ni autenticación. Esto es preferible a publicar datos inventados.
- El catálogo operativo de Laprida sigue sin estar verificado/publicado; el import OSM documentado continúa en estado `draft`.
- La búsqueda de `/api/stops` no equivale a horarios ni posiciones en tiempo real.
- El Worker usa una publishable key de Supabase en variables de configuración; no se observó una service-role key en los archivos inspeccionados. La publishable key no debe confundirse con un secreto privilegiado.
- No se ejecutó un nuevo `npm ci`, suite Node ni prueba de navegador en esta auditoría: el equipo local figura offline en Desktop Commander.

## Próxima secuencia segura

1. Reconciliar los dos commits documentales exclusivos de `main` con la documentación posterior de integración.
2. Resolver la fidelidad del frontend contra `frontend/reference/` respetando la restricción visual vigente.
3. Revisar CSP en navegador y validar responsive a 375/390 px y desktop.
4. Ejecutar instalación limpia, `npm run check:frontend`, typecheck y smoke tests locales.
5. Revisar el diff completo del PR #1 y confirmar que no contiene cambios fuera de alcance.
6. Solo después de la revisión, decidir si se solicita la fusión del PR #1. No desplegar Cloudflare ni publicar datos de paradas como consecuencia automática de una fusión.

## Alcance de esta auditoría

Solo se consultó GitHub y se añadió este documento en una rama de auditoría basada en `integration/bondi-frontend-v1`. No se modificaron producción, Cloudflare, Supabase, el frontend ni el PR #1.
