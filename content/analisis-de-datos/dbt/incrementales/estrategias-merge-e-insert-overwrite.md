---
titulo: Estrategias merge e insert_overwrite
orden: 50
busqueda:
  - Estrategias merge e insert_overwrite
  - Configurar merge (alternativa para inc_orders)
plantilla: curso
---

## Explicación

merge actualiza o inserta por clave; insert_overwrite reemplaza particiones o conjuntos definidos por el adaptador.

## Ejemplo [1] · Configurar merge (alternativa para inc_orders)

```sql
{{ config(materialized='incremental', unique_key='order_id', incremental_strategy='merge') }}
select * from {{ ref('stg_orders') }}
```

Postgres 15+ admite merge mediante el adaptador compatible; insert_overwrite se usa en plataformas como BigQuery, no en el laboratorio PostgreSQL.

### Resultado

Con soporte del adaptador y PostgreSQL 15+, IDs repetidos actualizan filas en lugar de añadirlas; cinco filas.

## Para recordar

Postgres 15+ admite merge mediante el adaptador compatible; insert_overwrite se usa en plataformas como BigQuery, no en el laboratorio PostgreSQL.
