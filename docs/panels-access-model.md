# Paneles y modelo de acceso — Proyecto Bondi

Estado: diseño técnico previo a implementación. No habilita cuentas, no crea permisos ni publica datos.

## Principios

- Una persona puede tener más de un ámbito de acceso mediante varias filas en `membership`.
- La autorización se decide en PostgreSQL con RLS usando `auth.uid()` y `membership`; nunca confiar en un rol enviado desde el navegador ni en `user_metadata`.
- `membership` es administrada por un proceso administrativo controlado. Los usuarios solo pueden leer sus propias membresías.
- El navegador usa únicamente la publishable key. La service-role key nunca se incluye en frontend ni se devuelve en respuestas.
- Las escrituras sensibles pasan por endpoints del Worker/Edge Functions con validación, límites de frecuencia y registro de auditoría.
- Los paneles no deben modificar el HTML/CSS original de Claude mientras siga vigente la restricción visual.

## Roles existentes

El enum `membership_role` ya contiene `admin`, `sponsor` y `municipality`.

| Rol | Alcance | Acceso previsto |
|---|---|---|
| Admin | Toda la plataforma | Gestionar usuarios, membresías, importaciones, comercios/sponsors, municipios, cartelería, moderación y auditoría |
| Sponsor | Solo su sponsor_id | Ver su ficha, contratos/campañas, carteles asociados y métricas agregadas de sus campañas |
| Municipality | Solo su municipality_id | Ver sus paradas, incidencias moderadas, métricas agregadas y estado de cartelería municipal |

## Matriz preliminar de datos

| Tabla | Público | Sponsor | Municipio | Admin |
|---|---|---|---|---|
| gtfs_import / route / stop / trip / stop_time | SELECT publicado | Igual al público | SELECT publicado + ámbito municipal cuando se implemente | CRUD controlado |
| profile | No | Solo propio | Solo propio | Gestión administrativa |
| membership | No | Solo propias membresías | Solo propias membresías | Gestionar mediante backend seguro |
| sponsor | No | SELECT propio | No | CRUD |
| municipality | No | No | SELECT propio | CRUD |
| sign | Solo carteles activos de catálogo publicado | SELECT carteles vinculados a su sponsor | SELECT carteles de su municipio | CRUD |
| sponsorship | No | SELECT contratos propios | No | CRUD |
| coupon | No | SELECT cupones de campañas propias; canje por endpoint | No | CRUD |
| report | No acceso directo | No acceso directo | Solo métricas/filas moderadas y acotadas | Moderación |
| scan_event | No acceso directo | Métricas agregadas de sus carteles | Métricas agregadas municipales | Auditoría restringida |
| observed_headway | No hasta validar publicación | No | Métricas municipales agregadas | Gestión/importación |

La matriz es una propuesta; no equivale a permisos ya concedidos.

## Paneles previstos

### Admin
- Estado general del piloto y cobertura de datos.
- Importaciones GTFS: origen, versión, validación, publicación y rollback.
- Gestión de líneas, paradas y sentidos.
- Gestión de sponsors, municipios, contratos y membresías.
- Moderación de reportes.
- Estado de carteles QR/NFC, escaneos y patrocinios.
- Registro de cambios administrativos.

### Sponsor
- Campañas y carteles propios.
- Fechas, estado del contrato y cupones.
- Escaneos agregados por cartel y período.
- Sin acceso a hashes de dispositivos, reportes privados ni datos de otros sponsors.

### Municipio
- Paradas y carteles de su jurisdicción.
- Reportes moderados y estado de resolución.
- Métricas agregadas de uso/flujo.
- Sin acceso a contactos de sponsors ni a datos personales innecesarios.

## Flujos que faltan

1. Auth: definir invitación, verificación de email, recuperación, cierre de sesión y baja de cuenta.
2. Provisioning: solo admin o proceso de invitación autorizado puede asignar `membership`; no permitir que un usuario se convierta en admin modificando metadata.
3. Sponsor/municipio: agregar políticas RLS por pertenencia, con `USING` y `WITH CHECK` donde corresponda.
4. Reportes: endpoint de escritura server-side, validación estricta de `kind/value`, límites por IP/dispositivo, Turnstile opcional y moderación.
5. Escaneos: endpoint server-side con minimización de datos; evitar guardar IP sin necesidad y definir retención de `device_hash`.
6. Métricas: vistas con `security_invoker = true` o funciones cuidadosamente restringidas; no crear vistas SECURITY DEFINER expuestas sin revisión.
7. Auditoría: registrar actor, acción, entidad, fecha y resultado sin almacenar secretos ni tokens.

## Criterios de aceptación de seguridad

- Un sponsor A no puede leer ni modificar datos del sponsor B.
- Un municipio A no puede leer ni modificar datos del municipio B.
- Un usuario sin membresía no puede entrar en paneles.
- Un usuario no puede crear ni editar su propia membresía/rol.
- Un sponsor no puede cambiar importaciones, contratos ni moderar reportes.
- Los endpoints de reportes y escaneos rechazan payloads inválidos y abuso automatizado.
- Ninguna respuesta del frontend contiene service-role keys, tokens privados, hashes crudos ni datos de contacto ajenos.
- Pruebas automatizadas incluyen casos permitidos y denegados para anon, authenticated, sponsor, municipality y admin.


## Invitaciones: flujo propuesto (no desplegado)

- El alta de sponsor/municipio será por invitación; no habrá selector de rol ni autoasignación desde el navegador.
- La invitación queda asociada a email normalizado, rol permitido y un único sponsor o municipio.
- El token será aleatorio, de un solo uso y con vencimiento; la base guarda únicamente SHA-256 del token.
- La aceptación exige sesión autenticada y email confirmado coincidente con el destinatario.
- El backend obtiene rol y entidad desde la invitación almacenada; ignora cualquier rol/ID enviado por el cliente.
- El consumo de invitación y la creación de membership deben ser atómicos. Doble uso, vencimiento o revocación deben fallar sin crear membresías.
- Invitaciones admin quedan fuera del flujo: alta manual y auditada.
- Propuesta SQL: `supabase/proposals/membership-invitations-proposal.sql`.

## Auditoría administrativa: endurecimiento

- Propuesta SQL: `supabase/proposals/admin-audit-log-proposal.sql`.
- Solo backend confiable puede insertar; administradores autenticados pueden leer.
- No conceder UPDATE/DELETE, tampoco a service_role en la tabla de auditoría.
- Metadata con allowlist: nunca tokens, contraseñas, IP cruda, hashes de dispositivo ni payloads completos.
- Definir retención y exportación antes de aplicar la tabla.
