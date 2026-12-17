---
titulo: "@task.bash"
orden: 70
busqueda:
  - "@task.bash"
  - Operators
  - Mostrar una región
plantilla: curso
---

## Explicación

El decorador convierte una función que devuelve un comando de shell en una tarea Bash.

## Ejemplo [1] · Mostrar una región

```python
@task.bash
def comando():
    return "echo MX"
comando()
```

La función construye el comando durante la ejecución.

### Resultado

El log muestra MX.

## Para recordar

Devuelve el comando, no el resultado de ejecutarlo.
