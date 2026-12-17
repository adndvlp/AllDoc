---
titulo: NaN y eqNullSafe
orden: 40
busqueda:
  - NaN y eqNullSafe
  - comprobar ambos casos
  - nulos y condicionales
plantilla: curso
---

## Explicación

NaN es un valor de punto flotante distinto de NULL; `isnan()` lo detecta. `eqNullSafe()` compara incluso dos nulos.

## Ejemplo [1] · Comprobar ambos casos

```python
d = spark.createDataFrame([(float("nan"),), (None,)], "x DOUBLE")
d.select(F.isnan("x").alias("nan"), F.col("x").isNull().alias("null")).show()
```

### Resultado

(true,false), (false,true), sin orden garantizado.

## Para recordar

En Spark, NaN tiene reglas especiales de comparación.
