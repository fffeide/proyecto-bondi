# Auditoría de veracidad del frontend — 2026-11-29

## Hallazgo

La preview fiel al diseño de Claude conservaba datos de demostración que podían interpretarse como información real: ETA y movimiento de colectivos, una parada con ID ficticio, comercios y cupones, ranking de pasajeros, puntos por viaje y un flujo de login que creaba una sesión local sin autenticar.

El Worker confirma `authentication: not_configured`, `gps: not_configured` y el catálogo de paradas responde `available:false` cuando no hay datos publicados. No existe integración de autenticación/OTP con Supabase Auth ni entrega por Resend en esta versión del código inspeccionado. Resend, por sí solo, sería un proveedor de entrega; no reemplaza la generación y verificación de OTP ni la emisión de sesión.

## Correcciones locales aplicadas

- Líneas 67 y 161 quedan identificadas como candidatas sin destino, ramal, ETA ni geometría publicada.
- Se retiraron las posiciones y ETAs simuladas; la UI muestra «Sin datos de llegada» y oculta marcadores de vehículos. También se eliminó el temporizador que podía volver a generar ETAs aleatorias, incluso como comportamiento latente.
- La parada se marca «Parada sin validar», sin ID definitivo ni QR operativo.
- Se vaciaron los comercios, cupones y ranking de muestra. La pantalla de beneficios muestra un estado vacío.
- Se retiró el login simulado. Google y email informan que la autenticación no está conectada; no se crea usuario ni sesión falsa.
- Actividad, viajes y puntos quedan deshabilitados con un estado explicativo.
- Bondi+ no publica precio ni beneficios contratables mientras no exista producto activo.
- Se eliminaron promesas de aviso/lista de espera para comercios; la pantalla aclara que todavía no hay formulario de adhesión.
- La ficha de línea ya no muestra una conexión de subte no verificada ni una barra visual que parezca un recorrido confirmado.
- El panel de privacidad aclara que cuenta, seguimiento y reportes no están habilitados; la ubicación se solicita solo al tocar el control y se procesa localmente.
- Se quitó el mensaje que afirmaba que no había avisos nuevos cuando en realidad el sistema de avisos no existe.
- Se quitaron toggles de notificaciones y ubicación que no tenían comportamiento real. Se conserva el ajuste visual de tema.
- El HTML original de Claude permanece idéntico y el CSS original se conserva sin rediseño.

## Validación

`npm test` completó con exit code 0 el 29-11-2026:
- Worker API tests: PASS
- GTFS validator tests: PASS
- GTFS ZIP extractor tests: PASS
- Municipal candidate audit tests: PASS
- Security proposal tests: PASS
- Frontend syntax + veracity/fidelity checks: PASS
- Typecheck: PASS

## Seguridad y alcance pendiente

- No se implementó autenticación. Antes de habilitarla, decidir Supabase Auth OTP por email con Resend como SMTP/proveedor de entrega, o un flujo alternativo documentado; verificar expiración, un solo uso, límites, respuestas anti-enumeración, refresh/revocación de sesión y RLS.
- No se conectó GPS ni se publicaron rutas/paradas/horarios. El catálogo sigue vacío.
- La geolocalización se solicita solo tras acción del usuario y se procesa en el navegador; no se envía al Worker ni se persiste.
- No se desplegó, no se hizo push y no se modificó Supabase remoto.

## Próximos bloqueos externos/técnicos

1. Obtener padrón vigente de paradas y verificar físicamente cada punto y sentido.
2. Obtener GTFS vigente que cubra Villa Martelli, incluyendo las cuatro variantes (67 ida/vuelta, 161 ida/vuelta) y sus shapes.
3. Obtener una fuente GPS autorizada y medir frescura antes de habilitar llegadas en vivo.
4. Implementar y probar autenticación real antes de mostrar flujos de cuenta.
5. Recuperar los dos SQL originales de migraciones históricas antes de cualquier `db push`.
