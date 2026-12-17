---
titulo: Hooks de modelo
orden: 60
busqueda:
  - Hooks de modelo
  - Analizar estadísticas de una tabla PostgreSQL
plantilla: curso
---

## Explicación

pre_hook y post_hook ejecutan SQL antes o después de construir un recurso.

## Ejemplo [1] · Analizar estadísticas de una tabla PostgreSQL

```sql
{{ config(materialized='table', post_hook='analyze {{ this }}') }}
select * from {{ ref('fct_orders') }}
```

Evitar efectos secundarios no idempotentes; comportamiento transaccional depende del adaptador.

### Resultado

Se construye lab_example y se ejecuta ANALYZE sobre su relación.

## Para recordar

Evitar efectos secundarios no idempotentes; comportamiento transaccional depende del adaptador.
