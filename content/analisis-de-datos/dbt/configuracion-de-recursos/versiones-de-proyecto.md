---
titulo: Versiones de proyecto
orden: 70
busqueda:
  - Versiones de proyecto
  - Restringir la versión del motor
plantilla: curso
---

## Explicación

require-dbt-version limita las versiones de Core permitidas por el proyecto.

## Ejemplo [1] · Restringir la versión del motor

```yaml
require-dbt-version: ['>=1.10.6', '<1.11.0']
```

La versión de proyecto no es la versión de Core.

### Resultado

Una versión fuera del intervalo produce error de compatibilidad.

## Para recordar

La versión de proyecto no es la versión de Core.
