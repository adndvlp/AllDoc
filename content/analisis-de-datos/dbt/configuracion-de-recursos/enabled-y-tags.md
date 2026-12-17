---
titulo: enabled y tags
orden: 60
busqueda:
  - enabled y tags
  - Etiquetar un modelo de laboratorio
plantilla: curso
---

## Explicación

enabled excluye un recurso del grafo activo; tags permiten clasificar y seleccionar.

## Ejemplo [1] · Etiquetar un modelo de laboratorio

```sql
{{ config(enabled=true, tags=['daily']) }}
select * from {{ ref('fct_orders') }}
```

No deshabilitar modelos que otros modelos activos necesitan.

### Resultado

dbt ls --select tag:daily lista lab_example.

## Para recordar

No deshabilitar modelos que otros modelos activos necesitan.
