---
titulo: Arquitectura y fundamentos
orden: 10
busqueda:
  - lakehouse
  - plataforma
  - arquitectura
plantilla: curso
---

## Explicación

Databricks reúne almacenamiento, cómputo, análisis y gobernanza en una plataforma cloud. El almacenamiento conserva los datos y el cómputo ejecuta las consultas.

## Ejemplo [1] · Identificar los componentes de una consulta

1. Abre Catalog Explorer y localiza `orders`.
2. Abre SQL Editor y selecciona un SQL Warehouse.
3. Ejecuta `SELECT COUNT(*) FROM orders`.

### Resultado

El almacén ejecuta la consulta sobre la tabla registrada; el conteo del dataset es 8.

## Para recordar

Los datos y el cómputo tienen ciclos de vida independientes.
