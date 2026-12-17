---
titulo: Macros y contexto
orden: 10
busqueda:
  - Macros y contexto
  - Definir macro (macros/cents.sql)
plantilla: curso
---

## Explicación

Una macro encapsula Jinja y SQL reutilizable dentro del proyecto.

## Ejemplo [1] · Definir macro (macros/cents.sql)

```sql
{% macro cents(amount) %}
  round(({{ amount }}) * 100, 0)
{% endmacro %}
```

Una macro genera código o devuelve valores de plantilla; no es necesariamente una UDF del motor.

### Resultado

Llamar cents('amount') genera una expresión SQL de centavos.

## Para recordar

Una macro genera código o devuelve valores de plantilla; no es necesariamente una UDF del motor.
