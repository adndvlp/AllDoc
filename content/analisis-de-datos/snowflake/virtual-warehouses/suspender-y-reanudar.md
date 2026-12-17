---
titulo: Suspender y reanudar
orden: 50
busqueda:
  - Suspender y reanudar
  - detener cómputo tras una prueba
plantilla: curso
---

## Explicación

SUSPEND y RESUME permiten controlar manualmente el estado del warehouse.

## Ejemplo [1] · Detener cómputo tras una prueba

```sql
ALTER WAREHOUSE ALLDOC_WH SUSPEND;
SHOW WAREHOUSES LIKE 'ALLDOC_WH';
```

### Resultado

Estado suspendido tras terminar operaciones activas; una consulta posterior puede reanudarlo.

## Para recordar

Suspender es distinto de DROP.

## Nota

No hacerlo sobre un warehouse compartido en uso.
