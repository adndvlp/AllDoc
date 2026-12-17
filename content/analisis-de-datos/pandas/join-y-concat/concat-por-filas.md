---
titulo: concat por filas
orden: 30
busqueda:
  - concat por filas
  - unir dos lotes de pedidos
  - pandas join y concat
plantilla: curso
---

## Explicación

concat con axis=0 apila tablas y alinea columnas por nombre.

## Ejemplo [1] · Unir dos lotes de pedidos

```python probar
pd.concat([pedidos.head(2),pedidos.tail(1)],ignore_index=True)[['pedido_id','monto']]
```

ignore_index=True crea un nuevo índice consecutivo.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
0        101    100
1        102    200
2        107    150
```

## Para recordar

ignore_index=True crea un nuevo índice consecutivo.
