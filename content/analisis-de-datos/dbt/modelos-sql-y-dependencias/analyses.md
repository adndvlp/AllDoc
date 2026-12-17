---
titulo: Analyses
orden: 70
busqueda:
  - Analyses
  - Guardar una consulta puntual (analyses/revenue.sql)
plantilla: curso
---

## Explicación

Archivos SQL/Jinja en analyses se compilan pero no se materializan como modelos.

## Ejemplo [1] · Guardar una consulta puntual (analyses/revenue.sql)

```sql
select sum(amount) from {{ ref('fct_orders') }}
```

Usar compile para obtener SQL ejecutable aparte.

### Resultado

dbt compile --select revenue genera SQL; no crea una relación revenue.

## Para recordar

Usar compile para obtener SQL ejecutable aparte.
