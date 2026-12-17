---
titulo: Grants
orden: 40
busqueda:
  - Grants
  - Permitir SELECT a un rol existente (modelo temporal)
plantilla: curso
---

## Explicación

La configuración grants aplica privilegios a relaciones creadas por dbt en adaptadores compatibles.

## Ejemplo [1] · Permitir SELECT a un rol existente (modelo temporal)

```sql
{{ config(materialized='table', grants={'select':['report_reader']}) }}
select * from {{ ref('fct_orders') }}
```

Crear roles previamente y aplicar mínimo privilegio.

### Resultado

report_reader obtiene SELECT sobre lab_example si existe y el usuario tiene permisos para otorgarlo.

## Para recordar

Crear roles previamente y aplicar mínimo privilegio.
