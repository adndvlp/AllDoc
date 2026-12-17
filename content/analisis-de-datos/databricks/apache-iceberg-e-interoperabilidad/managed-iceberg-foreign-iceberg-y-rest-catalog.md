---
titulo: Managed Iceberg, foreign Iceberg y REST Catalog
orden: 30
busqueda:
  - managed Iceberg
  - foreign Iceberg
  - Iceberg REST catalog
plantilla: curso
---

## Explicación

Unity Catalog admite modalidades Iceberg administradas y extranjeras según disponibilidad. Iceberg REST Catalog permite a motores compatibles descubrir y acceder a tablas mediante una API estándar.

## Ejemplo [1] · Conectar un lector Iceberg externo

1. Registra una tabla Iceberg de prueba en Unity Catalog.
2. Configura un cliente compatible con el endpoint REST, credenciales y permisos.
3. Lee el conteo y compáralo con Databricks.

### Resultado

El lector autorizado obtiene el mismo snapshot lógico si soporta las características usadas.

## Para recordar

Comprueba permisos y capacidades de lectura/escritura del cliente.
