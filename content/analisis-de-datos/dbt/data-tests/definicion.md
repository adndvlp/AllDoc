---
titulo: Data tests
orden: 10
busqueda:
  - Data tests
  - Comprobar importes negativos (tests/no_negative_orders.sql)
plantilla: curso
---

## Explicación

Un data test ejecuta una consulta que devuelve las filas que incumplen una regla de calidad.

## Ejemplo [1] · Comprobar importes negativos (tests/no_negative_orders.sql)

```sql
select * from {{ ref('stg_orders') }} where amount < 0
```

Cero filas de fallo significa que el test pasa.

### Resultado

Cero filas; pasa con los datos base.

## Para recordar

Cero filas de fallo significa que el test pasa.
