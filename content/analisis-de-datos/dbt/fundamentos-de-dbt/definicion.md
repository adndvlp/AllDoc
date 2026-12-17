---
titulo: Fundamentos de dbt
orden: 10
busqueda:
  - Fundamentos de dbt
  - Seguir una transformación
plantilla: curso
---

## Explicación

dbt transforma datos ya disponibles en una plataforma de datos y organiza el SQL como un proyecto con dependencias y validaciones.

## Ejemplo [1] · Seguir una transformación

```text
raw.orders → stg_orders → int_completed_orders → fct_orders
```

dbt transforma datos ya disponibles en una plataforma de datos y organiza el SQL como un proyecto con dependencias y validaciones.

### Resultado

Cuatro pedidos completados en el modelo final; la tabla raw conserva cinco.

## Para recordar

dbt no es una base de datos: ejecuta transformaciones en el motor conectado.
