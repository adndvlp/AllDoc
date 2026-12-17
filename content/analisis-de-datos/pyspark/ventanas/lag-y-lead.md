---
titulo: LAG y LEAD
orden: 40
busqueda:
  - LAG y LEAD
  - comparar pedidos consecutivos
  - ventanas
plantilla: curso
---

## Explicación

`lag()` trae el valor anterior y `lead()` el siguiente según el orden de la ventana; se puede indicar distancia y valor por defecto.

## Ejemplo [1] · Comparar pedidos consecutivos

```python
w = Window.partitionBy("customer_id").orderBy("order_date","order_id")
orders.select("order_id",F.lag("amount").over(w).alias("previous"),F.lead("amount").over(w).alias("next")).orderBy("order_id").show(2)
```

### Resultado

(101,NULL,200), (102,500,NULL).

## Para recordar

Sin una fila vecina, el resultado por defecto es NULL.
