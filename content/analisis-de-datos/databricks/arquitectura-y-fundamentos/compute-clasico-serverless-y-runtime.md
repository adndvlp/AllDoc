---
titulo: Compute clásico, serverless y Runtime
orden: 90
busqueda:
  - cluster
  - serverless
  - runtime
  - LTS
  - compute
plantilla: curso
---

## Explicación

El compute clásico permite elegir configuraciones de infraestructura; serverless delega más gestión a Databricks. Databricks Runtime determina bibliotecas y capacidades del entorno clásico.

## Ejemplo [1] · Comprobar compatibilidad de una tarea

1. Abre la configuración del compute de un notebook.
2. Identifica el Runtime si es clásico, o la modalidad serverless.
3. Consulta los requisitos de la función que deseas usar.

### Resultado

Se identifica un entorno compatible antes de ejecutar el ejemplo.

## Para recordar

Selecciona el compute según carga y compatibilidad.

## Nota

No todas las APIs de Spark ni los modos de acceso están disponibles en serverless.
