---
titulo: dbt
orden: 50
busqueda:
  - dbt
  - crear modelo de ventas completadas
plantilla: curso
---

## Explicación

dbt transforma datos mediante modelos SQL, dependencias y tests; Snowflake ejecuta las consultas compiladas.

## Ejemplo [1] · Crear modelo de ventas completadas

```sql
-- models/completed_orders.sql (dbt)
SELECT ORDER_ID,AMOUNT
FROM {{ source('practice','orders') }}
WHERE STATUS='completed'
```

### Resultado

Al ejecutar dbt run con dbt-snowflake y la source practice.orders definida para ALLDOC_LAB.PRACTICE.ORDERS, el modelo devuelve 6 filas.

## Para recordar

dbt no reemplaza el warehouse ni crea por sí solo una fuente de datos externa.

## Nota

Requiere proyecto dbt, source YAML, adaptador y perfil; el Jinja no se pega directamente en Snowsight.
