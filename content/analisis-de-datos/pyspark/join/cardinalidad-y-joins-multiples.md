---
titulo: Cardinalidad y joins múltiples
orden: 60
busqueda:
  - Cardinalidad y joins múltiples
  - calcular ventas de productos
  - join
plantilla: curso
---

## Explicación

Una relación 1:N repite campos del lado 1; N:M puede multiplicarlos aún más. Agrega a la granularidad correcta antes de sumar.

## Ejemplo [1] · Calcular ventas de productos

```python
items.join(orders,"order_id").join(products,"product_id").where("status = 'completed'").groupBy("category").agg(F.sum(F.col("quantity")*F.col("unit_price")).alias("revenue")).orderBy("category").show()
```

### Resultado

Electronics=1300, Furniture=1000.

## Para recordar

No sumes el importe completo de un pedido por cada línea de detalle.
