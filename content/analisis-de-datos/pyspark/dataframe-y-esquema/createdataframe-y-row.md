---
titulo: createDataFrame y Row
orden: 20
busqueda:
  - createDataFrame y Row
  - crear registros con nombre
  - dataframe y esquema
plantilla: curso
---

## Explicación

`createDataFrame()` convierte registros de Python en un DataFrame; `Row` permite nombrar campos.

## Ejemplo [1] · Crear registros con nombre

```python
spark.createDataFrame([Row(id=1, name="Ana")]).show()
```

### Resultado

Una fila: id=1, name=Ana.

## Para recordar

El esquema puede inferirse o declararse.
