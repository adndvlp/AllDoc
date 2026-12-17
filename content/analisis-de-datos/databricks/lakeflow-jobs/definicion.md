---
titulo: Lakeflow Jobs
orden: 10
busqueda:
  - jobs
  - workflows
  - task
  - DAG
plantilla: curso
---

## Explicación

Lakeflow Jobs (antes Workflows) orquesta tareas y sus dependencias. Una ejecución puede contener notebooks, SQL, pipelines y otros tipos de tarea.

## Ejemplo [1] · Crear un job de prueba

1. Crea un job desde Jobs & Pipelines.
2. Añade una tarea de notebook con `print('ok')` y compute autorizado.
3. Ejecuta Run now.

### Resultado

Una ejecución exitosa con salida ok.

## Para recordar

Un job coordina; una task realiza una unidad de trabajo.
