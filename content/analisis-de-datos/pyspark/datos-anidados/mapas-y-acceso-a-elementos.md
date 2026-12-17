---
titulo: Mapas y acceso a elementos
orden: 50
busqueda:
  - Mapas y acceso a elementos
  - consultar stock por país
  - datos anidados
plantilla: curso
---

## Explicación

create_map, map_from_arrays y map_from_entries construyen mapas; map_keys/map_values extraen colecciones; element_at obtiene un elemento.

## Ejemplo [1] · Consultar stock por país

```python
nested.select("id",F.element_at("stock",F.lit("MX")).alias("mx_stock")).orderBy("id").show()
```

### Resultado

(1,2),(2,NULL).

## Para recordar

Los arrays usan posiciones de base 1 en element_at, los mapas usan claves.
