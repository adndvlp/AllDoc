---
titulo: Despliegue y administración
orden: 10
busqueda:
  - Definición
  - Despliegue y administración
  - Inventariar componentes de producción
plantilla: curso
---

## Explicación

Un despliegue de producción combina servicios persistentes, escalabilidad, permisos, backups y gestión de versiones.

## Ejemplo [1] · Inventariar componentes de producción

1. Identifica scheduler, DAG processor, API server, triggerer, executor y metadata DB.
2. Documenta red, secretos, almacenamiento de logs y responsables.

La topología depende del executor y plataforma.

### Resultado

Mapa de componentes y dependencias operativas.

## Para recordar

No copies standalone o el compose rápido como arquitectura productiva.
