---
titulo: Variables, Params y contexto
orden: 10
busqueda:
  - Definición
  - Variables, Params y contexto
  - Leer un umbral de negocio
plantilla: curso
---

## Explicación

Variables contienen configuración global; Params describen entradas de un run; el contexto ofrece metadatos de ejecución.

## Ejemplo [1] · Leer un umbral de negocio

```python
@task
def umbral():
    return int(Variable.get("min_pedidos", default="2"))
umbral()
```

La lectura ocurre durante la tarea.

### Resultado

Devuelve 2 si no se configuró la variable.

## Para recordar

No uses Variables para transportar resultados entre tareas.
