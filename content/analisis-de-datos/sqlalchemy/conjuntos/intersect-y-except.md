---
titulo: intersect() y except_()
orden: 30
busqueda:
  - intersect() y except_()
  - Clientes con completados y cancelados
plantilla: curso
---

## Explicación

intersect() conserva filas presentes en ambas consultas; except_() conserva las de la primera que no están en la segunda.

## Ejemplo [1] · Clientes con completados y cancelados

```python probar
a=select(pedidos.c.cliente_id).where(pedidos.c.estado=="completed")
b=select(pedidos.c.cliente_id).where(pedidos.c.estado=="cancelled")
ver(a.intersect(b).order_by("cliente_id"))
ver(a.except_(b).order_by("cliente_id"))
```

Comprueba el soporte de cada motor y versión.

### Resultado · Ver resultado

```text
('cliente_id',)
[(2,)]
('cliente_id',)
[(1,), (3,)]
```

## Para recordar

Comprueba el soporte de cada motor y versión.
