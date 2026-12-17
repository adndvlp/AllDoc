---
titulo: "MLlib: preparación y pipelines"
orden: 10
busqueda:
  - "MLlib: preparación y pipelines"
  - crear vector de características
  - mllib preparacion
plantilla: curso
---

## Explicación

MLlib ofrece aprendizaje automático distribuido; la API principal utiliza DataFrames (`pyspark.ml`). Un Transformer transforma filas y un Estimator aprende un modelo con fit.

## Ejemplo [1] · Crear vector de características

```python
from pyspark.ml.feature import VectorAssembler
va = VectorAssembler(inputCols=["x"],outputCol="features")
va.transform(ml_data).select("x","features").orderBy("x").show(2)
```

### Resultado

(1.0,[1.0]),(2.0,[2.0]).

## Para recordar

Un modelo entrenado es un Transformer; no ajustes datos de prueba.
