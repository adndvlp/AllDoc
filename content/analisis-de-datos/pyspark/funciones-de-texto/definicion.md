---
titulo: Funciones de texto
orden: 10
busqueda:
  - Funciones de texto
  - convertir nombres a mayúsculas
  - funciones de texto
plantilla: curso
---

## Explicación

Las funciones de `pyspark.sql.functions` transforman columnas de texto sin bucles Python.

## Ejemplo [1] · Convertir nombres a mayúsculas

```python
customers.select(F.upper("name").alias("name")).orderBy("name").show()
```

### Resultado

ANA, DIEGO, LUIS, MARTA, SOFIA.

## Para recordar

Usa funciones nativas antes de UDFs.
