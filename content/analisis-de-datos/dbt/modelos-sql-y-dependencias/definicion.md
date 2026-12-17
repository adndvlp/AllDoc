---
titulo: Modelos SQL y dependencias
orden: 10
busqueda:
  - Modelos SQL y dependencias
  - Crear un modelo de pedidos grandes (models/large_orders.sql)
plantilla: curso
---

## Explicación

Un modelo SQL es un SELECT guardado en models; dbt genera las operaciones necesarias para construir su relación.

## Ejemplo [1] · Crear un modelo de pedidos grandes (models/large_orders.sql)

```sql
select order_id, amount from {{ ref('stg_orders') }} where amount >= 150
```

No escribir CREATE TABLE para un modelo SQL habitual.

### Resultado

103:200 y 105:150 tras dbt run --select large_orders.

## Para recordar

No escribir CREATE TABLE para un modelo SQL habitual.
