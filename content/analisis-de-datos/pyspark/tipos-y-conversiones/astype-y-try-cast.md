---
titulo: astype y try_cast
orden: 20
busqueda:
  - astype y try_cast
  - convertir texto defectuoso
  - tipos y conversiones
plantilla: curso
---

## Explicación

`astype()` es alias de cast; `try_cast()` devuelve NULL para conversiones inválidas admitidas en lugar de fallar.

## Ejemplo [1] · Convertir texto defectuoso

```python
spark.createDataFrame([("12",), ("x",)], "raw STRING").select(F.col("raw").try_cast("int").alias("value")).show()
```

### Resultado

12, NULL.

## Para recordar

En Spark 4.0+ existe Column.try_cast; el modo ANSI está activo por defecto en Spark 4.x.
