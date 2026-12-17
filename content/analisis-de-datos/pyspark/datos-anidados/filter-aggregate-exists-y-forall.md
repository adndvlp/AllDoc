---
titulo: filter, aggregate, exists y forall
orden: 90
busqueda:
  - filter
  - aggregate
  - exists y forall
  - contar elementos positivos de una lista
  - datos anidados
plantilla: curso
---

## Explicación

Estas funciones evalúan expresiones sobre elementos de un array: seleccionan, acumulan o comprueban condiciones existenciales/universales.

## Ejemplo [1] · Contar elementos positivos de una lista

```python
d=spark.createDataFrame([([1,-2,3],)],"values ARRAY<INT>")
d.select(F.filter("values",lambda x:x>0).alias("positive"),F.aggregate("values",F.lit(0),lambda a,x:a+x).alias("sum"),F.exists("values",lambda x:x<0).alias("negative")).show()
```

### Resultado

positive=[1,3], sum=2, negative=true.

## Para recordar

No confundas F.filter de arrays con DataFrame.filter de filas.
