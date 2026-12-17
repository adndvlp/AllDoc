---
titulo: Comparaciones y fechas
orden: 20
busqueda:
  - Comparaciones y fechas
  - Pedidos desde marzo
plantilla: curso
---

## Explicación

==, !=, >, >=, < y <= construyen comparaciones. Para columnas Date usa objetos date.

## Ejemplo [1] · Pedidos desde marzo

```python probar
ver(select(pedidos.c.id).where(pedidos.c.fecha>=date(2026,3,1)).order_by(pedidos.c.id))
```

Compara valores del tipo adecuado.

### Resultado · Ver resultado

```text
('id',)
[(105,), (106,), (107,)]
```

## Para recordar

Compara valores del tipo adecuado.
