---
titulo: Trigger rules y ramas
orden: 10
busqueda:
  - Definición
  - Trigger rules y ramas
  - Exigir dos validaciones correctas
plantilla: curso
---

## Explicación

trigger_rule determina qué estados de los antecedentes directos permiten ejecutar una tarea.

## Ejemplo [1] · Exigir dos validaciones correctas

```python
a = EmptyOperator(task_id="a")
b = EmptyOperator(task_id="b")
[a, b] >> EmptyOperator(task_id="publicar", trigger_rule="all_success")
```

Las reglas se aplican a los antecedentes directos.

### Resultado

publicar se ejecuta si a y b terminan correctamente.

## Para recordar

all_success es la regla predeterminada.
