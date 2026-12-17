---
titulo: Statement blocks
orden: 80
busqueda:
  - Statement blocks
  - Recuperar un conteo
plantilla: curso
---

## Explicación

Permiten ejecutar SQL con un nombre y recuperar resultados con load_result.

## Ejemplo [1] · Recuperar un conteo

```sql
{% if execute %}
  {% call statement('n_orders', fetch_result=true) %}select count(*) from raw.orders{% endcall %}
  {% set n=load_result('n_orders')['data'][0][0] %}
{% else %}{% set n=0 %}{% endif %}
select {{ n }} as n
```

fetch_result debe activarse para leer filas.

### Resultado

n=5.

## Para recordar

fetch_result debe activarse para leer filas.
