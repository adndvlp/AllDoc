---
titulo: Operadores + y @
orden: 30
busqueda:
  - Operadores + y @
  - Seleccionar familias
plantilla: curso
---

## Explicación

\+ selecciona ancestros o descendientes; @ selecciona un nodo, sus descendientes y los ancestros necesarios de estos.

## Ejemplo [1] · Seleccionar familias

```bash
dbt ls --select +customer_revenue
dbt ls --select stg_orders+
dbt ls --select @stg_orders
```

El lado del signo + indica la dirección.

### Resultado

Primero padres del reporte; segundo descendientes de staging; tercero también otros padres necesarios.

## Para recordar

El lado del signo + indica la dirección.
