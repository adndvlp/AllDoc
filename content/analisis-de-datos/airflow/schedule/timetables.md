---
titulo: Timetables
orden: 60
busqueda:
  - Timetables
  - Programación temporal
  - Programar por intervalo explícito de cron
plantilla: curso
---

## Explicación

Un timetable calcula las fechas e intervalos de los runs; permite calendarios no representables con cron.

## Ejemplo [1] · Programar por intervalo explícito de cron

```python
from airflow.timetables.interval import CronDataIntervalTimetable
# En el encabezado (importar antes del with):
# schedule=CronDataIntervalTimetable("0 0 * * *", timezone="UTC")
EmptyOperator(task_id="diario")
```

No todos los schedules cron de Airflow 3 usan el mismo tipo de timetable; este lo fija explícitamente.

### Resultado

Cada run programado representa un día completo y se habilita al cerrar su intervalo.

## Para recordar

Distingue calendario de ejecución e intervalo de datos.
