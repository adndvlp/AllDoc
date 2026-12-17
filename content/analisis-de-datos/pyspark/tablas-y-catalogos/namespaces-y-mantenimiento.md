---
titulo: Namespaces y mantenimiento
orden: 50
busqueda:
  - Namespaces y mantenimiento
  - consultar y refrescar una tabla
  - tablas y catalogos
plantilla: curso
---

## Explicación

Los namespaces agrupan tablas; listTables/tableExists consultan metadatos y refreshTable invalida datos y metadatos en caché de una tabla.

## Ejemplo [1] · Consultar y refrescar una tabla

```python
print(spark.catalog.tableExists("orders"))
spark.catalog.refreshTable("orders")
```

### Resultado

True; la vista existente se refresca sin modificar sus filas.

## Para recordar

Refresh no repara datos ni ejecuta transformaciones de negocio.
