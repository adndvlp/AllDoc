---
titulo: Adaptadores y warehouse
orden: 40
busqueda:
  - Adaptadores y warehouse
  - Inspeccionar el adaptador local
plantilla: curso
---

## Explicación

Un adaptador traduce operaciones de dbt al motor de datos, como PostgreSQL, Snowflake, BigQuery, Redshift, Databricks o DuckDB.

## Ejemplo [1] · Inspeccionar el adaptador local

```bash
dbt --version
```

El SQL y las materializaciones disponibles dependen del adaptador.

### Resultado

Aparece postgres entre los plugins si está instalado.

## Para recordar

El SQL y las materializaciones disponibles dependen del adaptador.
