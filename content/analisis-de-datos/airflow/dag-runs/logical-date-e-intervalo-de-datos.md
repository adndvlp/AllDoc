---
titulo: logical_date e intervalo de datos
orden: 20
busqueda:
  - logical_date e intervalo de datos
  - DAG Runs, intervalos y backfill
  - Mostrar el intervalo de un run diario
plantilla: curso
---

## Explicación

logical_date representa la referencia temporal lógica del run; data_interval_start y data_interval_end delimitan el lote cuando existen.

## Ejemplo [1] · Mostrar el intervalo de un run diario

```python
@task
def intervalo():
    ctx = get_current_context()
    print(ctx.get("logical_date"), ctx.get("data_interval_start"), ctx.get("data_interval_end"))
intervalo()
```

Usa el timetable de la ficha anterior; runs manuales o por assets pueden no tener intervalo o fecha lógica.

### Resultado

En un run de CronDataIntervalTimetable para 1 de septiembre se espera [2026-09-01, 2026-09-02) UTC.

## Para recordar

No uses la hora actual como sustituto del intervalo.
