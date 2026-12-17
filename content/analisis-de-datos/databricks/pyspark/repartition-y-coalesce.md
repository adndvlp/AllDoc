---
titulo: repartition y coalesce
orden: 150
busqueda:
  - partitions
  - repartition
  - coalesce
  - shuffle
plantilla: curso
---

## Explicación

repartition redistribuye filas entre particiones, normalmente con shuffle; coalesce reduce particiones evitando un shuffle completo cuando es posible.

## Ejemplo [1] · Reducir particiones antes de una salida pequeña

```python
d=spark.table('orders').repartition(4).coalesce(2)
print(d.count())
```

### Resultado

8: cambia la distribución física, no los registros.

## Para recordar

No uses coalesce(1) sistemáticamente en grandes datasets.

## Nota

La cantidad efectiva de particiones puede depender del plan; no se usan APIs RDD.
