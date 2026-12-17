---
titulo: IDs de particiones y filas
orden: 40
busqueda:
  - IDs de particiones y filas
  - inspeccionar distribución
  - particiones y shuffle
plantilla: curso
---

## Explicación

`spark_partition_id()` identifica la partición en la ejecución; `monotonically_increasing_id()` produce IDs crecientes únicos dentro de su evaluación, no consecutivos.

## Ejemplo [1] · Inspeccionar distribución

```python
spark.range(4,numPartitions=2).select("id",F.spark_partition_id().alias("partition")).orderBy("id").show()
```

### Resultado

(0,0),(1,0),(2,1),(3,1) en el rango de dos particiones; el ID puede cambiar tras redistribuir.

## Para recordar

No uses estos valores como clave de negocio estable entre ejecuciones.
