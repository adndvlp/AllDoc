---
titulo: ref()
orden: 20
busqueda:
  - ref()
  - Consumir el modelo de pedidos completados
plantilla: curso
---

## Explicación

Resuelve el nombre físico de un recurso y registra su dependencia en el DAG.

## Ejemplo [1] · Consumir el modelo de pedidos completados

```sql
select sum(amount) as revenue from {{ ref('fct_orders') }}
```

Referenciar el nombre del archivo sin .sql, no el esquema.

### Resultado

500\.

## Para recordar

Referenciar el nombre del archivo sin .sql, no el esquema.
