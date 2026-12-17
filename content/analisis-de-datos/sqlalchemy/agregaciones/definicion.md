---
titulo: Agregaciones y GROUP BY
orden: 10
busqueda:
  - Definición
  - Calcular venta por cliente
plantilla: curso
---

## Explicación

Las funciones de agregación reducen varias filas a un valor. group_by() calcula ese valor por cada combinación de claves.

## Ejemplo [1] · Calcular venta por cliente

```python probar
ver(select(pedidos.c.cliente_id,func.sum(pedidos.c.monto).label("total")).group_by(pedidos.c.cliente_id).order_by(pedidos.c.cliente_id))
```

Agrupa según la granularidad que necesitas.

### Resultado · Ver resultado

```text
('cliente_id', 'total')
[(1, 300), (2, 250), (3, 400), (4, 80)]
```

## Para recordar

Agrupa según la granularidad que necesitas.
