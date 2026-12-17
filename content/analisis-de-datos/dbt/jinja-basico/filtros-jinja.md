---
titulo: Filtros Jinja
orden: 60
busqueda:
  - Filtros Jinja
  - Construir una lista de columnas
plantilla: curso
---

## Explicación

Filtros como join, default, length, map y selectattr transforman valores de plantilla.

## Ejemplo [1] · Construir una lista de columnas

```sql
{% set cols=['order_id','amount'] %}
select {{ cols | join(', ') }} from {{ ref('stg_orders') }}
```

El operador | aplica un filtro al valor de su izquierda.

### Resultado

SQL select order_id, amount from la relación de staging.

## Para recordar

El operador | aplica un filtro al valor de su izquierda.
