---
titulo: groupingSets y cube
orden: 50
busqueda:
  - groupingSets y cube
  - contar por estado y total
  - group by y having
plantilla: curso
---

## Explicación

`groupingSets()` (Spark 4.0+) permite pedir agrupaciones específicas; cube genera todas las combinaciones posibles de dimensiones.

## Ejemplo [1] · Contar por estado y total

```python
orders.groupingSets([("status",),()],"status").agg(F.count("*").alias("n")).orderBy(F.col("status").asc_nulls_last()).show()
```

### Resultado

(cancelled,1),(completed,5),(NULL,6).

## Para recordar

No confundas un subtotal con un valor faltante de una dimensión.
