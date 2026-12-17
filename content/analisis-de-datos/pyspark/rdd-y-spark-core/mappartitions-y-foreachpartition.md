---
titulo: mapPartitions y foreachPartition
orden: 50
busqueda:
  - mapPartitions y foreachPartition
  - contar elementos por partición
  - rdd y spark core
plantilla: curso
---

## Explicación

mapPartitions recibe un iterador por partición; foreachPartition ejecuta efectos secundarios por partición.

## Ejemplo [1] · Contar elementos por partición

```python
rdd = spark.sparkContext.parallelize([1,2,3,4],2)
print(rdd.mapPartitions(lambda it:[sum(1 for _ in it)]).collect())
```

### Resultado

[2,2].

## Para recordar

Los efectos externos pueden repetirse si falla y se reintenta una tarea.
