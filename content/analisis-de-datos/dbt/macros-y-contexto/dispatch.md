---
titulo: dispatch()
orden: 100
busqueda:
  - dispatch()
  - Crear macro despachada (macros/label.sql)
plantilla: curso
---

## Explicación

Selecciona una implementación de macro por adaptador, con fallback default.

## Ejemplo [1] · Crear macro despachada (macros/label.sql)

```sql
{% macro label() %}{{ return(adapter.dispatch('label','tienda_dbt')()) }}{% endmacro %}
{% macro default__label() %} 'generic' {% endmacro %}
{% macro postgres__label() %} 'postgres' {% endmacro %}
```

Implementar variantes cuando el SQL cambia entre motores.

### Resultado

select {{ label() }} as engine devuelve postgres en el laboratorio.

## Para recordar

Implementar variantes cuando el SQL cambia entre motores.
