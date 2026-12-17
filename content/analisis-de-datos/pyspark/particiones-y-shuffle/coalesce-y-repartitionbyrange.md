---
titulo: coalesce y repartitionByRange
orden: 60
busqueda:
  - coalesce y repartitionByRange
  - reducir particiones
  - particiones y shuffle
plantilla: curso
---

## Explicación

Coalesce reduce particiones con poca redistribución; repartitionByRange intenta distribuir valores de orden en rangos.

## Ejemplo [1] · Reducir particiones

```python
d=spark.range(10,numPartitions=4).coalesce(2)
print(d.rdd.getNumPartitions())
```

### Resultado

2\.

## Para recordar

Revisa tamaño de particiones y skew antes de compactar.
