---
titulo: "@task_group"
orden: 40
busqueda:
  - "@task_group"
  - TaskFlow API
  - Reutilizar una validación
plantilla: curso
---

## Explicación

El decorador permite construir grupos de tareas reutilizables.

## Ejemplo [1] · Reutilizar una validación

```python
@task_group(group_id="control")
def control():
    EmptyOperator(task_id="schema") >> EmptyOperator(task_id="filas")
control()
```

Usa group_id distintos al reutilizar el mismo diseño.

### Resultado

Aparece el grupo control con dos tareas.

## Para recordar

Las funciones del grupo definen el grafo; sus tareas ejecutan el trabajo.
