---
titulo: Tareas y dependencias
orden: 10
busqueda:
  - Definición
  - Tareas y dependencias
  - Definir una unidad de trabajo
plantilla: curso
---

## Explicación

Una tarea es un paso definido en el DAG; una Task Instance es su ejecución en un DAG Run concreto.

## Ejemplo [1] · Definir una unidad de trabajo

```python
EmptyOperator(task_id="validar")
```

Dispara dos runs para observar dos instancias distintas.

### Resultado

Cada ejecución manual crea una instancia de validar.

## Para recordar

La misma tarea puede tener muchas instancias históricas.
