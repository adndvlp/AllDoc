---
titulo: dbt docs generate y serve
orden: 30
busqueda:
  - dbt docs generate y serve
  - Generar y abrir documentación
plantilla: curso
---

## Explicación

generate construye artefactos y catálogo; serve abre una documentación local de Core.

## Ejemplo [1] · Generar y abrir documentación

```bash
dbt docs generate
dbt docs serve --port 8080
```

El catálogo consulta metadatos del warehouse; no publicar información sensible.

### Resultado

Sitio local en localhost:8080 con los modelos construidos, sus columnas y dependencias.

## Para recordar

El catálogo consulta metadatos del warehouse; no publicar información sensible.
