---
titulo: Higher-order functions
orden: 70
busqueda:
  - Higher-order functions
  - convertir etiquetas a mayúsculas
  - datos anidados
plantilla: curso
---

## Explicación

`transform`, `filter`, `aggregate`, `exists` y `forall` expresan operaciones sobre arrays mediante lambdas de Column.

## Ejemplo [1] · Convertir etiquetas a mayúsculas

```python
nested.select("id",F.transform("tags",lambda x:F.upper(x)).alias("tags")).orderBy("id").show()
```

### Resultado

(1,[VIP,NEW,VIP]),(2,[]).

## Para recordar

Estas lambdas construyen expresiones Spark, no bucles Python por fila.
