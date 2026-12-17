---
titulo: Operaciones entre arrays y maps
orden: 60
busqueda:
  - Operaciones entre arrays y maps
  - eliminar etiquetas repetidas y ordenar
  - datos anidados
plantilla: curso
---

## Explicación

array_union, array_intersect y array_except comparan listas; flatten aplana listas; arrays_zip combina posiciones; map_concat une mapas.

## Ejemplo [1] · Eliminar etiquetas repetidas y ordenar

```python
nested.select("id",F.array_sort(F.array_distinct("tags")).alias("tags")).orderBy("id").show()
```

### Resultado

(1,[new,vip]),(2,[]).

## Para recordar

Para claves de map repetidas revisa spark.sql.mapKeyDedupPolicy.
