---
titulo: first_value(), last_value() y ntile()
orden: 80
busqueda:
  - first_value(), last_value() y ntile()
  - Obtener último monto y dos segmentos
plantilla: curso
---

## Explicación

first_value y last_value toman extremos del marco; ntile divide filas ordenadas en grupos de tamaño parecido.

## Ejemplo [1] · Obtener último monto y dos segmentos

```python probar
w=[pedidos.c.fecha,pedidos.c.id]
ultimo=func.last_value(pedidos.c.monto).over(order_by=w,rows=(None,None))
ver(select(pedidos.c.id,ultimo.label("ultimo"),func.ntile(2).over(order_by=w).label("grupo")).order_by(*w))
```

LAST_VALUE necesita un marco que llegue al final si buscas la última fila de toda la partición.

### Resultado · Ver resultado

```text
('id', 'ultimo', 'grupo')
[(101, 80, 1), (102, 80, 1), (103, 80, 1), (104, 80, 1), (105, 80, 2), (106, 80, 2), (107, 80, 2)]
```

## Para recordar

LAST_VALUE necesita un marco que llegue al final si buscas la última fila de toda la partición.
