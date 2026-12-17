---
titulo: Operaciones de conjuntos
orden: 10
busqueda:
  - Definición
  - Unir IDs de dos filtros
plantilla: curso
---

## Explicación

union(), union_all(), intersect() y except_() combinan consultas con el mismo número de columnas y tipos compatibles.

## Ejemplo [1] · Unir IDs de dos filtros

```python probar
a=select(pedidos.c.cliente_id).where(pedidos.c.estado=="completed")
b=select(pedidos.c.cliente_id).where(pedidos.c.estado=="cancelled")
ver(a.union(b).order_by("cliente_id"))
```

Combina filas verticalmente; JOIN combina columnas relacionadas.

### Resultado · Ver resultado

```text
('cliente_id',)
[(1,), (2,), (3,), (4,)]
```

## Para recordar

Combina filas verticalmente; JOIN combina columnas relacionadas.
