---
titulo: set y tipos
orden: 30
busqueda:
  - set y tipos
  - Reutilizar una constante
plantilla: curso
---

## Explicación

set asigna valores Jinja, incluidas listas, diccionarios y tuplas.

## Ejemplo [1] · Reutilizar una constante

```sql
{% set limits = {'low': 100, 'high': 200} %}
select {{ limits['high'] }} as threshold
```

Las variables Jinja no son columnas SQL.

### Resultado

threshold=200.

## Para recordar

Las variables Jinja no son columnas SQL.
