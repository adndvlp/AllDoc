---
titulo: dbt run-operation
orden: 80
busqueda:
  - dbt run-operation
  - Crear una operación (macros/report_message.sql)
plantilla: curso
---

## Explicación

Invoca una macro como operación de CLI y recibe argumentos YAML.

## Ejemplo [1] · Crear una operación (macros/report_message.sql)

```sql
{% macro report_message(label='ventas') %}
  {% do log('Reporte: ' ~ label, info=true) %}
{% endmacro %}
```

Una macro de operación puede cambiar datos: revisar el código antes de ejecutarla.

### Resultado

dbt run-operation report_message --args '{label: mensual}' imprime Reporte: mensual.

## Para recordar

Una macro de operación puede cambiar datos: revisar el código antes de ejecutarla.
