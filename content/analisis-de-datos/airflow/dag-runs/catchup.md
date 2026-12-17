---
titulo: Catchup
orden: 30
busqueda:
  - Catchup
  - DAG Runs, intervalos y backfill
  - Recuperar días omitidos
plantilla: curso
---

## Explicación

Controla si el scheduler genera ejecuciones de intervalos pasados que faltan.

## Ejemplo [1] · Recuperar días omitidos

```python
# En el encabezado: schedule="@daily", catchup=True
EmptyOperator(task_id="carga")
```

Prueba con un periodo corto para evitar cientos de runs.

### Resultado

Al activar un calendario pasado se crean los runs elegibles pendientes, según capacidad y timetable.

## Para recordar

catchup=False no elimina runs existentes ni impide backfills manuales.
