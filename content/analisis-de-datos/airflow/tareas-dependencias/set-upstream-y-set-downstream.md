---
titulo: set_upstream y set_downstream
orden: 30
busqueda:
  - set_upstream y set_downstream
  - Tareas y dependencias
  - Declarar dependencias con métodos
plantilla: curso
---

## Explicación

Métodos explícitos para declarar dependencias sin operadores simbólicos.

## Ejemplo [1] · Declarar dependencias con métodos

```python
a = EmptyOperator(task_id="extraer")
b = EmptyOperator(task_id="cargar")
b.set_upstream(a)
```

El método se llama desde la tarea que espera a su antecedente.

### Resultado

extraer → cargar.

## Para recordar

a.set_downstream(b) equivale a a >> b.
