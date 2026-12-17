---
titulo: Acumulados y secuencias
orden: 10
busqueda:
  - acumulados y secuencias
  - qué es acumulados y secuencias
  - cómo usar acumulados y secuencias en pandas
plantilla: curso
---

## Explicación

Los acumulados mantienen las filas y calculan resultados hasta cada observación.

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

Ordena primero cuando el cálculo tenga sentido cronológico.
