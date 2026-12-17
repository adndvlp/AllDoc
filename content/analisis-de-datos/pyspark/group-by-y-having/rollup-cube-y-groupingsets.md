---
titulo: rollup, cube y groupingSets
orden: 40
busqueda:
  - rollup
  - cube y groupingSets
  - contar pedidos y total general
  - group by y having
plantilla: curso
---

## Explicación

`rollup` calcula subtotales jerárquicos; `cube` genera todas las combinaciones de dimensiones; `groupingSets` elige combinaciones concretas.

## Ejemplo [1] · Contar pedidos y total general

```python
orders.rollup("status").agg(F.count("*").alias("n"), F.grouping("status").alias("subtotal")).orderBy("subtotal","status").show()
```

### Resultado

cancelled=1, completed=5, total general=NULL,6 con subtotal=1.

## Para recordar

Usa grouping/grouping_id para distinguir subtotales de nulos reales.
