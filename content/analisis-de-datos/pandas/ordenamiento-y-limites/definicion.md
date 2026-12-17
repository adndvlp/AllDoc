---
titulo: Ordenamiento y límites
orden: 10
busqueda:
  - ordenamiento y límites
  - qué es ordenamiento y límites
  - cómo usar ordenamiento y límites en pandas
plantilla: curso
---

## Explicación

sort_values ordena valores; sort_index ordena etiquetas. head y tail limitan filas.

## Ejemplo [1] · Ordenar montos con desempate

```python probar
pedidos.sort_values(['monto','pedido_id'], ascending=[False,True])[['pedido_id','monto']]
```

ascending=False ordena de mayor a menor.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
5        106    300
1        102    200
3        104    200
2        103    150
6        107    150
0        101    100
4        105     50
```

## Para recordar

Ordenar no modifica el original salvo que se solicite.
