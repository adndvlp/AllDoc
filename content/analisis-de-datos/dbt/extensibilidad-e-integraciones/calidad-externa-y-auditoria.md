---
titulo: Calidad externa y auditoría
orden: 70
busqueda:
  - Calidad externa y auditoría
  - Comparar dos versiones sin paquete externo
plantilla: curso
---

## Explicación

Great Expectations y Elementary amplían validaciones/observabilidad; dbt-audit-helper facilita comparar versiones de modelos.

## Ejemplo [1] · Comparar dos versiones sin paquete externo

```sql
select order_id, amount from {{ ref('fct_orders') }}
except
select order_id, amount from {{ ref('int_completed_orders') }}
```

Comparar claves, grano y diferencias de filas antes de migrar una tabla.

### Resultado

Cero filas con los modelos base; invertir EXCEPT para comprobar diferencias en ambos sentidos.

## Para recordar

Comparar claves, grano y diferencias de filas antes de migrar una tabla.
