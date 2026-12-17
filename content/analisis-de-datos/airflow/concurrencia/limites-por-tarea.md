---
titulo: Límites por tarea
orden: 30
busqueda:
  - Límites por tarea
  - Concurrencia y capacidad
  - Limitar cargas de una tabla
plantilla: curso
---

## Explicación

max_active_tis_per_dag controla instancias simultáneas de una tarea entre runs; también hay límites por run.

## Ejemplo [1] · Limitar cargas de una tabla

```python
EmptyOperator(task_id="cargar_tabla", max_active_tis_per_dag=1)
```

La tarea vacía representa una escritura exclusiva.

### Resultado

Una instancia de esa tarea puede correr a la vez entre runs.

## Para recordar

Usa límites específicos para tareas que compiten por el mismo recurso.
