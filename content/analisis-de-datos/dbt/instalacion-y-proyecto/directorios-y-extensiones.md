---
titulo: Directorios y extensiones
orden: 60
busqueda:
  - Directorios y extensiones
  - Reconocer los archivos
plantilla: curso
---

## Explicación

Los directorios separan modelos SQL/Python, seeds CSV, macros SQL/Jinja, tests, snapshots, analyses y propiedades YAML.

## Ejemplo [1] · Reconocer los archivos

```text
models/staging/stg_orders.sql
models/staging/sources.yml
seeds/country_names.csv
macros/
tests/
snapshots/
analyses/
```

Los directorios separan modelos SQL/Python, seeds CSV, macros SQL/Jinja, tests, snapshots, analyses y propiedades YAML.

### Resultado

dbt descubre los recursos de cada ruta configurada.

## Para recordar

Una propiedad YAML documenta/configura recursos; no sustituye el SQL de un modelo.
