---
titulo: lateral()
orden: 60
busqueda:
  - lateral()
  - Compilar el último pedido de cada cliente
plantilla: curso
---

## Explicación

LATERAL permite que un origen del FROM haga referencia a otro origen situado antes.

## Ejemplo [1] · Compilar el último pedido de cada cliente

```python probar
from sqlalchemy.dialects import postgresql
p=select(pedidos.c.id).where(pedidos.c.cliente_id==clientes.c.id).order_by(pedidos.c.fecha.desc(),pedidos.c.id.desc()).limit(1).lateral("ultimo")
s=select(clientes.c.nombre,p.c.id).select_from(clientes.join(p,sa.true()))
print(s.compile(dialect=postgresql.dialect()))
```

El soporte depende del motor; no se ejecuta en SQLite.

### Resultado · Ver resultado

```text
SELECT clientes.nombre, ultimo.id 
FROM clientes JOIN LATERAL (SELECT pedidos.id AS id 
FROM pedidos 
WHERE pedidos.cliente_id = clientes.id ORDER BY pedidos.fecha DESC, pedidos.id DESC 
 LIMIT %(param_1)s) AS ultimo ON true
```

## Para recordar

El soporte depende del motor; no se ejecuta en SQLite.
