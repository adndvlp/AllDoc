---
titulo: Historial de compute y Lakeflow Jobs
orden: 40
busqueda:
  - system.compute
  - system.lakeflow
  - job_run_timeline
plantilla: curso
---

## Explicación

Los esquemas de sistema disponibles contienen metadatos o timelines de compute y jobs para analizar ejecuciones, estados y uso.

## Ejemplo [1] · Encontrar las tablas de historial de jobs

```sql
SHOW TABLES IN system.lakeflow;
```

### Resultado

Lista de tablas visibles, como timelines de ejecución cuando están disponibles.

## Para recordar

No todas las tablas tienen la misma retención o alcance regional.
