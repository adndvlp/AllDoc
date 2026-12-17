---
titulo: Promedio móvil
orden: 70
busqueda:
  - Promedio móvil
  - Promediar el pedido actual y el anterior
plantilla: curso
---

## Explicación

Un marco ROWS limitado incluye un número de filas anteriores o posteriores.

## Ejemplo [1] · Promediar el pedido actual y el anterior

```python probar
w=func.avg(pedidos.c.monto).over(order_by=[pedidos.c.fecha,pedidos.c.id],rows=(-1,0))
ver(select(pedidos.c.id,w.label("media_movil")).order_by(pedidos.c.fecha,pedidos.c.id))
```

Dos filas no significan dos días si faltan fechas.

### Resultado · Ver resultado

```text
('id', 'media_movil')
[(101, 100.0), (102, 150.0), (103, 200.0), (104, 125.0), (105, 175.0), (106, 200.0), (107, 90.0)]
```

## Para recordar

Dos filas no significan dos días si faltan fechas.
