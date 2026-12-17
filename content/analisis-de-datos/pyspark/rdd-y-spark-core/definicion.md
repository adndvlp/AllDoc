---
titulo: RDD y Spark Core
orden: 10
busqueda:
  - RDD y Spark Core
  - crear una colección distribuida
  - rdd y spark core
plantilla: curso
---

## Explicación

RDD es una colección distribuida e inmutable de objetos, con dependencias que permiten reconstruir particiones perdidas.

## Ejemplo [1] · Crear una colección distribuida

```python
rdd = spark.sparkContext.parallelize([1,2,3],2)
print(rdd.collect())
```

### Resultado

[1,2,3].

## Para recordar

Para datos tabulares, prefiere DataFrames; RDD es útil para lógica de bajo nivel en Spark clásico.
