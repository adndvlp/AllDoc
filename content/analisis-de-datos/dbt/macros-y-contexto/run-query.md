---
titulo: run_query()
orden: 70
busqueda:
  - run_query()
  - Consultar un total en compilación
plantilla: curso
---

## Explicación

Ejecuta SQL contra la conexión y devuelve una tabla agate para consultas con resultado.

## Ejemplo [1] · Consultar un total en compilación

```sql
{% if execute %}
  {% set r=run_query('select count(*) from raw.orders') %}
  {% set n=r.columns[0].values()[0] %}
{% else %}{% set n=0 %}{% endif %}
select {{ n }} as n
```

No inicia una transacción automáticamente; evitar efectos secundarios durante compilación.

### Resultado

n=5 en la ejecución del modelo con los datos iniciales.

## Para recordar

No inicia una transacción automáticamente; evitar efectos secundarios durante compilación.
