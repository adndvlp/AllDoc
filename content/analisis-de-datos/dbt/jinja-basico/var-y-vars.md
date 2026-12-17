---
titulo: var() y --vars
orden: 80
busqueda:
  - var() y --vars
  - Parametrizar un mínimo
plantilla: curso
---

## Explicación

var lee variables de proyecto o CLI, con un valor por defecto opcional.

## Ejemplo [1] · Parametrizar un mínimo

```sql
select order_id from {{ ref('fct_orders') }} where amount >= {{ var('min_amount',150) }}
```

\--vars cambia el valor de compilación sin editar SQL.

### Resultado

103 y 105; con dbt run --vars '{min_amount: 200}' solo 103.

## Para recordar

\--vars cambia el valor de compilación sin editar SQL.
