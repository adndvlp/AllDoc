---
titulo: Fail-safe
orden: 50
busqueda:
  - Fail-safe
  - responder a pérdida fuera de retención
plantilla: curso
---

## Explicación

Fail-safe ofrece recuperación gestionada por Snowflake después de Time Travel para datos elegibles de tablas permanentes.

## Ejemplo [1] · Responder a pérdida fuera de retención

1. Comprueba si el objeto sigue en Time Travel.
2. Si ya venció y es elegible, solicita evaluación a soporte de Snowflake.
3. Registra alcance y verifica lo que se pueda recuperar.

### Resultado

Evaluación de recuperación, no garantía de restauración.

## Para recordar

No se consulta mediante SQL ni reemplaza una estrategia de respaldo; temporales y transient no tienen Fail-safe.
