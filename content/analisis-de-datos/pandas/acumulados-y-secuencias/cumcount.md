---
titulo: cumcount
orden: 30
busqueda:
  - cumcount
  - numerar pedidos por cliente
  - pandas acumulados y secuencias
plantilla: curso
---

## Explicación

Numera filas dentro de cada grupo desde cero.

## Ejemplo [1] · Numerar pedidos por cliente

```python probar
t = pedidos.sort_values(['fecha','pedido_id'])
t.assign(numero=t.groupby('cliente_id').cumcount()+1)[['cliente_id','pedido_id','numero']]
```

Suma uno para imitar ROW_NUMBER de SQL.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  pedido_id  numero
0           1        101       1
1           2        102       1
2           1        103       2
3           3        104       1
4           2        105       2
5           3        106       2
6           1        107       3
```

## Para recordar

Suma uno para imitar ROW_NUMBER de SQL.
