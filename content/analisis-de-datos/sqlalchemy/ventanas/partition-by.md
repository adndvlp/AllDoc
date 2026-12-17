---
titulo: partition_by
orden: 20
busqueda:
  - partition_by
  - Mostrar total por cliente junto a cada pedido
plantilla: curso
---

## Explicación

Reinicia el cálculo para cada valor o combinación de valores.

## Ejemplo [1] · Mostrar total por cliente junto a cada pedido

```python probar
ver(select(pedidos.c.id,pedidos.c.cliente_id,func.sum(pedidos.c.monto).over(partition_by=pedidos.c.cliente_id).label("total_cliente")).order_by(pedidos.c.id))
```

A diferencia de GROUP BY, conserva las filas originales.

### Resultado · Ver resultado

```text
('id', 'cliente_id', 'total_cliente')
[(101, 1, 300), (102, 1, 300), (103, 2, 250), (104, 2, 250), (105, 3, 400), (106, 3, 400), (107, 4, 80)]
```

## Para recordar

A diferencia de GROUP BY, conserva las filas originales.
