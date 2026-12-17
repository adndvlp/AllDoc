---
titulo: Paquetes y reutilización
orden: 10
busqueda:
  - Paquetes y reutilización
  - Declarar dbt-utils (packages.yml)
plantilla: curso
---

## Explicación

Los paquetes incorporan código dbt de otros proyectos, como macros y tests reutilizables.

## Ejemplo [1] · Declarar dbt-utils (packages.yml)

```yaml
packages:
  - package: dbt-labs/dbt_utils
    version: 1.3.0
```

Fijar versiones y revisar compatibilidad antes de actualizar.

### Resultado

dbt deps instala el paquete compatible en dbt_packages y genera lockfile.

## Para recordar

Fijar versiones y revisar compatibilidad antes de actualizar.
