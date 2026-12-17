---
titulo: ephemeral
orden: 40
busqueda:
  - ephemeral
  - Crear lógica intermedia (models/lab_ephemeral.sql)
plantilla: curso
---

## Explicación

Inserta el SQL del modelo como CTE en los modelos consumidores, sin crear una relación propia.

## Ejemplo [1] · Crear lógica intermedia (models/lab_ephemeral.sql)

```sql
{{ config(materialized='ephemeral') }}
select order_id from {{ ref('fct_orders') }}
```

No consultar directamente un modelo ephemeral en el warehouse.

### Resultado

Un consumidor con ref('lab_ephemeral') incorpora la CTE; no aparece tabla lab_ephemeral.

## Para recordar

No consultar directamente un modelo ephemeral en el warehouse.
