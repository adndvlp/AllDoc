---
titulo: Nombres personalizados
orden: 50
busqueda:
  - Nombres personalizados
  - Personalizar un esquema (macros/generate_schema_name.sql)
plantilla: curso
---

## Explicación

generate_schema_name, generate_alias_name y generate_database_name son macros que controlan la resolución de nombres físicos.

## Ejemplo [1] · Personalizar un esquema (macros/generate_schema_name.sql)

```sql
{% macro generate_schema_name(custom_schema_name, node) -%}
  {{ target.schema }}{% if custom_schema_name is not none %}_{{ custom_schema_name | trim }}{% endif %}
{%- endmacro %}
```

Conservar aislamiento por entorno al personalizar nombres.

### Resultado

schema finance resuelve dbt_dev_finance; sin schema personalizado, dbt_dev.

## Para recordar

Conservar aislamiento por entorno al personalizar nombres.

## Nota

Restaurar la macro estándar después; las otras macros siguen el mismo patrón de override con firmas propias.
