---
titulo: row_number()
orden: 30
busqueda:
  - row_number()
  - Numerar pedidos por cliente
plantilla: curso
---

## Explicación

Numera filas consecutivamente dentro de cada partición. Añade un criterio único para resolver empates.

## Ejemplo [1] · Numerar pedidos por cliente

```python probar
w=func.row_number().over(partition_by=pedidos.c.cliente_id,order_by=[pedidos.c.fecha,pedidos.c.id])
ver(select(pedidos.c.id,pedidos.c.cliente_id,w.label("n")).order_by(pedidos.c.id))
```

ROW_NUMBER no asigna el mismo número a dos filas.

### Resultado · Ver resultado

```text
('id', 'cliente_id', 'n')
[(101, 1, 1), (102, 1, 2), (103, 2, 1), (104, 2, 2), (105, 3, 1), (106, 3, 2), (107, 4, 1)]
```

## Para recordar

ROW_NUMBER no asigna el mismo número a dos filas.
