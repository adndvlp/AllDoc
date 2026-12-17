---
titulo: start_date y end_date
orden: 40
busqueda:
  - start_date y end_date
  - Programación temporal
  - Acotar un proceso temporal
plantilla: curso
---

## Explicación

Delimitan la elegibilidad temporal del calendario; start_date no es una instrucción para ejecutar una tarea a esa hora exacta.

## Ejemplo [1] · Acotar un proceso temporal

```python
# En el encabezado del DAG:
# start_date=pendulum.datetime(2026,9,1,tz="UTC"),
# end_date=pendulum.datetime(2026,9,30,tz="UTC"),
# schedule="@daily"
EmptyOperator(task_id="reporte")
```

La hora efectiva depende del intervalo y del scheduler.

### Resultado

El calendario queda acotado al periodo configurado.

## Para recordar

Usa fechas fijas y conscientes de zona horaria.
