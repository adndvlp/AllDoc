---
titulo: Backfill
orden: 40
busqueda:
  - Backfill
  - DAG Runs, intervalos y backfill
  - Simular tres días de carga
plantilla: curso
---

## Explicación

Crea ejecuciones históricas para un rango de fechas de un DAG con calendario temporal.

## Ejemplo [1] · Simular tres días de carga

```bash
airflow backfill create --dag-id ventas_diarias --from-date 2026-09-01 --to-date 2026-09-03 --reprocess-behavior none --dry-run
```

Crea previamente ventas_diarias con schedule diario y fecha inicial anterior al rango; quita --dry-run solo al confirmar.

### Resultado

Lista las fechas candidatas sin crear los runs.

## Para recordar

Revisa el rango y política de reprocesamiento antes de lanzar.

## Nota

Airflow 2 usa airflow dags backfill y flags diferentes.
