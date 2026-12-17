---
titulo: PRAGMA index_list e index_info
orden: 60
busqueda:
  - index_list
  - index_info
plantilla: curso
---

## Explicación

Permiten consultar índices de una tabla y columnas de un índice.

## Ejemplo [1] · Inspeccionar un índice compuesto

```python probar
con.execute("CREATE INDEX ix_pedidos ON pedidos(cliente_id, fecha)")
print([r[1] for r in con.execute("PRAGMA index_list(pedidos)")])
print([r[2] for r in con.execute("PRAGMA index_info(ix_pedidos)")])
```

El orden de columnas del índice importa.

### Resultado

`['ix_pedidos']`; `['cliente_id', 'fecha']`.

## Para recordar

Comprueba índices existentes antes de duplicarlos.
