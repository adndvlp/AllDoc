---
titulo: SparkSession
orden: 10
busqueda:
  - SparkSession
  - crear una sesión local
  - spark session
plantilla: curso
---

## Explicación

`SparkSession` es la entrada para crear DataFrames, leer datos y ejecutar Spark SQL.

## Ejemplo [1] · Crear una sesión local

```python
spark = SparkSession.builder.master("local[2]").appName("AllDoc").getOrCreate()
```

### Resultado

Una sesión local con dos hilos de ejecución disponibles.

## Para recordar

Una sesión concentra la configuración y el acceso a los datos.
