---
titulo: on_schema_change
orden: 80
busqueda:
  - on_schema_change
  - Fallar si cambia el esquema
plantilla: curso
---

## Explicación

Define qué hacer cuando cambia la estructura de un incremental: ignore, fail, append_new_columns o sync_all_columns.

## Ejemplo [1] · Fallar si cambia el esquema

```sql
{{ config(materialized='incremental', unique_key='order_id', on_schema_change='fail') }}
select * from {{ ref('stg_orders') }}
```

Añadir una columna no rellena automáticamente valores históricos.

### Resultado

Si se añade una columna al SELECT tras crear la relación, ejecución incremental falla en lugar de modificarla silenciosamente.

## Para recordar

Añadir una columna no rellena automáticamente valores históricos.
