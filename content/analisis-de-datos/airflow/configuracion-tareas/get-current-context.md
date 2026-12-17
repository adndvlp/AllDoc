---
titulo: get_current_context
orden: 50
busqueda:
  - get_current_context
  - Variables, Params y contexto
  - Identificar la instancia de ejecución
plantilla: curso
---

## Explicación

Devuelve el contexto de ejecución de una tarea.

## Ejemplo [1] · Identificar la instancia de ejecución

```python
@task
def identificar():
    ctx = get_current_context()
    print(ctx["run_id"], ctx["ti"].task_id)
identificar()
```

Los IDs dependen de la ejecución concreta.

### Resultado

El log contiene el run_id real y el task_id identificar.

## Para recordar

No lo llames al nivel superior del archivo DAG.
