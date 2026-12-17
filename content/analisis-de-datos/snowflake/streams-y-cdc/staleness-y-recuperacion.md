---
titulo: Staleness y recuperación
orden: 40
busqueda:
  - Staleness y recuperación
  - inspeccionar vigencia
plantilla: curso
---

## Explicación

Un stream puede quedar obsoleto si no se consume antes de perderse la historia necesaria de su fuente.

## Ejemplo [1] · Inspeccionar vigencia

```sql
SHOW STREAMS LIKE 'DEMO_STREAM';
```

### Resultado

Metadatos de stale y stale_after según configuración; no se presupone que esté vencido.

## Para recordar

Comprueba STALE_AFTER y recrea/reconcilia con un backfill si pierdes cambios.

## Nota

Requiere DEMO_STREAM.
