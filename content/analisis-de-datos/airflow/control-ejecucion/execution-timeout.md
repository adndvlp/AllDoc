---
titulo: Execution timeout
orden: 40
busqueda:
  - Execution timeout
  - Control de ejecución y recuperación
  - Interrumpir una tarea lenta
plantilla: curso
---

## Explicación

Limita la duración de cada intento de una tarea.

## Ejemplo [1] · Interrumpir una tarea lenta

```python
@task(execution_timeout=timedelta(seconds=2), retries=0)
def lenta():
    import time
    time.sleep(10)
lenta()
```

Ejemplo deliberado de timeout.

### Resultado

El intento falla por exceder el límite configurado.

## Para recordar

No equivale al timeout total de un sensor ni al deadline de un DAG.
