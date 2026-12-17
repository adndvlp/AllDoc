---
titulo: TaskGroup
orden: 50
busqueda:
  - TaskGroup
  - Tareas y dependencias
  - Agrupar la preparación
plantilla: curso
---

## Explicación

Agrupa tareas visualmente y organiza sus identificadores sin crear un DAG independiente.

## Ejemplo [1] · Agrupar la preparación

```python
with TaskGroup(group_id="preparacion") as prep:
    a = EmptyOperator(task_id="extraer")
    b = EmptyOperator(task_id="validar")
    a >> b
prep >> EmptyOperator(task_id="publicar")
```

El prefijo evita colisiones de nombres.

### Resultado

El grafo contiene preparacion.extraer y preparacion.validar dentro del grupo.

## Para recordar

Un TaskGroup no es una unidad de ejecución aislada.
