---
titulo: Estadística descriptiva
orden: 60
busqueda:
  - Estadística descriptiva
  - medir correlación de dos columnas
  - agregacion
plantilla: curso
---

## Explicación

`stddev` y `variance` calculan dispersión muestral; `stddev_pop` y `var_pop` son poblacionales; `corr` y `covar_pop` estudian dos variables.

## Ejemplo [1] · Medir correlación de dos columnas

```python
d = spark.createDataFrame([(1,2),(2,4),(3,6)], "x INT, y INT")
d.agg(F.corr("x","y").alias("r"), F.variance("x").alias("var")).show()
```

### Resultado

r=1.0, var=1.0.

## Para recordar

Correlación no implica causalidad.
