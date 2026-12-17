---
titulo: groupByKey, join y sortByKey
orden: 40
busqueda:
  - groupByKey
  - join y sortByKey
  - unir ventas con nombres
  - rdd y spark core
plantilla: curso
---

## Explicación

groupByKey reúne todos los valores de cada clave; join combina pares de claves; sortByKey ordena por clave.

## Ejemplo [1] · Unir ventas con nombres

```python
a = spark.sparkContext.parallelize([(1,500),(2,700)])
b = spark.sparkContext.parallelize([(1,"Ana"),(2,"Luis")])
print(a.join(b).sortByKey().collect())
```

### Resultado

[(1,(500,'Ana')),(2,(700,'Luis'))].

## Para recordar

Evita groupByKey para sumas simples; puede acumular muchos valores en memoria.
