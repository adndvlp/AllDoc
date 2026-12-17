---
titulo: Queues
orden: 60
busqueda:
  - Queues
  - Concurrencia y capacidad
  - Separar tareas de procesamiento pesado
plantilla: curso
---

## Explicación

Con executors que soportan colas, queue selecciona una cola de trabajo.

## Ejemplo [1] · Separar tareas de procesamiento pesado

```python
EmptyOperator(task_id="pesada", queue="batch")
```

No tiene ese efecto en todos los executors; requiere infraestructura Celery.

### Resultado

En Celery configurado con esa cola, la tarea se envía a batch.

## Para recordar

Debe existir un worker que consuma la cola elegida.
