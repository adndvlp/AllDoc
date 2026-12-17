---
titulo: join_from() y varias tablas
orden: 80
busqueda:
  - join_from() y varias tablas
  - Obtener importe por categoría
plantilla: curso
---

## Explicación

join_from() fija el origen de un JOIN; encadena joins para atravesar relaciones.

## Ejemplo [1] · Obtener importe por categoría

```python probar
s=select(productos.c.categoria,func.sum(detalles.c.cantidad*detalles.c.precio).label("total")).join_from(detalles,productos).join_from(detalles,pedidos).where(pedidos.c.estado=="completed").group_by(productos.c.categoria).order_by(productos.c.categoria)
ver(s)
```

No sumes montos de cabecera repetidos por cada detalle.

### Resultado · Ver resultado

```text
('categoria', 'total')
[('Hogar', 300), ('Tech', 600)]
```

## Para recordar

No sumes montos de cabecera repetidos por cada detalle.
