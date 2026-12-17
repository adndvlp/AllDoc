---
titulo: Zonas horarias
orden: 50
busqueda:
  - Zonas horarias
  - Programación temporal
  - Programar a hora mexicana
plantilla: curso
---

## Explicación

Pendulum permite especificar la zona horaria del calendario.

## Ejemplo [1] · Programar a hora mexicana

```python
# En el encabezado:
# start_date=pendulum.datetime(2026,9,1,tz="America/Mexico_City"),
# schedule="0 8 * * *"
EmptyOperator(task_id="reporte")
```

La UI puede mostrar otra zona horaria.

### Resultado

El calendario usa las 08:00 de Ciudad de México.

## Para recordar

Distingue la hora local de la UTC que usa internamente Airflow.
