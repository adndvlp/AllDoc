---
titulo: Job parameters y task values
orden: 40
busqueda:
  - job parameters
  - task values
  - dynamic value references
plantilla: curso
---

## Explicación

Los parámetros configuran ejecuciones; los task values transmiten valores pequeños entre tareas. Las referencias dinámicas recuperan estos valores en la configuración.

## Ejemplo [1] · Pasar el conteo a una tarea siguiente

```python
dbutils.jobs.taskValues.set(key='n_orders',value=spark.table('orders').count())
```

### Resultado

Dentro de una tarea de job, n_orders queda en 8; otra tarea puede usar `{{tasks.\<task_key>.values.n_orders}}`.

## Para recordar

Para datasets grandes comparte una tabla, no un task value.

## Nota

Ejecuta en contexto de job; sustituye task_key por la clave real.
