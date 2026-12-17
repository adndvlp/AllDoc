---
titulo: log, exceptions y metadatos
orden: 120
busqueda:
  - log, exceptions y metadatos
  - Validar un parámetro
plantilla: curso
---

## Explicación

log registra mensajes; exceptions puede advertir o detener compilación. invocation_id identifica la ejecución y run_started_at su inicio.

## Ejemplo [1] · Validar un parámetro

```sql
{% set n=var('min_amount',150) %}
{% if n < 0 %}{{ exceptions.raise_compiler_error('min_amount negativo') }}{% endif %}
{% do log(invocation_id, info=true) %}
select {{ n }} as n
```

No imprimir secretos ni generar errores por datos que podrían ser normales.

### Resultado

150 por defecto; con min_amount=-1 la compilación falla deliberadamente.

## Para recordar

No imprimir secretos ni generar errores por datos que podrían ser normales.
