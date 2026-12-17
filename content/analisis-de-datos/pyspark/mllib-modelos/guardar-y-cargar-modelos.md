---
titulo: Guardar y cargar modelos
orden: 60
busqueda:
  - Guardar y cargar modelos
  - persistir un pipeline entrenado
  - mllib modelos
plantilla: curso
---

## Explicación

Los modelos y PipelineModel pueden persistirse mediante write/save y recuperarse con load de la clase correspondiente.

## Ejemplo [1] · Persistir un pipeline entrenado

```python
from pyspark.ml import Pipeline, PipelineModel
from pyspark.ml.feature import VectorAssembler
from pyspark.ml.regression import LinearRegression
m = Pipeline(stages=[VectorAssembler(inputCols=["x"],outputCol="features"),LinearRegression(labelCol="target")]).fit(ml_data)
p = str(base / "model")
m.write().overwrite().save(p)
print(PipelineModel.load(p).transform(ml_data).count())
```

### Resultado

6 predicciones después de recargar el modelo.

## Para recordar

Versiona el modelo junto con esquema, preparación y métricas.
