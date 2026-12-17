---
titulo: Clustering
orden: 30
busqueda:
  - Clustering
  - agrupar seis observaciones
  - mllib modelos
plantilla: curso
---

## Explicación

KMeans agrupa vectores por cercanía a centros; el identificador numérico de cluster no representa una jerarquía.

## Ejemplo [1] · Agrupar seis observaciones

```python
from pyspark.ml.feature import VectorAssembler
from pyspark.ml.clustering import KMeans
d = VectorAssembler(inputCols=["x"],outputCol="features").transform(ml_data)
m = KMeans(k=2,seed=42).fit(d)
print(len(m.clusterCenters()))
```

### Resultado

2 centros; sus valores y etiquetas pueden depender del ajuste.

## Para recordar

Escala características si las unidades son muy distintas.
