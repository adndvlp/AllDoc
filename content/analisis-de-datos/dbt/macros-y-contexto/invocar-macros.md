---
titulo: Invocar macros
orden: 30
busqueda:
  - Invocar macros
  - Convertir importes a centavos
plantilla: curso
---

## Explicación

Se invocan desde expresiones Jinja o como operaciones de CLI según su propósito.

## Ejemplo [1] · Convertir importes a centavos

```sql
select order_id, {{ cents('amount') }} as cents from {{ ref('fct_orders') }} order by order_id
```

Las macros que producen SQL deben estar en un contexto SQL válido.

### Resultado

101:10000; 102:5000; 103:20000; 105:15000; requiere macro cents.

## Para recordar

Las macros que producen SQL deben estar en un contexto SQL válido.
