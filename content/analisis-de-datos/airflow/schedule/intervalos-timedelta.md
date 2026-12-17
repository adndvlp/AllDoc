---
titulo: Intervalos timedelta
orden: 30
busqueda:
  - Intervalos timedelta
  - Programación temporal
  - Programar cada seis horas
plantilla: curso
---

## Explicación

Un timedelta representa una duración entre intervalos, no necesariamente una hora fija del calendario.

## Ejemplo [1] · Programar cada seis horas

```python
# En el encabezado del DAG: schedule=timedelta(hours=6)
EmptyOperator(task_id="actualizar")
```

El punto de partida y el timetable determinan la alineación.

### Resultado

Se crean ejecuciones según intervalos de seis horas.

## Para recordar

Usa cron si necesitas una hora civil específica.
