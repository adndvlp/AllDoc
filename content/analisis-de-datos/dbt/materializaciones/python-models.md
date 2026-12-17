---
titulo: Python models
orden: 70
busqueda:
  - Python models
  - Filtrar pedidos en un modelo Snowpark (alternativo)
plantilla: curso
---

## Explicación

Permiten implementar transformaciones en Python usando la interfaz dbt y el motor compatible.

## Ejemplo [1] · Filtrar pedidos en un modelo Snowpark (alternativo)

```python
def model(dbt, session):
    dbt.config(materialized="table")
    return dbt.ref("stg_orders").filter("STATUS = 'completed'")
```

No se ejecutan como modelos Python sobre dbt-postgres.

### Resultado

Cuatro filas si los mismos datos están en Snowflake y las columnas siguen el casing indicado.

## Para recordar

No se ejecutan como modelos Python sobre dbt-postgres.

## Nota

Requiere adaptador Snowflake y entorno Python compatible; BigQuery y Databricks tienen sus propias APIs.
