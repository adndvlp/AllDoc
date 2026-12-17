---
titulo: subquery() y .c
orden: 20
busqueda:
  - subquery() y .c
  - Filtrar totales calculados
plantilla: curso
---

## Explicación

Una subquery con nombre puede usarse como tabla derivada y expone columnas en .c.

## Ejemplo [1] · Filtrar totales calculados

```python probar
tot=select(pedidos.c.cliente_id,func.sum(pedidos.c.monto).label("total")).group_by(pedidos.c.cliente_id).subquery("totales")
ver(select(tot.c.cliente_id,tot.c.total).where(tot.c.total>250).order_by(tot.c.cliente_id))
```

Usa label() para nombrar cálculos de la subconsulta.

### Resultado · Ver resultado

```text
('cliente_id', 'total')
[(1, 300), (3, 400)]
```

## Para recordar

Usa label() para nombrar cálculos de la subconsulta.
