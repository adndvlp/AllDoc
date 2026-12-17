---
titulo: Task SDK y Python Client SDK
orden: 80
busqueda:
  - Task SDK y Python Client SDK
  - Extensiones y APIs
  - Inspeccionar un contexto mediante Task SDK
plantilla: curso
---

## Explicación

Task SDK sirve para autoría y ejecución de tareas; un cliente de API se usa para operaciones remotas de Airflow.

## Ejemplo [1] · Inspeccionar un contexto mediante Task SDK

```python
@task
def contexto():
    return get_current_context()["run_id"]
contexto()
```

Para listar DAGs desde otra aplicación usa la API v2 o un cliente compatible.

### Resultado

Devuelve el run_id sin acceder directamente a la metadata DB.

## Para recordar

No confundas acceso al contexto de una tarea con administración remota del entorno.
