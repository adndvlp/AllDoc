---
titulo: Observation y observe
orden: 50
busqueda:
  - Observation y observe
  - medir filas y total
  - recursos y observabilidad
plantilla: curso
---

## Explicación

`Observation` recoge agregados de un DataFrame batch durante una acción, sin construir una consulta separada para esas métricas.

## Ejemplo [1] · Medir filas y total

```python
from pyspark.sql import Observation
obs = Observation("quality")
d = orders.observe(obs,F.count(F.lit(1)).alias("rows"),F.sum("amount").alias("total"))
d.count()
print(obs.get)
```

### Resultado

Diccionario con rows=6 y total=2600.

## Para recordar

Lee las métricas después de la primera acción sobre el DataFrame observado.
