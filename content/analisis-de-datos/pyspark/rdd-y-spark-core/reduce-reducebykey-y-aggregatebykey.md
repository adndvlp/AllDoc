---
titulo: reduce, reduceByKey y aggregateByKey
orden: 30
busqueda:
  - reduce
  - reduceByKey y aggregateByKey
  - sumar ventas por clave
  - rdd y spark core
plantilla: curso
---

## Explicación

reduce combina elementos; reduceByKey combina valores de una clave; aggregateByKey admite acumuladores por clave de tipo distinto.

## Ejemplo [1] · Sumar ventas por clave

```python
rdd = spark.sparkContext.parallelize([(1,500),(1,200),(2,700)])
print(rdd.reduceByKey(lambda a,b:a+b).sortByKey().collect())
```

### Resultado

[(1,700),(2,700)].

## Para recordar

La función de combinación debe ser asociativa; reduceByKey suele mover menos datos que groupByKey.
