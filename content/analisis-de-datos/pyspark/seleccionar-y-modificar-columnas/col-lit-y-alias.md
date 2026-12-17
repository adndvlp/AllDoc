---
titulo: col, lit y alias
orden: 20
busqueda:
  - col
  - lit y alias
  - añadir una moneda
  - seleccionar y modificar columnas
plantilla: curso
---

## Explicación

`col()` referencia una columna; `lit()` construye una constante; `alias()` nombra el resultado.

## Ejemplo [1] · Añadir una moneda

```python
orders.select(F.col("amount").alias("total"), F.lit("MXN").alias("currency")).orderBy("total").show(1)
```

### Resultado

total=100, currency=MXN.

## Para recordar

Una cadena pasada a col es nombre de columna, no texto literal.
