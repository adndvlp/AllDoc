---
titulo: cumsum
orden: 20
busqueda:
  - cumsum
  - acumular pedidos completados
  - pandas acumulados y secuencias
plantilla: curso
---

## Explicación

Suma los valores de forma acumulada.

## Ejemplo [1] · Acumular pedidos completados

```python probar
t = pedidos.query("estado == 'completado'").sort_values(['fecha','pedido_id'])
t.assign(acumulado=t['monto'].cumsum())[['pedido_id','monto','acumulado']]
```

No ordena automáticamente las filas.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto  acumulado
0        101    100        100
1        102    200        300
3        104    200        500
5        106    300        800
6        107    150        950
```

## Para recordar

No ordena automáticamente las filas.
