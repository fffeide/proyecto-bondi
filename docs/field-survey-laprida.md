# Checklist de relevamiento físico — Laprida, Villa Martelli

Estado: plantilla de trabajo. No contiene paradas verificadas ni coordenadas inventadas.

## Objetivo
Contrastar las direcciones candidatas obtenidas de fuentes secundarias para las líneas 67 y 161B con la realidad en la calle Francisco Narciso de Laprida, dentro de Villa Martelli. Un registro por cada parada física. Si hay dos postes en lados opuestos, son dos registros distintos.

## Antes de salir
- [ ] Coordinar el recorrido con una persona adulta responsable.
- [ ] Llevar este checklist en el teléfono o impreso.
- [ ] No fotografiar personas, patentes ni interiores de viviendas.
- [ ] No tocar, mover ni colocar carteles o QR.
- [ ] No instalar señalética sin permiso municipal o del responsable del soporte.
- [ ] No asumir que una dirección candidata es una parada: buscar poste/refugio y señal de detención.

## Ficha obligatoria por cada parada encontrada
Completar una ficha separada por poste/parada:

| Campo | Qué registrar |
|---|---|
| ID temporal | `LAP-TEMP-001`, `LAP-TEMP-002`…; no es el ID definitivo de base de datos |
| Fecha y hora | Fecha/hora local del relevamiento |
| Ubicación | Calle y altura observada; cruce más cercano |
| Coordenadas | GPS puntual del poste, solo si el dispositivo ofrece precisión razonable; anotar precisión en metros |
| Lado de calle | Vereda/paridad y referencia visual no personal |
| Sentido | Hacia dónde circulan los colectivos desde esa parada |
| Evidencia física | Poste, refugio, señal de parada, demarcación; describir qué se observó |
| Líneas visibles | Números y ramales legibles en el cartel; no inferir los que no se ven |
| Accesibilidad | Obstáculos, vereda, rampa y espacio de espera; describir sin emitir certificación técnica |
| Foto | Solo del poste/señal y entorno inmediato, evitando personas y datos personales |
| Confianza | Alta / media / baja, con motivo |
| Observaciones | Diferencias entre la dirección candidata y el punto físico |

## Direcciones candidatas — Línea 67
Fuente secundaria: https://baqino.com.ar/linea/67/ . Estas alturas orientan la búsqueda; no confirman paradas vigentes.

### Hacia Villa Martelli — 67A ida
- [ ] Laprida 3489
- [ ] Laprida 3589
- [ ] Laprida 3789
- [ ] Laprida 3995
- [ ] Laprida 4125–4165
- [ ] Laprida 4375
- [ ] Laprida 4547

### Hacia Hospital Rawson — 67A vuelta
- [ ] French 750
- [ ] French 656
- [ ] French 502–600
- [ ] French 320
- [ ] Laprida 4502–4586
- [ ] Laprida 4408–4426
- [ ] Laprida 4218
- [ ] Laprida 4020
- [ ] Laprida 3814
- [ ] Laprida 3606
- [ ] Laprida 3452–3456

## Direcciones candidatas — Línea 161B
Fuente secundaria: https://baqino.com.ar/linea/161/ . La página muestra varios ramales; esta lista se limita al 161B y no debe extrapolarse a toda la línea.

### Hacia Liniers — 161B
- [ ] Laprida 1591
- [ ] Laprida 1901–1999
- [ ] Laprida 2079
- [ ] Laprida 2301–2399
- [ ] Laprida 2497
- [ ] Laprida 2683
- [ ] Laprida 2795
- [ ] Laprida 3401–3449
- [ ] Laprida 3589
- [ ] Laprida 3841–3899
- [ ] Laprida 3995
- [ ] Laprida 4125–4165
- [ ] Laprida 4375
- [ ] Laprida 4547
- [ ] Laprida 4651–4699
- [ ] Laprida 4901–4909
- [ ] Laprida 5051

### Hacia Plaza Italia — 161B
- [ ] Laprida 5228
- [ ] Laprida 5010–5090
- [ ] Laprida 4914
- [ ] Laprida 4722
- [ ] Laprida 4502–4586
- [ ] Laprida 4408–4426
- [ ] Laprida 4218
- [ ] Laprida 4020
- [ ] Laprida 3814
- [ ] Laprida 3606
- [ ] Laprida 3452–3456
- [ ] Laprida 3052–3100
- [ ] Laprida 2902–3000
- [ ] Laprida 2720
- [ ] Laprida 2602–2700
- [ ] Laprida 2310
- [ ] Laprida 2212
- [ ] Laprida 2020
- [ ] Laprida 2002–2100
- [ ] Laprida 1518

## Cierre del relevamiento
- [ ] Separar paradas físicas de simples direcciones candidatas.
- [ ] Comparar líneas/ramales/sentidos observados con padrón municipal y confirmación oficial.
- [ ] Marcar como `NO_VERIFICADA` cualquier parada sin evidencia suficiente.
- [ ] No cargar candidatos a la tabla `stop` ni generar QR definitivos hasta completar revisión.
- [ ] Registrar fecha, autor del relevamiento y evidencia mínima de cada ficha.

## Limitaciones conocidas
- Baqino es fuente secundaria y puede contener datos incompletos o desactualizados.
- Las alturas no equivalen a coordenadas ni identifican necesariamente un poste.
- El padrón municipal disponible en esta investigación es histórico (2018/2019).
- La línea 110 permanece como candidata sin confirmación documental equivalente para este tramo.
- El GPS vehicular en tiempo real y los horarios oficiales siguen sin verificarse.


## Uso del catálogo propio — actualización 2026-11-29

El catálogo Supabase ya contiene 37 candidatos municipales históricos de 161B en estado documentary. No son paradas vigentes confirmadas. Los códigos de sentido 0/1 del CSV se guardaron como nota y no se convirtieron a ida/vuelta.

Cuando el panel privado esté publicado y el acceso por correo probado:
1. Abrir /admin.html y entrar con la cuenta administradora.
2. Ir a Paradas; las 37 ubicaciones candidatas aparecen en la lista y en el mapa.
3. Editar cada candidata solo después de verla en la calle. Corregir nombre/altura, mover el punto al poste real, completar lado de calle y notas.
4. Para marcar field_verified, cargar fecha y una nota concreta de lo observado. No completar la fecha si no se hizo el relevamiento.
5. Crear una asociación de línea y sentido por separado cuando se observe qué servicio se detiene allí. No interpretar los códigos municipales 0/1.
6. Dibujar recorridos ida y vuelta de forma independiente; no invertir uno para fabricar el otro.
7. Mantener todo en documentary/field_verified hasta revisar consistencia. Publicar solo cuando ubicación, servicio y evidencia estén suficientemente confirmados.

El relevamiento debe hacerse acompañado por una persona adulta responsable. No instalar QR ni señalética sin autorización.
