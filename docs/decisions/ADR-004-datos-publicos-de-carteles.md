# ADR-004 · Columnas públicas de carteles
**Estado:** Propuesta. Relacionado: SEC-06.

Revisar si la tabla `sign` expone a `anon` campos internos como `permit_ref` e `installed_at`. Si el hallazgo se confirma contra el esquema remoto vigente, evaluar revocar SELECT de tabla y conceder solo columnas públicas o crear una vista `public_sign`.

No aplicar migración hasta recuperar y reconciliar los SQL históricos faltantes y verificar la estructura real. Esta propuesta no confirma por sí sola que el hallazgo aplique al esquema actual.
