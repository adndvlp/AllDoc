---
titulo: Broadcast variables y accumulators
orden: 70
busqueda:
  - Broadcast variables y accumulators
  - aplicar un factor compartido
  - rdd y spark core
plantilla: curso
---

## Explicación

Una variable broadcast distribuye una copia de solo lectura; un accumulator recibe contribuciones de tareas y se consulta en driver.

## Ejemplo [1] · Aplicar un factor compartido

```python
bc = spark.sparkContext.broadcast(2)
print(spark.sparkContext.parallelize([1,2,3]).map(lambda x:x*bc.value).collect())
bc.destroy()
```

### Resultado

[2,4,6].

## Para recordar

No uses acumuladores como registro exacto de negocio ante reintentos o reevaluaciones.
