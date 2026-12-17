---
titulo: Agregación
orden: 10
busqueda:
  - Agregación
  - calcular ventas completadas
  - agregacion
plantilla: curso
---

## Explicación

Una agregación resume muchas filas en uno o varios valores; `agg()` permite combinar funciones.

## Ejemplo [1] · Calcular ventas completadas

```python
orders.where(F.col("status")=="completed").agg(F.sum("amount").alias("sales")).show()
```

### Resultado

sales=2300.

## Para recordar

Sin groupBy, todo el DataFrame es un grupo.
