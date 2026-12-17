---
titulo: if, elif y else
orden: 40
busqueda:
  - if, elif y else
  - Elegir una etiqueta
plantilla: curso
---

## Explicación

Generan SQL condicional según valores conocidos por Jinja.

## Ejemplo [1] · Elegir una etiqueta

```sql
{% if target.name == 'dev' %}
select 'sandbox' as env
{% else %}
select 'production' as env
{% endif %}
```

No confundir con CASE WHEN por fila.

### Resultado

env=sandbox con target dev.

## Para recordar

No confundir con CASE WHEN por fila.
