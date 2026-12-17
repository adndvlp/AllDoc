---
titulo: DataFrameWriterV2
orden: 30
busqueda:
  - DataFrameWriterV2
  - crear una tabla en catálogo v2
  - tablas y catalogos
plantilla: curso
---

## Explicación

`writeTo()` ofrece create, replace, createOrReplace, append y overwritePartitions para tablas y catálogos V2 que implementen esas operaciones.

## Ejemplo [1] · Crear una tabla en catálogo V2

```python
orders.writeTo("demo.sales.orders").using("iceberg").createOrReplace()
```

### Resultado

Se crea o reemplaza la tabla de prueba con 6 pedidos si el catálogo y proveedor admiten la operación.

## Para recordar

No todos los proveedores admiten reemplazo, escritura dinámica ni MERGE.

## Nota

Ejemplo externo: requiere catálogo Iceberg llamado demo, namespace sales y dependencias compatibles; no ejecutar contra producción.
