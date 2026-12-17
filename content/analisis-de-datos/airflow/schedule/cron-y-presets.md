---
titulo: Cron y presets
orden: 20
busqueda:
  - Cron y presets
  - Programación temporal
  - Programar un reporte a las ocho
plantilla: curso
---

## Explicación

Cron expresa un calendario de cinco campos; presets como @daily y @hourly representan frecuencias comunes.

## Ejemplo [1] · Programar un reporte a las ocho

```python
# En el encabezado del DAG: schedule="0 8 * * *"
EmptyOperator(task_id="reporte")
```

No significa ejecutar inmediatamente al activar.

### Resultado

Se programa a las 08:00 de la zona horaria del DAG.

## Para recordar

Cron usa minuto, hora, día del mes, mes y día de la semana.
