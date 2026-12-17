---
titulo: selectors.yml
orden: 60
busqueda:
  - selectors.yml
  - Guardar la selección de marts
plantilla: curso
---

## Explicación

Define selecciones con nombre para reutilizar reglas complejas.

## Ejemplo [1] · Guardar la selección de marts

```yaml
selectors:
  - name: daily_marts
    definition:
      method: path
      value: models/marts
```

El selector por nombre se usa con --selector.

### Resultado

dbt run --selector daily_marts construye los marts.

## Para recordar

El selector por nombre se usa con --selector.
