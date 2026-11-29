# GitHub security posture — 2026-11-29

## Configuración añadida al repositorio
- CI en push y pull request: npm ci, npm test y npm audit.
- CodeQL para JavaScript/TypeScript en push, pull request y semanal.
- Dependabot semanal para npm y GitHub Actions.
- SECURITY.md con canal de divulgación responsable.

## Límites actuales
- El repositorio es público.
- Los workflows detectan problemas, pero no bloquean el deploy automático de Cloudflare: el push a main dispara la publicación en paralelo.
- No se activó protección de rama porque el flujo actual usa push directo a main.
- El conector GitHub disponible no permite modificar las opciones de Advanced Security del repositorio. Deben revisarse en Settings.

## Configuración manual recomendada
En GitHub → Settings → Code security and analysis:
1. Confirmar Dependency graph habilitado.
2. Habilitar Dependabot alerts.
3. Confirmar Secret scanning.
4. Habilitar repository-level push protection si está disponible.
5. Confirmar CodeQL/code scanning tras la primera ejecución del workflow.

GitHub indica que secret scanning está disponible gratis para repositorios públicos, pero Dependency graph, Dependabot alerts y repository-level push protection no se activan necesariamente por defecto. La protección de push a nivel de cuenta para repositorios públicos está activada por defecto, salvo que el usuario la haya deshabilitado.

Fuentes:
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository
- https://docs.github.com/en/code-security/how-tos/secure-your-secrets/detect-secret-leaks/enable-secret-scanning
- https://docs.github.com/en/code-security/concepts/secret-security/push-protection


## Primera ejecución
- CI en main: PASS (npm ci, npm test, npm audit).
- CodeQL en main antes de las fusiones Dependabot: PASS.
- PR #4 (actions/checkout v7): CI y CodeQL PASS; fusionado.
- PR #5 (actions/setup-node v7): CI y CodeQL PASS; fusionado.
- CI en main tras las fusiones: PASS. CodeQL de ese commit todavía en ejecución al 29-11-2026.
- No quedan PRs de Dependabot abiertas.
- Cloudflare mantiene deploy automático por push; los workflows no actúan como gate.
