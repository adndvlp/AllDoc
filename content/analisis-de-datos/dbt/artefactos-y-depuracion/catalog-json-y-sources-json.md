---
titulo: catalog.json y sources.json
orden: 40
busqueda:
  - catalog.json y sources.json
  - Actualizar catálogo y frescura
plantilla: curso
---

## Explicación

catalog describe relaciones y columnas inspeccionadas; sources registra resultados de frescura.

## Ejemplo [1] · Actualizar catálogo y frescura

```bash
dbt docs generate
dbt source freshness
```

Se generan con comandos distintos.

### Resultado

target/catalog.json describe relaciones; target/sources.json contiene resultados si hay fuentes configuradas.

## Para recordar

Se generan con comandos distintos.
