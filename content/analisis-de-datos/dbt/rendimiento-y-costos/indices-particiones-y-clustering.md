---
titulo: Índices, particiones y clustering
orden: 30
busqueda:
  - Índices, particiones y clustering
  - Crear índices con configuración PostgreSQL
plantilla: curso
---

## Explicación

Los mecanismos físicos dependen del motor: índices PostgreSQL, particiones/clustering BigQuery, clustering Snowflake, etc.

## Ejemplo [1] · Crear índices con configuración PostgreSQL

```sql
{{ config(materialized='table', indexes=[{'columns':['customer_id']}]) }}
select * from {{ ref('fct_orders') }}
```

No copiar configuraciones entre adaptadores.

### Resultado

La tabla lab_example tiene un índice en customer_id si el adaptador admite indexes; no garantiza mejora con pocos datos.

## Para recordar

No copiar configuraciones entre adaptadores.
