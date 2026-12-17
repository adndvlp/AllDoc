---
titulo: dbt compile
orden: 70
busqueda:
  - dbt compile
  - Inspeccionar SQL de un modelo
plantilla: curso
---

## Explicación

Renderiza Jinja y produce SQL compilado.

## Ejemplo [1] · Inspeccionar SQL de un modelo

```bash
dbt compile --select fct_orders
```

No materializa modelos; macros run_query pueden consultar el motor.

### Resultado

SQL compilado en target/compiled/tienda_dbt/models/marts/fct_orders.sql.

## Para recordar

No materializa modelos; macros run_query pueden consultar el motor.
