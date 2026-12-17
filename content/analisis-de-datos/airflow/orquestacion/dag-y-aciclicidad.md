---
titulo: DAG y aciclicidad
orden: 20
busqueda:
  - DAG y aciclicidad
  - Orquestación y DAGs
  - Representar un flujo de ventas
plantilla: curso
---

## Explicación

Un DAG representa tareas conectadas por dependencias dirigidas que no forman ciclos.

## Ejemplo [1] · Representar un flujo de ventas

```python
a = EmptyOperator(task_id="extract")
b = EmptyOperator(task_id="transform")
c = EmptyOperator(task_id="load")
a >> b >> c
```

Cada nodo puede representar un paso distinto de negocio.

### Resultado

Tres nodos en secuencia en Graph.

## Para recordar

Una tarea no puede depender de sí misma directa ni indirectamente.
