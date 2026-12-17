---
titulo: view
orden: 20
busqueda:
  - view
  - Crear una vista
plantilla: curso
---

## Explicación

Guarda la definición SQL y normalmente calcula resultados al consultar la vista.

## Ejemplo [1] · Crear una vista

```sql
{{ config(materialized='view') }}
select order_id, amount from {{ ref('fct_orders') }}
```

Útil para staging ligero; el costo se traslada a la lectura.

### Resultado

Una vista con cuatro filas consultables.

## Para recordar

Útil para staging ligero; el costo se traslada a la lectura.
