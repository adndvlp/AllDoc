---
titulo: Branching
orden: 40
busqueda:
  - Branching
  - Trigger rules y ramas
  - Elegir reporte nacional
plantilla: curso
---

## Explicación

Una tarea de ramificación selecciona qué identificadores de tareas seguir; las ramas no elegidas se omiten.

## Ejemplo [1] · Elegir reporte nacional

```python
@task.branch
def elegir():
    return "mexico"
m = EmptyOperator(task_id="mexico")
e = EmptyOperator(task_id="espana")
elegir() >> [m,e]
```

También existe BranchPythonOperator para código clásico.

### Resultado

mexico se ejecuta; espana queda skipped.

## Para recordar

Después de un branch la unión suele necesitar una regla distinta de all_success.
