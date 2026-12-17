---
titulo: table
orden: 30
busqueda:
  - table
  - Persistir ingresos
plantilla: curso
---

## Explicación

Materializa físicamente el resultado y lo reconstruye en ejecuciones normales.

## Ejemplo [1] · Persistir ingresos

```sql
{{ config(materialized='table') }}
select sum(amount) as revenue from {{ ref('fct_orders') }}
```

Los cambios de origen requieren reconstruir el modelo para verse en la tabla.

### Resultado

Una tabla con revenue=500.

## Para recordar

Los cambios de origen requieren reconstruir el modelo para verse en la tabla.
