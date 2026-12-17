---
titulo: Filtrar resultados de ventana
orden: 90
busqueda:
  - Filtrar resultados de ventana
  - Obtener el último pedido de cada cliente
plantilla: curso
---

## Explicación

Las ventanas se evalúan después de WHERE; para filtrar un rango calculado, usa un CTE o subconsulta exterior.

## Ejemplo [1] · Obtener el último pedido de cada cliente

```python probar
n=func.row_number().over(partition_by=pedidos.c.cliente_id,order_by=[pedidos.c.fecha.desc(),pedidos.c.id.desc()])
t=select(pedidos.c.cliente_id,pedidos.c.id,n.label("n")).cte("numerados")
ver(select(t.c.cliente_id,t.c.id).where(t.c.n==1).order_by(t.c.cliente_id))
```

No filtres una window function directamente en WHERE de su misma consulta.

### Resultado · Ver resultado

```text
('cliente_id', 'id')
[(1, 102), (2, 104), (3, 106), (4, 107)]
```

## Para recordar

No filtres una window function directamente en WHERE de su misma consulta.
