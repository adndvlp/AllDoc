---
titulo: for, loop y filtros
orden: 50
busqueda:
  - for, loop y filtros
  - Generar columnas de un SELECT
plantilla: curso
---

## Explicación

Un bucle genera fragmentos repetidos; loop.last evita una coma final.

## Ejemplo [1] · Generar columnas de un SELECT

```sql
{% for col in ['order_id','amount'] %}
  {% if loop.first %}select {% endif %}{{ col }}{% if not loop.last %}, {% endif %}
{% endfor %}
from {{ ref('stg_orders') }}
```

No recorre las filas de una tabla a menos que obtengas datos explícitamente.

### Resultado

Cinco filas con order_id y amount.

## Para recordar

No recorre las filas de una tabla a menos que obtengas datos explícitamente.
