---
titulo: Parseo y formato
orden: 20
busqueda:
  - Parseo y formato
  - extraer etiqueta mensual
  - fechas y timestamps
plantilla: curso
---

## Explicación

`to_date`, `to_timestamp` y `try_to_timestamp` convierten texto; `date_format` produce texto.

## Ejemplo [1] · Extraer etiqueta mensual

```python
orders.select(F.date_format("order_date", "yyyy-MM").alias("month")).distinct().orderBy("month").show()
```

### Resultado

2026-08, 2026-09.

## Para recordar

Formatear no cambia un dato a tipo fecha.
