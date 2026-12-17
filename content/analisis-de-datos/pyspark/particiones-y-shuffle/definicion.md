---
titulo: Particiones y shuffle
orden: 10
busqueda:
  - Particiones y shuffle
  - consultar particiones de un rango
  - particiones y shuffle
plantilla: curso
---

## Explicación

Una partición es una porción de datos procesable por una tarea. Shuffle redistribuye datos entre particiones, por ejemplo al agrupar o unir claves.

## Ejemplo [1] · Consultar particiones de un rango

```python
print(spark.range(10,numPartitions=2).rdd.getNumPartitions())
```

### Resultado

2 en Spark clásico.

## Para recordar

Distribuir mejor datos no significa crear tantas particiones como filas.
