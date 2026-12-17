---
titulo: Producción y CI/CD
orden: 10
busqueda:
  - Producción y CI/CD
  - Seguir un cambio de negocio
plantilla: curso
---

## Explicación

CI valida cambios antes de integrarlos; CD publica cambios aprobados y la orquestación programa ejecuciones.

## Ejemplo [1] · Seguir un cambio de negocio

```text
Rama Git → pull request → build en CI → revisión → merge → job de producción
```

CI valida cambios antes de integrarlos.

### Resultado

El cambio llega a producción después de una validación exitosa.

## Para recordar

Separar desarrollo, validación y producción mediante credenciales y esquemas.
