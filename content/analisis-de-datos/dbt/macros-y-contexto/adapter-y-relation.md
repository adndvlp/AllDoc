---
titulo: adapter y Relation
orden: 90
busqueda:
  - adapter y Relation
  - Inspeccionar columnas de staging
plantilla: curso
---

## Explicación

El objeto adapter permite consultar metadatos y trabajar con relaciones de forma compatible con la plataforma.

## Ejemplo [1] · Inspeccionar columnas de staging

```sql
{% set rel = ref('stg_orders') %}
{% if execute %}
  {% set cols=adapter.get_columns_in_relation(rel) %}
  {% do log(cols | map(attribute='name') | join(', '), info=true) %}
{% endif %}
select 1 as ok
```

No concatenar nombres físicos a ciegas.

### Resultado

Con staging construido, el log enumera seis columnas.

## Para recordar

No concatenar nombres físicos a ciegas.
