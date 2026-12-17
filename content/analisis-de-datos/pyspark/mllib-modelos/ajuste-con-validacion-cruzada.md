---
titulo: Ajuste con validación cruzada
orden: 70
busqueda:
  - Ajuste con validación cruzada
  - ajustar dos regularizaciones
  - mllib modelos
plantilla: curso
---

## Explicación

CrossValidator ejecuta entrenamiento y evaluación por folds y parámetros; TrainValidationSplit hace una sola división de validación.

## Ejemplo [1] · Ajustar dos regularizaciones

```python
from pyspark.ml.feature import VectorAssembler
from pyspark.ml.regression import LinearRegression
from pyspark.ml.tuning import CrossValidator, ParamGridBuilder
from pyspark.ml.evaluation import RegressionEvaluator
d=VectorAssembler(inputCols=["x"],outputCol="features").transform(ml_data)
lr=LinearRegression(labelCol="target")
cv=CrossValidator(estimator=lr,estimatorParamMaps=ParamGridBuilder().addGrid(lr.regParam,[0.0,0.1]).build(),evaluator=RegressionEvaluator(labelCol="target"),numFolds=2,seed=42)
print(len(cv.fit(d).avgMetrics))
```

### Resultado

2 métricas medias, una por configuración, si ambos folds contienen datos suficientes.

## Para recordar

En series temporales, usar folds aleatorios puede producir fuga; construye divisiones adecuadas.

## Nota

Dataset diminuto didáctico; no usar sus métricas para concluir calidad de producción.
