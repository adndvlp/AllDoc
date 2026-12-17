---
titulo: trunc, date_trunc y last_day
orden: 50
busqueda:
  - trunc
  - date_trunc y last_day
  - obtener inicio de mes
  - fechas y timestamps
plantilla: curso
---

## Explicación

`trunc` corta una fecha al inicio del periodo; `date_trunc` produce timestamp; `last_day` devuelve el último día del mes.

## Ejemplo [1] · Obtener inicio de mes

```python
orders.select(F.trunc("order_date", "month").alias("month")).distinct().orderBy("month").show()
```

### Resultado

2026-08-01, 2026-09-01.

## Para recordar

Usa límites temporales coherentes al agrupar.
