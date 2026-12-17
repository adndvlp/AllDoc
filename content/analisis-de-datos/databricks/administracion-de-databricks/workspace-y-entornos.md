---
titulo: Workspace y entornos
orden: 20
busqueda:
  - workspace
  - dev
  - staging
  - prod
  - isolation
plantilla: curso
---

## Explicación

Un workspace organiza colaboración y recursos de trabajo. Separar desarrollo, pruebas y producción ayuda a aislar cambios y permisos.

## Ejemplo [1] · Aislar un despliegue de prueba

1. Define un workspace de desarrollo y un destino de producción autorizado.
2. Asigna catálogos y grupos a cada ámbito.
3. Verifica que el grupo de desarrollo no pueda escribir en producción.

### Resultado

La prueba de escritura no autorizada se deniega.

## Para recordar

Un workspace separado no reemplaza los permisos de datos.
