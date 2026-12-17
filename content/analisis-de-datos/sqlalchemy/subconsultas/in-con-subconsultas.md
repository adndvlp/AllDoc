---
titulo: IN con subconsultas
orden: 40
busqueda:
  - IN con subconsultas
  - Clientes con compras completadas
plantilla: curso
---

## Explicación

in_() admite directamente una sentencia select que devuelve una columna.

## Ejemplo [1] · Clientes con compras completadas

```python probar
s=select(pedidos.c.cliente_id).where(pedidos.c.estado=="completed")
ver(select(clientes.c.nombre).where(clientes.c.id.in_(s)).order_by(clientes.c.id))
```

No conviertas a lista Python si la base puede resolverlo.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Luis',), ('Marta',)]
```

## Para recordar

No conviertas a lista Python si la base puede resolverlo.
