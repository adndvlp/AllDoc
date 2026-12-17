---
titulo: Grain y fan-out
orden: 30
busqueda:
  - Grain y fan-out
  - Detectar multiplicación de clientes
plantilla: curso
---

## Explicación

Grain es la unidad de cada fila; fan-out es la multiplicación de filas por un join uno-a-muchos.

## Ejemplo [1] · Detectar multiplicación de clientes

```sql
select count(*) as joined_rows, count(distinct c.customer_id) as customers
from {{ ref('dim_customers') }} c left join {{ ref('fct_orders') }} o using(customer_id)
```

Agregar antes de unir hechos cuando sus granos difieren.

### Resultado

joined_rows=5; customers=4. Ana aparece dos veces.

## Para recordar

Agregar antes de unir hechos cuando sus granos difieren.
