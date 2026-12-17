---
titulo: Dynamic Task Mapping
orden: 10
busqueda:
  - Definición
  - Dynamic Task Mapping
  - Procesar dos países
plantilla: curso
---

## Explicación

Dynamic Task Mapping crea instancias de una tarea durante la ejecución a partir de valores obtenidos en ese run.

## Ejemplo [1] · Procesar dos países

```python
@task
def procesar(pais):
    print(pais)
procesar.expand(pais=["MX", "ES"])
```

El orden de ejecución entre instancias no está garantizado.

### Resultado

Dos instancias mapeadas imprimen MX y ES.

## Para recordar

expand define los elementos a procesar; el scheduler expande la tarea.
