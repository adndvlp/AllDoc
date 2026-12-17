---
titulo: Lineage y checkpoint de RDD
orden: 80
busqueda:
  - Lineage y checkpoint de RDD
  - consultar dependencias
  - rdd y spark core
plantilla: curso
---

## Explicación

El lineage registra transformaciones para reconstruir particiones; checkpoint puede truncar ese historial en almacenamiento fiable.

## Ejemplo [1] · Consultar dependencias

```python
rdd = spark.sparkContext.parallelize([1,2,3]).map(lambda x:x*2)
print(rdd.toDebugString())
```

### Resultado

Una representación de las dependencias del RDD, con nombres e IDs que varían.

## Para recordar

Llama una acción después de marcar el checkpoint para materializarlo.
