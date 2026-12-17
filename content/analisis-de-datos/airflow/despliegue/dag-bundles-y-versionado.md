---
titulo: DAG Bundles y versionado
orden: 50
busqueda:
  - DAG Bundles y versionado
  - Despliegue y administración
  - Inspeccionar una actualización de código
plantilla: curso
---

## Explicación

Los bundles proporcionan una fuente de DAGs y, cuando el backend lo permite, versiones identificables de código.

## Ejemplo [1] · Inspeccionar una actualización de código

1. Configura un bundle versionado según la guía de tu versión, por ejemplo Git.
2. Publica dos revisiones del mismo DAG.
3. Comprueba la versión registrada en ejecuciones nuevas.

El bundle local no proporciona todas las garantías de versionado de un backend versionado.

### Resultado

El entorno identifica revisiones de DAG según el backend configurado.

## Para recordar

Versiona DAGs y dependencias para poder reproducir ejecuciones.
