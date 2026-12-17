---
titulo: dbt ls
orden: 90
busqueda:
  - dbt ls
  - Listar modelos de marts
plantilla: curso
---

## Explicación

Lista recursos que coinciden con un selector.

## Ejemplo [1] · Listar modelos de marts

```bash
dbt ls --select path:models/marts --resource-type model
```

Sirve para comprobar qué afectará una ejecución.

### Resultado

fct_orders, dim_customers y customer_revenue en el proyecto base.

## Para recordar

Sirve para comprobar qué afectará una ejecución.
