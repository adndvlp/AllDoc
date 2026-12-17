---
titulo: Accumulators
orden: 90
busqueda:
  - Accumulators
  - contar elementos en una acción pequeña
  - rdd y spark core
plantilla: curso
---

## Explicación

Los accumulators permiten acumular métricas desde tareas y leerlas en el driver. Las contribuciones pueden verse afectadas por cómo se reejecuta la lógica.

## Ejemplo [1] · Contar elementos en una acción pequeña

```python
acc=spark.sparkContext.accumulator(0)
spark.sparkContext.parallelize([1,2,3]).foreach(lambda x:acc.add(1))
print(acc.value)
```

### Resultado

3 en una ejecución local sin fallos.

## Para recordar

No uses acumuladores para conteos críticos; agrega el dataset directamente.
