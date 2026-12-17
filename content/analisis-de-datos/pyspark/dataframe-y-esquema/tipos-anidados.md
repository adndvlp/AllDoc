---
titulo: Tipos anidados
orden: 50
busqueda:
  - Tipos anidados
  - crear datos anidados
  - dataframe y esquema
plantilla: curso
---

## Explicación

ArrayType guarda listas, MapType pares clave-valor y StructType registros con campos internos.

## Ejemplo [1] · Crear datos anidados

```python
spark.createDataFrame([(["a", "b"], {"mx": 2}, (1, "Ana"))], "tags ARRAY<STRING>, stock MAP<STRING,INT>, person STRUCT<id:INT,name:STRING>").printSchema()
```

### Resultado

Tres columnas con tipos array, map y struct, respectivamente.

## Para recordar

No confundas una columna array con varias filas.
