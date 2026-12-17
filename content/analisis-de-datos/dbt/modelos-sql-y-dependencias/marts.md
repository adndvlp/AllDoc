---
titulo: Marts
orden: 60
busqueda:
  - Marts
  - Consultar ingresos por país
plantilla: curso
---

## Explicación

Contienen datos preparados para análisis, métricas y consumidores de negocio.

## Ejemplo [1] · Consultar ingresos por país

```sql
select country, sum(revenue) as revenue from {{ ref('customer_revenue') }} group by country order by country
```

Definir qué representa cada fila antes de publicar.

### Resultado

ES 150; MX 350; Unknown 0.

## Para recordar

Definir qué representa cada fila antes de publicar.
