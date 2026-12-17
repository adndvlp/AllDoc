---
titulo: repartition, coalesce y repartitionByRange
orden: 20
busqueda:
  - repartition
  - coalesce y repartitionByRange
  - redistribuir por cliente
  - particiones y shuffle
plantilla: curso
---

## Explicación

`repartition` redistribuye normalmente mediante shuffle; `coalesce` reduce particiones sin shuffle completo; `repartitionByRange` distribuye según rangos aproximados.

## Ejemplo [1] · Redistribuir por cliente

```python
d = orders.repartition(3,"customer_id")
print(d.rdd.getNumPartitions())
```

### Resultado

3 con repartition explícito.

## Para recordar

Coalesce no aumenta efectivamente el número de particiones y puede concentrar trabajo.
