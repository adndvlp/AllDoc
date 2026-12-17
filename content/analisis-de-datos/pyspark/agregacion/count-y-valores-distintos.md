---
titulo: COUNT y valores distintos
orden: 20
busqueda:
  - COUNT y valores distintos
  - comparar tres conteos
  - agregacion
plantilla: curso
---

## Explicación

`count("*")` cuenta filas; `count("coupon")` omite NULL; `count_distinct()` (alias countDistinct) cuenta valores únicos no nulos.

## Ejemplo [1] · Comparar tres conteos

```python
orders.agg(F.count("*").alias("rows"), F.count("coupon").alias("coupons"), F.count_distinct("customer_id").alias("customers")).show()
```

### Resultado

6,3,3.

## Para recordar

DataFrame.count es acción; F.count es expresión agregada.
