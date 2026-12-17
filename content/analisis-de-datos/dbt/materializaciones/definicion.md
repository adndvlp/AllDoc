---
titulo: Materializaciones
orden: 10
busqueda:
  - Materializaciones
  - Construir una tabla (models/lab_orders.sql)
plantilla: curso
---

## Explicación

La materialización determina cómo dbt representa el resultado de un modelo en el motor.

## Ejemplo [1] · Construir una tabla (models/lab_orders.sql)

```sql
{{ config(materialized='table') }}
select * from {{ ref('fct_orders') }}
```

La misma consulta puede ser una vista, tabla o parte de otra consulta.

### Resultado

Una tabla lab_orders con cuatro filas después de dbt run --select lab_orders.

## Para recordar

La misma consulta puede ser una vista, tabla o parte de otra consulta.
