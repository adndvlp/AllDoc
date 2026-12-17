---
titulo: Lineage e impacto
orden: 40
busqueda:
  - Lineage e impacto
  - Identificar afectados por staging
plantilla: curso
---

## Explicación

Permite rastrear entradas y consumidores para evaluar qué se rompe al modificar un modelo.

## Ejemplo [1] · Identificar afectados por staging

```bash
dbt ls --select stg_orders+ --resource-type model
```

Una dependencia no equivale a un join ni a una garantía de calidad.

### Resultado

stg_orders, int_completed_orders, fct_orders y customer_revenue en el proyecto base.

## Para recordar

Una dependencia no equivale a un join ni a una garantía de calidad.
