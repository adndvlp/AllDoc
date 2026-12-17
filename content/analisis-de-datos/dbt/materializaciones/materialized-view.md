---
titulo: materialized_view
orden: 60
busqueda:
  - materialized_view
  - Crear una vista materializada en PostgreSQL
plantilla: curso
---

## Explicación

Representa una vista materializada del motor, con refresco y configuración dependientes del adaptador.

## Ejemplo [1] · Crear una vista materializada en PostgreSQL

```sql
{{ config(materialized='materialized_view') }}
select customer_id, sum(amount) as revenue from {{ ref('fct_orders') }} group by customer_id
```

No equivale a una vista normal ni garantiza refresco automático.

### Resultado

Tres filas persistidas en una vista materializada, si el adaptador admite la configuración.

## Para recordar

No equivale a una vista normal ni garantiza refresco automático.
