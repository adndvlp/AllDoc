---
titulo: Custom generic tests
orden: 70
busqueda:
  - Custom generic tests
  - Crear una regla de mínimo (tests/generic/test_minimum.sql)
plantilla: curso
---

## Explicación

Una macro test recibe un modelo y argumentos para reutilizar una validación.

## Ejemplo [1] · Crear una regla de mínimo (tests/generic/test_minimum.sql)

```sql
{% test minimum(model, column_name, min_value) %}
select * from {{ model }} where {{ column_name }} < {{ min_value }}
{% endtest %}
```

El nombre del bloque test se usa luego en YAML.

### Resultado

Declarar minimum con arguments: {min_value: 0} en amount valida todos los pedidos; pasa.

## Para recordar

El nombre del bloque test se usa luego en YAML.
