---
titulo: Sources y seeds
orden: 10
busqueda:
  - Sources y seeds
  - Cargar el catálogo de países
plantilla: curso
---

## Explicación

Las fuentes declaran relaciones cargadas externamente; los seeds cargan archivos CSV pequeños versionados.

## Ejemplo [1] · Cargar el catálogo de países

```bash
dbt seed --select country_names
```

source() para entradas externas; ref() para recursos gestionados por dbt.

### Resultado

Dos filas de referencia, MX y ES, en dbt_dev.country_names.

## Para recordar

source() para entradas externas; ref() para recursos gestionados por dbt.
