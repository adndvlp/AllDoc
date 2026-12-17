---
titulo: Comparaciones por grupo
orden: 50
busqueda:
  - comparaciones por grupo
  - obtener monto anterior por cliente
  - pandas comparar observaciones
plantilla: curso
---

## Explicación

groupby().shift() recupera la observación anterior de cada entidad.

## Ejemplo [1] · Obtener monto anterior por cliente

```python probar
t = pedidos.sort_values(['fecha','pedido_id'])
t.assign(anterior=t.groupby('cliente_id')['monto'].shift())[['cliente_id','pedido_id','monto','anterior']]
```

No compares pedidos de clientes diferentes.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  pedido_id  monto  anterior
0           1        101    100       NaN
1           2        102    200       NaN
2           1        103    150     100.0
3           3        104    200       NaN
4           2        105     50     200.0
5           3        106    300     200.0
6           1        107    150     150.0
```

## Para recordar

No compares pedidos de clientes diferentes.
