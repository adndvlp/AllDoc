---
titulo: Acumulado por grupo
orden: 60
busqueda:
  - acumulado por grupo
  - acumular gasto por cliente
  - pandas acumulados y secuencias
plantilla: curso
---

## Explicación

groupby().cumsum() reinicia el acumulado por clave sin reducir filas.

## Ejemplo [1] · Acumular gasto por cliente

```python probar
t = pedidos.sort_values(['fecha','pedido_id'])
t.assign(acumulado=t.groupby('cliente_id')['monto'].cumsum())[['cliente_id','pedido_id','acumulado']]
```

Ordena por fecha y desempate antes de acumular.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  pedido_id  acumulado
0           1        101        100
1           2        102        200
2           1        103        250
3           3        104        200
4           2        105        250
5           3        106        500
6           1        107        400
```

## Para recordar

Ordena por fecha y desempate antes de acumular.
