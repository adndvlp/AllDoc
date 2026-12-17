---
titulo: CTEs múltiples
orden: 20
busqueda:
  - CTEs múltiples
  - Obtener clientes por encima del promedio
plantilla: curso
---

## Explicación

Una sentencia puede referirse a varios CTE; uno puede usar otro.

## Ejemplo [1] · Obtener clientes por encima del promedio

```python probar
t=select(pedidos.c.cliente_id,func.sum(pedidos.c.monto).label("total")).group_by(pedidos.c.cliente_id).cte("gasto")
a=select(func.avg(t.c.total).label("promedio")).cte("media")
ver(select(t.c.cliente_id,t.c.total).where(t.c.total>select(a.c.promedio).scalar_subquery()).order_by(t.c.cliente_id))
```

Separa los pasos que tienen granularidades diferentes.

### Resultado · Ver resultado

```text
('cliente_id', 'total')
[(1, 300), (3, 400)]
```

## Para recordar

Separa los pasos que tienen granularidades diferentes.
