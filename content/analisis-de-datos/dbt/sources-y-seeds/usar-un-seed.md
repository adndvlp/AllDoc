---
titulo: Usar un seed
orden: 50
busqueda:
  - Usar un seed
  - Traducir códigos de países
plantilla: curso
---

## Explicación

Un seed se referencia igual que un modelo mediante ref().

## Ejemplo [1] · Traducir códigos de países

```sql
select c.customer_id, s.country_name
from {{ ref('stg_customers') }} c
left join {{ ref('country_names') }} s on c.country=s.country
order by c.customer_id
```

Cargar el seed antes de consultar si no se usa build.

### Resultado

1 Mexico; 2 Mexico; 3 Spain; 4 NULL.

## Para recordar

Cargar el seed antes de consultar si no se usa build.
