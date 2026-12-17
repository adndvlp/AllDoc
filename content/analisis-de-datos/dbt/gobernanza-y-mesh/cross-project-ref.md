---
titulo: Cross-project ref
orden: 80
busqueda:
  - Cross-project ref
  - Consumir hechos publicados (proyecto consumidor)
plantilla: curso
---

## Explicación

ref con dos argumentos identifica proyecto/paquete y modelo.

## Ejemplo [1] · Consumir hechos publicados (proyecto consumidor)

```sql
select sum(amount) as revenue from {{ ref('finance_project','fct_orders') }}
```

Una dependencia de proyecto no es una dependencia de paquete instalada con dbt deps.

### Resultado

500 si el productor publica los datos base; requiere Mesh configurado y acceso al modelo.

## Para recordar

Una dependencia de proyecto no es una dependencia de paquete instalada con dbt deps.
