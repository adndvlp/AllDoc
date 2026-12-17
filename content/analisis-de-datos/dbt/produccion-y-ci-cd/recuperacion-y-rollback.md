---
titulo: Recuperación y rollback
orden: 100
busqueda:
  - Recuperación y rollback
  - Revertir un cambio aprobado (en rama de recuperación)
plantilla: curso
---

## Explicación

Reintentar resuelve fallos corregidos; revertir código y reconstruir puede restaurar lógica anterior.

## Ejemplo [1] · Revertir un cambio aprobado (en rama de recuperación)

```bash
git revert HEAD
dbt build --target ci
```

Un git revert no restaura automáticamente tablas ni historia perdida.

### Resultado

Se crea un commit inverso y se valida en CI; desplegar después de aprobar. Un incremental puede necesitar full-refresh y snapshots requieren tratamiento propio.

## Para recordar

Un git revert no restaura automáticamente tablas ni historia perdida.
