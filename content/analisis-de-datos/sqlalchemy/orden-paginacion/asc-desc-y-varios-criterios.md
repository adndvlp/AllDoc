---
titulo: asc(), desc() y varios criterios
orden: 20
busqueda:
  - asc(), desc() y varios criterios
  - Ordenar por monto y fecha
plantilla: curso
---

## Explicación

asc() ordena ascendente; desc() descendente. Las columnas siguientes desempatan.

## Ejemplo [1] · Ordenar por monto y fecha

```python probar
ver(select(pedidos.c.id,pedidos.c.monto).order_by(pedidos.c.monto.desc(),pedidos.c.fecha.asc(),pedidos.c.id))
```

Cada criterio tiene su propia dirección.

### Resultado · Ver resultado

```text
('id', 'monto')
[(105, 300), (102, 200), (103, 200), (101, 100), (106, 100), (107, 80), (104, 50)]
```

## Para recordar

Cada criterio tiene su propia dirección.
