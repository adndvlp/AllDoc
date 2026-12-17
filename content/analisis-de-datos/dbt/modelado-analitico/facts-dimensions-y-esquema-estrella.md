---
titulo: Facts, dimensions y esquema estrella
orden: 20
busqueda:
  - Facts, dimensions y esquema estrella
  - Ingresos por país
plantilla: curso
---

## Explicación

Los hechos contienen eventos y medidas; dimensiones describen entidades; una estrella conecta hechos con dimensiones.

## Ejemplo [1] · Ingresos por país

```sql
select c.country, sum(o.amount) as revenue
from {{ ref('fct_orders') }} o join {{ ref('dim_customers') }} c using(customer_id)
group by c.country order by c.country
```

Una dimensión debe ser única en la clave usada para unirla al hecho.

### Resultado

ES 150; MX 350.

## Para recordar

Una dimensión debe ser única en la clave usada para unirla al hecho.
