---
titulo: Seed y tipos de columna
orden: 40
busqueda:
  - Seed y tipos de columna
  - Fijar el tipo del código
plantilla: curso
---

## Explicación

Los seeds sirven para catálogos estáticos pequeños, no para ingestión masiva o datos sensibles.

## Ejemplo [1] · Fijar el tipo del código

```yaml
seeds:
  tienda_dbt:
    country_names:
      +column_types:
        country: varchar(2)
```

Después de cambiar tipos puede requerirse --full-refresh.

### Resultado

dbt seed --full-refresh --select country_names crea el código como varchar(2).

## Para recordar

Después de cambiar tipos puede requerirse --full-refresh.
