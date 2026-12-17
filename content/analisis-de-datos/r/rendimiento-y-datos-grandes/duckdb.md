---
titulo: DuckDB
orden: 50
busqueda:
  - DuckDB
  - OLAP
  - SQL local
plantilla: curso
---

## Explicación

DuckDB es un motor analítico embebido que puede consultar archivos y tablas desde R a través de DBI.

## Ejemplo [1] · Ejecutar SQL analítico local

```r
con <- DBI::dbConnect(duckdb::duckdb(), dbdir = ":memory:")
DBI::dbGetQuery(con, "SELECT 100 + 200 AS total")
DBI::dbDisconnect(con, shutdown = TRUE)
```

El motor ejecuta la consulta sin servidor remoto. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Una fila total=300.

## Para recordar

Proyecta columnas y filtra antes de traer datos a memoria.

## Nota

Requiere duckdb y DBI.
