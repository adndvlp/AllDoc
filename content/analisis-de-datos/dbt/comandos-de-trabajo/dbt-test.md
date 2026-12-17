---
titulo: dbt test
orden: 50
busqueda:
  - dbt test
  - Validar el modelo de ingresos
plantilla: curso
---

## Explicación

Ejecuta data tests y unit tests seleccionados.

## Ejemplo [1] · Validar el modelo de ingresos

```bash
dbt test --select fct_orders
```

Los modelos de los data tests deben existir.

### Resultado

Con tests de order_id configurados, pasan unique y not_null.

## Para recordar

Los modelos de los data tests deben existir.
