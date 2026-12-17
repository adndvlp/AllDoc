---
titulo: Evaluadores y métricas
orden: 40
busqueda:
  - Evaluadores y métricas
  - calcular rmse de predicciones conocidas
  - mllib modelos
plantilla: curso
---

## Explicación

RegressionEvaluator calcula RMSE/MAE/R²; BinaryClassificationEvaluator calcula AUC; MulticlassClassificationEvaluator admite accuracy y F1, entre otras métricas.

## Ejemplo [1] · Calcular RMSE de predicciones conocidas

```python
from pyspark.ml.evaluation import RegressionEvaluator
d = spark.createDataFrame([(2.0,2.0),(4.0,5.0)],"label DOUBLE, prediction DOUBLE")
print(RegressionEvaluator(metricName="rmse").evaluate(d))
```

### Resultado

Aproximadamente 0.7071.

## Para recordar

Evalúa sobre datos no utilizados para ajustar el modelo.
