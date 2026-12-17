---
titulo: execute, parse y compilación
orden: 60
busqueda:
  - execute, parse y compilación
  - Evitar acceder a un resultado durante parse
plantilla: curso
---

## Explicación

execute distingue la fase inicial de análisis de la fase de compilación/ejecución de nodos.

## Ejemplo [1] · Evitar acceder a un resultado durante parse

```sql
{% if execute %}
  {% set r = run_query('select 1') %}
  {% set n = r.columns[0].values()[0] %}
{% else %}{% set n = 0 %}{% endif %}
select {{ n }} as n
```

Proteger accesos a resultados de consultas con if execute; compile también puede ejecutar macros de consulta.

### Resultado

En ejecución n=1; parse no intenta leer una tabla de resultados inexistente.

## Para recordar

Proteger accesos a resultados de consultas con if execute; compile también puede ejecutar macros de consulta.
