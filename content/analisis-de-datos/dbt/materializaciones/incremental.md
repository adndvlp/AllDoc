---
titulo: incremental
orden: 50
busqueda:
  - incremental
  - Definir una tabla incremental inicial
plantilla: curso
---

## Explicación

Persiste resultados y procesa un subconjunto de filas en ejecuciones posteriores cuando se configura el filtro.

## Ejemplo [1] · Definir una tabla incremental inicial

```sql
{{ config(materialized='incremental', unique_key='order_id') }}
select * from {{ ref('stg_orders') }}
```

La materialización sola no identifica automáticamente registros nuevos.

### Resultado

Primera ejecución: cinco filas; aún no hay filtro incremental.

## Para recordar

La materialización sola no identifica automáticamente registros nuevos.
