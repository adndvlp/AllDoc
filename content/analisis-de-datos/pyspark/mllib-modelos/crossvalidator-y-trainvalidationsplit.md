---
titulo: CrossValidator y TrainValidationSplit
orden: 50
busqueda:
  - CrossValidator y TrainValidationSplit
  - construir una cuadrícula
  - mllib modelos
plantilla: curso
---

## Explicación

ParamGridBuilder construye combinaciones de hiperparámetros; CrossValidator usa varios folds y TrainValidationSplit una separación para validación.

## Ejemplo [1] · Construir una cuadrícula

```python
from pyspark.ml.regression import LinearRegression
from pyspark.ml.tuning import ParamGridBuilder
lr = LinearRegression()
grid = ParamGridBuilder().addGrid(lr.regParam,[0.0,0.1]).addGrid(lr.maxIter,[10,20]).build()
print(len(grid))
```

### Resultado

4 combinaciones; se pasan a CrossValidator o TrainValidationSplit junto con estimador y evaluador.

## Para recordar

Ajusta en entrenamiento/validación y conserva una prueba final independiente; el coste crece con combinaciones y folds.
