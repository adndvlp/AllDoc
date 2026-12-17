---
titulo: EmptyOperator
orden: 20
busqueda:
  - EmptyOperator
  - Operators
  - Marcar el final del flujo
plantilla: curso
---

## Explicación

Crea un nodo sin trabajo de negocio, útil para marcar puntos de unión.

## Ejemplo [1] · Marcar el final del flujo

```python
EmptyOperator(task_id="inicio") >> EmptyOperator(task_id="fin")
```

Sirve para estructurar el grafo.

### Resultado

Dos tareas vacías completan el flujo.

## Para recordar

No extrae ni transforma datos.
