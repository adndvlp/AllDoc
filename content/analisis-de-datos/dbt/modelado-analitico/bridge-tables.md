---
titulo: Bridge tables
orden: 50
busqueda:
  - Bridge tables
  - Crear una relación cliente-mes de compra
plantilla: curso
---

## Explicación

Representan relaciones muchos-a-muchos entre entidades.

## Ejemplo [1] · Crear una relación cliente-mes de compra

```sql
select distinct customer_id, date_trunc('month',order_date)::date as month from {{ ref('fct_orders') }}
```

Una tabla puente puede multiplicar medidas si no se define atribución.

### Resultado

Tres relaciones: cliente 1 enero, 2 enero, 3 febrero.

## Para recordar

Una tabla puente puede multiplicar medidas si no se define atribución.
