---
titulo: Escalamiento
orden: 30
busqueda:
  - Escalamiento
  - escalar valores de 1 a 6
  - mllib preparacion
plantilla: curso
---

## Explicación

StandardScaler centra opcionalmente y escala por desviación estándar; MinMaxScaler lleva características a un intervalo (por defecto 0–1).

## Ejemplo [1] · Escalar valores de 1 a 6

```python
from pyspark.ml.feature import VectorAssembler, MinMaxScaler
d = VectorAssembler(inputCols=["x"],outputCol="features").transform(ml_data)
MinMaxScaler(inputCol="features",outputCol="scaled").fit(d).transform(d).select("x","scaled").orderBy("x").show(2)
```

### Resultado

1.0→[0.0], 2.0→[0.2].

## Para recordar

Ajusta el scaler solo con entrenamiento y reutilízalo en validación y prueba.
