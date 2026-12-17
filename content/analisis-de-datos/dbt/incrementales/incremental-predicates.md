---
titulo: Incremental predicates
orden: 100
busqueda:
  - Incremental predicates
  - Limitar escaneo del destino con merge (ejemplo PostgreSQL)
plantilla: curso
---

## Explicación

Limitan la búsqueda en el destino durante ciertas estrategias incrementales, reduciendo escaneo.

## Ejemplo [1] · Limitar escaneo del destino con merge (ejemplo PostgreSQL)

```sql
{{ config(materialized='incremental', unique_key='order_id', incremental_strategy='merge', incremental_predicates=["DBT_INTERNAL_DEST.order_date >= date '2026-01-01'"]) }}
select * from {{ ref('stg_orders') }}
```

Un predicado incorrecto puede dejar coincidencias fuera y crear duplicados.

### Resultado

Con soporte del adaptador, merge limita la coincidencia a destino desde enero; todos los IDs base están dentro del intervalo.

## Para recordar

Un predicado incorrecto puede dejar coincidencias fuera y crear duplicados.
