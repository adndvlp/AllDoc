---
titulo: StructType y StructField
orden: 30
busqueda:
  - StructType y StructField
  - declarar un esquema
  - dataframe y esquema
plantilla: curso
---

## Explicación

`StructType` describe el conjunto de campos; `StructField` define nombre, tipo y si admite NULL.

## Ejemplo [1] · Declarar un esquema

```python
schema = T.StructType([T.StructField("id", T.IntegerType(), False), T.StructField("name", T.StringType(), True)])
spark.createDataFrame([(1, "Ana")], schema).printSchema()
```

### Resultado

id integer no nullable; name string nullable.

## Para recordar

Un esquema explícito evita inferencias incorrectas.
