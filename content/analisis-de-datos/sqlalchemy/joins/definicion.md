---
titulo: JOINs y relaciones en Core
orden: 10
busqueda:
  - Definición
  - Cruzar pedidos y clientes
plantilla: curso
---

## Explicación

join() combina tablas mediante una condición ON. Puede inferirla a partir de una FK inequívoca.

## Ejemplo [1] · Cruzar pedidos y clientes

```python probar
ver(select(pedidos.c.id,clientes.c.nombre).join(clientes).order_by(pedidos.c.id))
```

INNER conserva coincidencias; outerjoin conserva también el lado izquierdo.

### Resultado · Ver resultado

```text
('id', 'nombre')
[(101, 'Ana'), (102, 'Ana'), (103, 'Luis'), (104, 'Luis'), (105, 'Marta'), (106, 'Marta'), (107, 'Noa')]
```

## Para recordar

INNER conserva coincidencias; outerjoin conserva también el lado izquierdo.
