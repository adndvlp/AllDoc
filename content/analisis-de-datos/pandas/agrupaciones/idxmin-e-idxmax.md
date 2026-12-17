---
titulo: idxmin e idxmax
orden: 90
busqueda:
  - idxmin e idxmax
  - recuperar el pedido más caro por cliente
  - pandas agrupaciones
plantilla: curso
---

## Explicación

Devuelven las etiquetas del índice donde ocurre el mínimo o máximo de cada grupo.

## Ejemplo [1] · Recuperar el pedido más caro por cliente

```python probar
idx = pedidos.groupby('cliente_id')['monto'].idxmax()
pedidos.loc[idx,['cliente_id','pedido_id','monto']]
```

Con empates eligen la primera ocurrencia.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  pedido_id  monto
2           1        103    150
1           2        102    200
5           3        106    300
```

## Para recordar

Con empates eligen la primera ocurrencia.
