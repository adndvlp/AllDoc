---
titulo: Power BI, Tableau, Excel y conectividad
orden: 80
busqueda:
  - Power BI
  - Tableau
  - Excel
  - JDBC
  - ODBC
  - SQL connector
plantilla: curso
---

## Explicación

Herramientas BI y clientes SQL se conectan mediante conectores nativos, JDBC, ODBC o Databricks SQL Connector for Python.

## Ejemplo [1] · Conectar un cliente BI

1. Copia los detalles de conexión del warehouse autorizado.
2. Configura el conector de Databricks con OAuth y los datos solicitados.
3. Selecciona la tabla orders y valida el conteo.

### Resultado

El cliente puede obtener 8 filas si usa el dataset y permisos correctos.

## Para recordar

Usa el hostname y HTTP path del warehouse, no la URL de un notebook.
