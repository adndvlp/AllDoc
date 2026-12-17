---
titulo: Schemas, database y alias
orden: 40
busqueda:
  - Schemas, database y alias
  - Separar un modelo en esquema finance
plantilla: curso
---

## Explicación

schema y database determinan ubicación física; alias cambia el identificador de la relación.

## Ejemplo [1] · Separar un modelo en esquema finance

```sql
{{ config(schema='finance', alias='sales') }}
select * from {{ ref('fct_orders') }}
```

En Core el schema personalizado normalmente se añade a target.schema.

### Resultado

Con la macro estándar y target dbt_dev, relación dbt_dev_finance.sales.

## Para recordar

En Core el schema personalizado normalmente se añade a target.schema.
