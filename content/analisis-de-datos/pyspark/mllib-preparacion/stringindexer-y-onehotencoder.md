---
titulo: StringIndexer y OneHotEncoder
orden: 20
busqueda:
  - StringIndexer y OneHotEncoder
  - codificar país
  - mllib preparacion
plantilla: curso
---

## Explicación

StringIndexer convierte categorías en índices; OneHotEncoder crea vectores de indicadores. Ajusta ambos con entrenamiento y define tratamiento de categorías desconocidas.

## Ejemplo [1] · Codificar país

```python
from pyspark.ml.feature import StringIndexer, OneHotEncoder
d = spark.createDataFrame([("MX",),("MX",),("ES",)],"country STRING")
i = StringIndexer(inputCol="country",outputCol="index").fit(d).transform(d)
OneHotEncoder(inputCols=["index"],outputCols=["encoded"]).fit(i).transform(i).distinct().orderBy("index").show()
```

### Resultado

MX index=0, vector [1.0]; ES index=1, vector [0.0] con dropLast=True.

## Para recordar

No interpretes los índices de categorías como cantidades ordinales.
