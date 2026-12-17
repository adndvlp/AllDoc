---
titulo: transform
orden: 70
busqueda:
  - transform
  - añadir total de cada cliente a sus pedidos
  - pandas agrupaciones
plantilla: curso
---

## Explicación

Calcula un valor por grupo y lo devuelve alineado con cada fila original.

## Ejemplo [1] · Añadir total de cada cliente a sus pedidos

```python probar
pedidos.assign(total_cliente=pedidos.groupby('cliente_id')['monto'].transform('sum'))[['pedido_id','cliente_id','total_cliente']]
```

transform conserva el número de filas.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id  total_cliente
0        101           1            400
1        102           2            250
2        103           1            400
3        104           3            500
4        105           2            250
5        106           3            500
6        107           1            400
```

## Para recordar

transform conserva el número de filas.
