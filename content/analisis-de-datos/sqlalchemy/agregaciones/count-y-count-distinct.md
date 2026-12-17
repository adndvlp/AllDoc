---
titulo: count() y count(distinct())
orden: 20
busqueda:
  - count() y count(distinct())
  - Comparar tres conteos
plantilla: curso
---

## Explicación

count() cuenta filas; count(columna) cuenta valores no nulos; count(distinct(columna)) cuenta valores distintos no nulos.

## Ejemplo [1] · Comparar tres conteos

```python probar
ver(select(func.count().label("filas"),func.count(pedidos.c.cupon).label("cupones"),func.count(sa.distinct(pedidos.c.cliente_id)).label("clientes")).select_from(pedidos))
```

Cuenta la clave del lado derecho en un LEFT JOIN.

### Resultado · Ver resultado

```text
('filas', 'cupones', 'clientes')
[(7, 2, 4)]
```

## Para recordar

Cuenta la clave del lado derecho en un LEFT JOIN.
