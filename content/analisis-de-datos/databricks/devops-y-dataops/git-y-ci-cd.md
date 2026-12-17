---
titulo: Git y CI/CD
orden: 20
busqueda:
  - git
  - branch
  - commit
  - pull request
  - CI/CD
plantilla: curso
---

## Explicación

Git registra cambios; CI valida código con pruebas; CD despliega versiones aprobadas a entornos. GitHub, GitLab y Azure DevOps pueden ejecutar estos flujos.

## Ejemplo [1] · Validar una modificación de ventas

1. Abre un pull request que cambia el filtro de ventas.
2. Ejecuta pruebas de conteo y suma con los datos de práctica.
3. Bloquea el merge si las pruebas fallan.

### Resultado

El pipeline verifica el cambio antes del despliegue.

## Para recordar

No despliegues desde una rama sin pruebas ni revisión.
