---
titulo: Arrays, structs, maps y explode
orden: 130
busqueda:
  - nested data
  - array
  - struct
  - map
  - explode
plantilla: curso
---

## Explicación

PySpark permite acceder a campos anidados y expandir colecciones. explode crea una fila por elemento.

## Ejemplo [1] · Desplegar dos productos

```python
spark.createDataFrame([(1,[10,20])],['id','productos']).select('id',F.explode('productos').alias('product_id')).orderBy('product_id').show()
```

### Resultado

(1,10), (1,20).

## Para recordar

Una expansión puede aumentar la cantidad de filas.
