---
titulo: Incrementales
orden: 10
busqueda:
  - Incrementales
  - Crear models/inc_orders.sql
plantilla: curso
---

## Explicación

Un modelo incremental conserva su relación y puede limitar filas de entrada en siguientes ejecuciones.

## Ejemplo [1] · Crear models/inc_orders.sql

```sql
{{ config(materialized='incremental', unique_key='order_id', incremental_strategy='delete+insert') }}
select * from {{ ref('stg_orders') }}
{% if is_incremental() %}
where updated_at >= (select coalesce(max(updated_at),timestamp '1900-01-01') from {{ this }})
{% endif %}
```

El filtro incremental y la estrategia de escritura son decisiones separadas.

### Resultado

Primera ejecución: cinco filas. Repetir sin cambios mantiene cinco IDs.

## Para recordar

El filtro incremental y la estrategia de escritura son decisiones separadas.
