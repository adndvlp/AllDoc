---
titulo: Extracción de componentes
orden: 30
busqueda:
  - Extracción de componentes
  - extraer año y trimestre
  - fechas y timestamps
plantilla: curso
---

## Explicación

year, month, quarter, dayofmonth, dayofweek y weekofyear extraen partes de la fecha.

## Ejemplo [1] · Extraer año y trimestre

```python
orders.select(F.year("order_date").alias("year"), F.quarter("order_date").alias("quarter")).distinct().show()
```

### Resultado

(2026,3).

## Para recordar

Agrupa por año y mes para no mezclar años.
