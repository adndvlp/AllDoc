---
titulo: "MLlib: modelos y evaluación"
orden: 10
busqueda:
  - "MLlib: modelos y evaluación"
  - ajustar regresión lineal
  - mllib modelos
plantilla: curso
---

## Explicación

Spark ML incluye algoritmos de regresión, clasificación y clustering. La elección depende del objetivo y de los datos, no de una función universal.

## Ejemplo [1] · Ajustar regresión lineal

```python
from pyspark.ml.feature import VectorAssembler
from pyspark.ml.regression import LinearRegression
d = VectorAssembler(inputCols=["x"],outputCol="features").transform(ml_data)
m = LinearRegression(labelCol="target").fit(d)
print(m.coefficients,m.intercept)
```

### Resultado

Coeficiente aproximadamente 2 e intercepto aproximadamente 0.

## Para recordar

Regresión predice números; clasificación predice clases; clustering agrupa sin etiqueta.
