---
titulo: PARTITION BY y ORDER BY
orden: 20
busqueda:
  - PARTITION BY y ORDER BY
  - numerar pedidos dentro de cliente
  - ventanas
plantilla: curso
---

## Explicación

`Window.partitionBy()` separa ventanas por clave y `orderBy()` define el orden de cálculo dentro de cada una.

## Ejemplo [1] · Numerar pedidos dentro de cliente

```python
w = Window.partitionBy("customer_id").orderBy("order_date","order_id")
orders.select("customer_id","order_id",F.row_number().over(w).alias("n")).orderBy("customer_id","n").show()
```

### Resultado

(1,101,1),(1,102,2),(2,103,1),(2,105,2),(3,104,1),(3,106,2).

## Para recordar

El orderBy de Window no garantiza el orden de presentación final.
