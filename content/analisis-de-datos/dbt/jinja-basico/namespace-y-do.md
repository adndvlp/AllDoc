---
titulo: namespace y do
orden: 70
busqueda:
  - namespace y do
  - Construir una lista
plantilla: curso
---

## Explicación

namespace conserva estado de plantilla a través de un bucle; do ejecuta una expresión sin imprimirla.

## Ejemplo [1] · Construir una lista

```sql
{% set ns = namespace(cols=[]) %}
{% for c in ['order_id','amount'] %}{% do ns.cols.append(c) %}{% endfor %}
select {{ ns.cols | join(', ') }} from {{ ref('stg_orders') }}
```

Usarlos para construir estructuras, no como reemplazo de SQL.

### Resultado

Se generan dos columnas y cinco filas.

## Para recordar

Usarlos para construir estructuras, no como reemplazo de SQL.
