---
titulo: Pipeline, Estimator y Transformer
orden: 40
busqueda:
  - Pipeline
  - Estimator y Transformer
  - entrenar una regresión sencilla
  - mllib preparacion
plantilla: curso
---

## Explicación

Pipeline encadena etapas de preparación y entrenamiento; `fit()` ajusta estimadores y `transform()` aplica el PipelineModel resultante.

## Ejemplo [1] · Entrenar una regresión sencilla

```python
from pyspark.ml import Pipeline
from pyspark.ml.feature import VectorAssembler
from pyspark.ml.regression import LinearRegression
p = Pipeline(stages=[VectorAssembler(inputCols=["x"],outputCol="features"),LinearRegression(labelCol="target")])
model = p.fit(ml_data)
model.transform(ml_data).select("x","prediction").orderBy("x").show(2)
```

### Resultado

Predicciones aproximadamente 2.0 y 4.0 para x=1 y 2. Es una demostración de ajuste, no evaluación fuera de muestra.

## Para recordar

Guarda y aplica la misma preparación que utilizaste en entrenamiento.
