---
titulo: Operaciones de conjuntos
orden: 10
busqueda:
  - Operaciones de conjuntos
  - combinar dos listas
  - operaciones de conjuntos
plantilla: curso
---

## Explicación

Las operaciones de conjuntos combinan DataFrames con esquemas compatibles; pueden preservar o eliminar duplicados según el método.

## Ejemplo [1] · Combinar dos listas

```python
a = spark.createDataFrame([(1,),(2,)],"id INT")
b = spark.createDataFrame([(2,),(3,)],"id INT")
a.union(b).orderBy("id").show()
```

### Resultado

1,2,2,3.

## Para recordar

`union()` conserva repetidos, como SQL UNION ALL.
