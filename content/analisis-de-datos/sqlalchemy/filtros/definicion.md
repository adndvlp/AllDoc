---
titulo: Filtros y operadores
orden: 10
busqueda:
  - Definición
  - Pedidos de al menos 200
plantilla: curso
---

## Explicación

where() filtra filas con expresiones SQL construidas mediante columnas y operadores Python sobrecargados.

## Ejemplo [1] · Pedidos de al menos 200

```python probar
ver(select(pedidos.c.id,pedidos.c.monto).where(pedidos.c.monto>=200).order_by(pedidos.c.id))
```

== construye comparación SQL, no modifica los datos.

### Resultado · Ver resultado

```text
('id', 'monto')
[(102, 200), (103, 200), (105, 300)]
```

## Para recordar

== construye comparación SQL, no modifica los datos.
