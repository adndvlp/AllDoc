---
titulo: Metadatos e intervalos de vigencia
orden: 60
busqueda:
  - Metadatos e intervalos de vigencia
  - Ver historial de Ana
plantilla: curso
---

## Explicación

dbt_valid_from y dbt_valid_to delimitan versiones; dbt_scd_id identifica una versión.

## Ejemplo [1] · Ver historial de Ana

```sql
select customer_id, country, dbt_valid_from, dbt_valid_to from {{ ref('customer_history') }} where customer_id=1 order by dbt_valid_from
```

Con dbt_valid_to_current configurado, la fila actual puede tener fecha centinela en vez de NULL.

### Resultado

Después de la actualización: una versión MX cerrada y una ES vigente.

## Para recordar

Con dbt_valid_to_current configurado, la fila actual puede tener fecha centinela en vez de NULL.
