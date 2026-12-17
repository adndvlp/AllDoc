---
titulo: DataFrame y esquema
orden: 10
busqueda:
  - DataFrame y esquema
  - crear una tabla mínima
  - dataframe y esquema
plantilla: curso
---

## Explicación

Un DataFrame es una colección distribuida de filas con columnas nombradas y tipos definidos.

## Ejemplo [1] · Crear una tabla mínima

```python
spark.createDataFrame([(1, "Ana"), (2, "Luis")], "id INT, name STRING").show()
```

### Resultado

Columnas id, name; filas (1, Ana), (2, Luis).

## Para recordar

Una fila representa un registro; una columna representa un campo.
