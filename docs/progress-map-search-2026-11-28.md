# Bondi — integración inicial de mapa y buscador
Fecha: 2026-11-28

## Objetivo
Convertir la ilustración estática del mapa en un mapa navegable y hacer que el campo «¿A dónde vas?» busque direcciones y lugares, preservando el diseño original de Claude.

## Cambios locales
- Se mantuvo `public/index.html` idéntico al original de `frontend/reference/index.html`.
- Se mantuvo todo el CSS original de Claude como prefijo intacto; los estilos del mapa y de sugerencias se agregaron al final de `public/styles.css`.
- Se reemplazó únicamente el bloque de mapa de Inicio por un contenedor Leaflet, conservando la jerarquía visual y dimensiones aproximadas.
- Se carga Leaflet 1.9.4 dinámicamente desde jsDelivr para no modificar el HTML original.
- Se usa OpenStreetMap para teselas y atribución visible.
- Se usa Photon (Komoot) para sugerencias de lugares, con debounce de 550 ms, mínimo 3 caracteres, sesgo geográfico hacia Villa Martelli, cancelación de búsquedas anteriores y escape de texto.
- Al elegir una sugerencia, el mapa centra el lugar y coloca un marcador.
- Se amplió la CSP del Worker para permitir únicamente los orígenes necesarios: jsDelivr, Photon y las teselas OSM.

## Límites conocidos
- Photon público es un servicio de demostración comunitario: uso razonable, sin SLA y sujeto a limitación. Antes de producción hay que elegir proveedor estable o alojar Photon.
- Las teselas públicas de OSM tienen política de uso, caché y atribución; no deben tratarse como infraestructura gratuita ilimitada para producción.
- El mapa inicial se centra en Villa Martelli. La ubicación del dispositivo no se solicita ni se guarda.
- Esto no calcula recorridos en transporte público ni conecta GPS de colectivos. Los horarios/vehículos de las tarjetas siguen siendo datos de demostración y no deben presentarse como tiempo real.
- El catálogo de paradas de Supabase continúa vacío/no verificado.

## Verificación
- `npm test` pasó completo después de la integración.
- Pruebas Worker, GTFS, extracción ZIP, fidelidad de frontend y typecheck: PASS.
- En `http://127.0.0.1:8789` se verificó HTTP 200 para HTML, app.js y CSS; se comprobó que la CSP permite los orígenes nuevos.
- Se comprobó respuesta HTTP 200 de jsDelivr y Photon, y HTTP 200 de una tesela OSM de la zona.
- No se hizo deploy ni se modificó Supabase.

## Próximos pasos
1. Probar visualmente en el navegador la carga de teselas, sugerencias y selección de destino.
2. Añadir geolocalización opcional con permiso explícito del usuario.
3. Integrar un motor de rutas (peatonal + transporte) y un catálogo GTFS validado para el área piloto.
4. Elegir infraestructura de mapas/geocodificación apta para producción antes de abrir el servicio al público.


## Ajustes solicitados — 2026-11-28 (segunda iteración)

- Se reemplazó el servidor público de teselas `tile.openstreetmap.org` por CARTO Light, manteniendo atribución a OpenStreetMap y CARTO. La tesela de prueba respondió HTTP 200.
- Búsqueda de destinos: debounce reducido a 130 ms, consulta desde 2 caracteres, cancelación de consultas anteriores y límite visual de 6 resultados.
- Resultados limitados por caja geográfica del AMBA/CABA (aprox. lat. -35.15 a -34.15, lon. -59.45 a -57.70), con filtro local adicional para descartar resultados externos.
- Etiquetas en español y compactas; comercios identificados por categorías OSM (`shop`, `amenity`, etc.) y no como domicilios. Se excluyen locales marcados como vacantes/abandonados.
- Bondi+: agregado un control de previsualización de marca que cambia el punto final por un signo + amarillo. No activa una suscripción ni procesa pagos.
- Modo claro con contraste reforzado; barra inferior con altura y distribución fijas, sin escala al tocar.
- Verificación: `npm test` pasó; JS y Worker sin errores de sintaxis. La tesela CARTO de prueba respondió HTTP 200 y Photon devolvió resultados para Burger King.
- Pendiente: validación visual final en el navegador del usuario, y conexión real de cuentas/pagos/Bondi+.
- Sin deploy ni cambios de datos en Supabase.


## Corrección del bloqueo de teselas OSM — 2026-11-29

- Causa raíz identificada: el Worker enviaba `Referrer-Policy: no-referrer`, lo que quitaba el encabezado `Referer` de las solicitudes del navegador. La política oficial de OSM exige un `Referer` válido para páginas web y prohíbe políticas restrictivas que lo eliminen.
- Se cambió a `strict-origin-when-cross-origin`.
- Se volvió al endpoint oficial `https://tile.openstreetmap.org/{z}/{x}/{y}.png`, con atribución visible y `referrerPolicy` explícita en Leaflet. No requiere API key.
- CSP `img-src` actualizado para permitir únicamente `tile.openstreetmap.org` para teselas.
- Verificación en preview: cabecera Referrer-Policy correcta y petición de tesela con Referer `http://127.0.0.1:8789/` respondió HTTP 200 (image/png).
- `npm test` pasó completo. Sin deploy.
