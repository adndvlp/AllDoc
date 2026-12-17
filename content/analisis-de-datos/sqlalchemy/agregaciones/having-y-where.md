---
titulo: having() y where()
orden: 50
busqueda:
  - having() y where()
  - Clientes con dos pedidos completados
plantilla: curso
---

## Explicación

where() filtra filas antes de agrupar; having() filtra grupos después del cálculo.

## Ejemplo [1] · Clientes con dos pedidos completados

```python probar
ver(select(pedidos.c.cliente_id,func.count().label("n")).where(pedidos.c.estado=="completed").group_by(pedidos.c.cliente_id).having(func.count()>=2).order_by(pedidos.c.cliente_id))
```

No uses WHERE para filtrar una agregación de esa misma consulta.

### Resultado · Ver resultado

```text
('cliente_id', 'n')
[(1, 2), (3, 2)]
```

## Para recordar

No uses WHERE para filtrar una agregación de esa misma consulta.
