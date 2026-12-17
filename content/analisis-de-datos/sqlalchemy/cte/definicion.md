---
titulo: CTE
orden: 10
busqueda:
  - Definición
  - Filtrar gasto por cliente
plantilla: curso
---

## Explicación

cte() asigna un nombre a una consulta y la hace disponible mediante WITH dentro de una sentencia.

## Ejemplo [1] · Filtrar gasto por cliente

```python probar
t=select(pedidos.c.cliente_id,func.sum(pedidos.c.monto).label("total")).group_by(pedidos.c.cliente_id).cte("gasto")
ver(select(t).where(t.c.total>250).order_by(t.c.cliente_id))
```

Un CTE no es una tabla persistente ni garantiza materialización.

### Resultado · Ver resultado

```text
('cliente_id', 'total')
[(1, 300), (3, 400)]
```

## Para recordar

Un CTE no es una tabla persistente ni garantiza materialización.
