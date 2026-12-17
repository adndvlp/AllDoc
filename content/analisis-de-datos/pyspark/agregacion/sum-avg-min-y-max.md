---
titulo: SUM, AVG, MIN y MAX
orden: 30
busqueda:
  - SUM
  - AVG
  - MIN y MAX
  - resumir importes
  - agregacion
plantilla: curso
---

## Explicación

Estas agregaciones suman, promedian o encuentran extremos; ignoran NULL.

## Ejemplo [1] · Resumir importes

```python
orders.agg(F.sum("amount").alias("total"), F.avg("amount").alias("avg"), F.min("amount").alias("min"), F.max("amount").alias("max")).show()
```

### Resultado

2600, 433.333333… ,100,800.

## Para recordar

AVG no divide por todas las filas si hay nulos en la columna.
