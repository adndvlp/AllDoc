---
titulo: Data Lake, Warehouse y Lakehouse
orden: 50
busqueda:
  - Data Lake
  - Warehouse y Lakehouse
  - inspeccionar capacidades de una tabla
  - etl y modelado
plantilla: curso
---

## Explicación

Un lake almacena datos en archivos; un warehouse ofrece datos gestionados para consulta; un lakehouse combina almacenamiento de lake con capacidades de tablas gestionadas. Delta Lake, Iceberg y Hudi son formatos o capas de tablas externas a Spark Core.

## Ejemplo [1] · Inspeccionar capacidades de una tabla

1. elegir un proveedor de tabla compatible
2. registrar un catálogo de prueba
3. escribir una tabla
4. consultar su historial, esquema y operaciones soportadas según documentación del proveedor.

### Resultado

Se obtiene una tabla gestionada con las capacidades ofrecidas por el proveedor, no por todo DataFrame genérico.

## Para recordar

Parquet por sí solo no aporta transacciones de tabla ni MERGE.

## Nota

Requiere instalar y configurar el proveedor; no hay un comando universal para los tres.
