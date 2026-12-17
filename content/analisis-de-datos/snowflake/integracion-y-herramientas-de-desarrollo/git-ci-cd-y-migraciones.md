---
titulo: Git, CI/CD y migraciones
orden: 80
busqueda:
  - Git, CI/CD y migraciones
  - probar un modelo antes de desplegar
plantilla: curso
---

## Explicación

Git conserva versiones; CI/CD prueba y despliega cambios; una migración aplica cambios de esquema de forma controlada.

## Ejemplo [1] · Probar un modelo antes de desplegar

1. Guarda el SQL del modelo y sus tests en Git.
2. En CI ejecuta tests en una base de desarrollo con datos sintéticos.
3. Revisa conteos, claves y cambios DDL.
4. Despliega con aprobación y credenciales del entorno de destino.

### Resultado

Cambios versionados, pruebas verificables y despliegue trazable; sin modificación directa de producción en el laboratorio.

## Para recordar

Usa ambientes y roles separados; registra cambios y plan de recuperación antes de producción.
