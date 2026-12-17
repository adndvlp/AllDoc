---
titulo: intersect, intersectAll, subtract y exceptAll
orden: 30
busqueda:
  - intersect
  - intersectAll
  - subtract y exceptAll
  - restar filas preservando multiplicidad
  - operaciones de conjuntos
plantilla: curso
---

## Explicación

intersect y subtract eliminan duplicados en el resultado; intersectAll y exceptAll respetan multiplicidades.

## Ejemplo [1] · Restar filas preservando multiplicidad

```python
a = spark.createDataFrame([(1,),(1,),(2,)],"id INT")
b = spark.createDataFrame([(1,)],"id INT")
a.exceptAll(b).orderBy("id").show()
```

### Resultado

1,2. Con subtract quedaría solo 2.

## Para recordar

Estas operaciones alinean por posición; revisa el orden de columnas.
