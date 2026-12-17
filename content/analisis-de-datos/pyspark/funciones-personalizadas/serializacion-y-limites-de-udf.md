---
titulo: Serialización y límites de UDF
orden: 50
busqueda:
  - Serialización y límites de UDF
  - comparar planes
  - funciones personalizadas
plantilla: curso
---

## Explicación

Spark serializa funciones y variables para enviarlas a procesos Python; CloudPickle y Arrow intervienen según API. Las UDF normales cruzan la frontera JVM/Python.

## Ejemplo [1] · Comparar planes

```python
orders.select((F.col("amount")*2).alias("double")).explain()
```

### Resultado

Una expresión nativa aparece como proyección, sin etapa de evaluación de UDF Python.

## Para recordar

No captures SparkSession dentro de una UDF ni dependas de mutaciones globales del driver.
