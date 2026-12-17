---
titulo: map, flatMap y filter
orden: 20
busqueda:
  - map
  - flatMap y filter
  - separar etiquetas
  - rdd y spark core
plantilla: curso
---

## Explicación

`map` transforma cada elemento en uno; `flatMap` produce cero o varios; `filter` conserva los que cumplen una condición.

## Ejemplo [1] · Separar etiquetas

```python
rdd = spark.sparkContext.parallelize(["vip new","vip"])
print(rdd.flatMap(str.split).distinct().sortBy(lambda x:x).collect())
```

### Resultado

['new','vip'].

## Para recordar

Estas funciones Python operan sobre objetos, no sobre Column.
