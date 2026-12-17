---
titulo: Métodos de selección
orden: 40
busqueda:
  - Métodos de selección
  - Listar tablas
plantilla: curso
---

## Explicación

tag, path, config y resource_type permiten seleccionar por metadatos.

## Ejemplo [1] · Listar tablas

```bash
dbt ls --select config.materialized:table --resource-type model
```

Usar config.materialized:table para tablas, no el nombre físico.

### Resultado

Tres marts del proyecto base.

## Para recordar

Usar config.materialized:table para tablas, no el nombre físico.
