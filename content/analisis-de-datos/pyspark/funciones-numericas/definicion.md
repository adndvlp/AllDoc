---
titulo: Funciones numéricas
orden: 10
busqueda:
  - Funciones numéricas
  - aplicar un descuento
  - funciones numericas
plantilla: curso
---

## Explicación

Las expresiones aritméticas y funciones numéricas calculan columnas, como descuentos o diferencias.

## Ejemplo [1] · Aplicar un descuento

```python
orders.select("order_id", (F.col("amount")*0.9).alias("net")).orderBy("order_id").show(1)
```

### Resultado

101, 450.0.

## Para recordar

Haz los cálculos con Columns; no con funciones escalares de Python.
