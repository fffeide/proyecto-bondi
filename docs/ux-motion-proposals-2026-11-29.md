# Propuestas de UX, movimiento y funciones — 2026-11-29

Reglas: no mostrar datos simulados; preservar el HTML/CSS original; el movimiento nuevo va en un archivo aparte y respeta `prefers-reduced-motion`.

## 1. Movimiento (UX-01, UX-02)

Tokens propuestos: `--dur-fast:120ms`, `--dur-base:240ms`, `--dur-slow:420ms`, `--ease-out:cubic-bezier(.32,.72,0,1)`.

| Momento | Propuesta | Condición |
|---|---|---|
| Catálogo cargando | Esqueleto suave en filas | Solo mientras exista carga real |
| Estado vacío | Ilustración pequeña y movimiento sutil | No sugerir datos inexistentes |
| Cambio de pestaña | Fundido de 160 ms y desplazamiento de 6 px | Respetar movimiento reducido |
| Procedencia/frescura | Pulso breve al actualizar | Solo tras actualización real |
| Confirmar reporte | Tilde y vibración corta | Solo al confirmar respuesta del servidor |
| Pin del mapa | Anillo de pulso | Al abrir una parada real |
| Hoja inferior | Arrastre 1:1, foco y Escape | Mejorar accesibilidad existente |

Prohibido hasta tener GPS verificado: colectivos moviéndose, cuenta regresiva de minutos y confeti de puntos.

## 2. UI/UX (UX-03 a UX-07)

- Procedencia y frescura: distinguir “En vivo”, “Horario programado”, “Frecuencia estimada” y “Reporte de pasajeros”; nunca solo por color.
- Parada más cercana: calcular en el navegador con paradas publicadas; la ubicación no sale del teléfono.
- PWA: manifest y service worker para shell y paradas consultadas; definir estrategia de actualización para no servir datos caducos como actuales.
- Accesibilidad: foco que entra y vuelve de la hoja, `aria-live`, áreas táctiles de 44 px, contraste y lectura de líneas.
- Página `/estado`: fuentes, fecha de importación y cobertura de datos.

## 3. Funciones alineadas al backlog

| ID | Función | Sprint sugerido | Dependencia |
|---|---|---|---|
| FN-01 | Generador de QR e ID por parada física en admin | 3 | Paradas verificadas y permisos |
| FN-02 | Reporte “pasó el X” y ocupación | 4 | Endpoint protegido, rate limit y privacidad |
| FN-03 | “Plan B”: paradas alternativas cercanas | 7 | Catálogo publicado y cálculo local |
| FN-04 | Compartir parada con Web Share | 6 | URL canónica del QR |
| FN-05 | Aviso de cartel roto o faltante | 5 | Vinculación a sign_id y moderación |

## 4. Medición sin invadir

Propuesta: contador agregado diario sin IP ni identificadores, y medición local del tiempo de carga. No implementar hasta definir retención, agregación y aviso de privacidad.

## Implementación inicial — 2026-11-29

- [x] Crear `public/motion.css` separado del CSS original; carga desde `app.js`.
- [x] Transición de pestaña 160 ms, respiración sutil en estados vacíos, foco visible y objetivos táctiles mínimos de 44 px.
- [x] Respetar `prefers-reduced-motion` sin depender de JavaScript.
- [x] Hoja inferior: foco inicial, contención de Tab/Shift+Tab, cierre con Escape y restauración del foco al control que la abrió.
- [x] Paradas cercanas: tras una acción explícita de ubicación, el navegador descarga el catálogo público sin enviar latitud/longitud, calcula distancias localmente y presenta hasta tres resultados. Con catálogo vacío muestra un estado vacío honesto.
- [ ] Esqueletos de carga: pospuestos hasta que exista una carga real de datos de llegada; no mostrar un skeleton ficticio.
- [ ] Pulso de pin: pospuesto hasta que el pin represente una parada publicada y verificada.
- [ ] PWA/offline de páginas de parada: bloqueado hasta que exista la página pública de parada y una estrategia que no presente datos caducos como actuales.
- [ ] Página /estado: bloqueada hasta definir fuentes/importaciones y fechas reales de actualización.
- [ ] Auditoría completa de contraste y lectores de pantalla: pendiente de prueba con herramientas/navegadores reales.
