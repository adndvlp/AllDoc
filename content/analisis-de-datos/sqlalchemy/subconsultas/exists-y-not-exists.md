---
titulo: exists() y NOT EXISTS
orden: 50
busqueda:
  - exists() y NOT EXISTS
  - Clientes sin pedidos completados
plantilla: curso
---

## Explicación

exists() comprueba si una subconsulta devuelve alguna fila; ~exists la niega.

## Ejemplo [1] · Clientes sin pedidos completados

```python probar
e=select(pedidos.c.id).where(pedidos.c.cliente_id==clientes.c.id,pedidos.c.estado=="completed").exists()
ver(select(clientes.c.nombre).where(~e).order_by(clientes.c.id))
```

No necesita recuperar ni contar todas las coincidencias.

### Resultado · Ver resultado

```text
('nombre',)
[('Noa',), ('Eva',)]
```

## Para recordar

No necesita recuperar ni contar todas las coincidencias.
