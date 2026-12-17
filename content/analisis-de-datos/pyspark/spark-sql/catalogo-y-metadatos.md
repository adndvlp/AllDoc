---
titulo: Catálogo y metadatos
orden: 40
busqueda:
  - Catálogo y metadatos
  - comprobar una vista
  - spark sql
plantilla: curso
---

## Explicación

`spark.catalog` permite consultar tablas, bases, vistas y caché; el catálogo resuelve nombres de objetos.

## Ejemplo [1] · Comprobar una vista

```python
print(spark.catalog.tableExists("orders"))
print([t.name for t in spark.catalog.listTables() if t.name=="orders"])
```

### Resultado

True y ['orders'].

## Para recordar

Un nombre de vista no equivale a una ruta de archivos.
