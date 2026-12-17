---
titulo: Arrays y pertenencia
orden: 20
busqueda:
  - Arrays y pertenencia
  - buscar etiqueta vip
  - datos anidados
plantilla: curso
---

## Explicación

`array`, `array_contains`, `size`, `array_distinct`, `array_sort` y operaciones de conjuntos trabajan sobre listas en columnas.

## Ejemplo [1] · Buscar etiqueta vip

```python
nested.select("id",F.array_contains("tags","vip").alias("vip"),F.size("tags").alias("n")).orderBy("id").show()
```

### Resultado

(1,true,3),(2,false,0).

## Para recordar

Una lista vacía no es NULL.
