---
titulo: Testing y depuración
orden: 10
busqueda:
  - Testing y depuración
  - comprobar una agregación
  - testing y depuracion
plantilla: curso
---

## Explicación

Las pruebas de DataFrames comparan datos y esquema usando conjuntos pequeños con resultados conocidos. Las pruebas de integración comprueban fuentes y destinos reales de prueba.

## Ejemplo [1] · Comprobar una agregación

```python
from pyspark.testing.utils import assertDataFrameEqual
actual = orders.groupBy("customer_id").agg(F.sum("amount").alias("total"))
expected = spark.createDataFrame([(1,700),(2,1000),(3,900)],"customer_id INT, total LONG")
assertDataFrameEqual(actual,expected)
```

### Resultado

La aserción termina sin error; no exige orden de filas por defecto.

## Para recordar

Prueba también nulos, empates, duplicados y entradas vacías.
