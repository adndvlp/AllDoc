---
titulo: Comandos de trabajo
orden: 10
busqueda:
  - Comandos de trabajo
  - Construir el proyecto base
plantilla: curso
---

## Explicación

La CLI ejecuta acciones sobre los recursos del proyecto, desde compilación hasta construcción y validación.

## Ejemplo [1] · Construir el proyecto base

```bash
dbt build
```

run construye modelos; build coordina modelos, seeds, snapshots y tests.

### Resultado

Se construyen los recursos activos siguiendo dependencias y se ejecutan las pruebas configuradas.

## Para recordar

run construye modelos; build coordina modelos, seeds, snapshots y tests.
