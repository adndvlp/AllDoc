---
titulo: Argumentos y return()
orden: 20
busqueda:
  - Argumentos y return()
  - Devolver una lista (macros/order_columns.sql)
plantilla: curso
---

## Explicación

Los argumentos parametrizan la macro; return conserva el tipo de un valor Jinja.

## Ejemplo [1] · Devolver una lista (macros/order_columns.sql)

```sql
{% macro order_columns() %}
  {{ return(['order_id','amount']) }}
{% endmacro %}
```

Pasar nombres de columnas como texto al generar SQL.

### Resultado

order_columns() devuelve una lista Jinja; join(', ') produce order_id, amount.

## Para recordar

Pasar nombres de columnas como texto al generar SQL.
