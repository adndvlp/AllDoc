---
titulo: range y Column
orden: 60
busqueda:
  - range y Column
  - construir una expresión
  - dataframe y esquema
plantilla: curso
---

## Explicación

`range()` crea una secuencia distribuida; `Column` representa una expresión que Spark evaluará sobre filas.

## Ejemplo [1] · Construir una expresión

```python
spark.range(3).select((F.col("id") * 2).alias("double")).show()
```

### Resultado

double=0,2,4.

## Para recordar

`F.col` referencia un campo; no devuelve sus valores como una lista.
