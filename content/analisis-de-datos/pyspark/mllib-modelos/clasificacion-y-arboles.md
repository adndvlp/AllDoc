---
titulo: Clasificación y árboles
orden: 20
busqueda:
  - Clasificación y árboles
  - entrenar un árbol de clasificación
  - mllib modelos
plantilla: curso
---

## Explicación

LogisticRegression, DecisionTreeClassifier, RandomForestClassifier y GBTClassifier aprenden clases. Hay variantes de regresión de varios de estos modelos.

## Ejemplo [1] · Entrenar un árbol de clasificación

```python
from pyspark.ml.feature import VectorAssembler
from pyspark.ml.classification import DecisionTreeClassifier
d = VectorAssembler(inputCols=["x"],outputCol="features").transform(ml_data)
m = DecisionTreeClassifier(labelCol="label",maxDepth=2,seed=42).fit(d)
m.transform(d).select("x","prediction").orderBy("x").show()
```

### Resultado

En este conjunto simple, x=1,2,3 predicen 0 y x=4,5,6 predicen 1; es desempeño sobre entrenamiento.

## Para recordar

En clasificación binaria la métrica debe considerar desbalance y coste de errores.
