---
titulo: Control de ejecución y recuperación
orden: 10
busqueda:
  - Definición
  - Control de ejecución y recuperación
  - Provocar un fallo controlado
plantilla: curso
---

## Explicación

Airflow decide el estado de cada instancia según resultado, dependencias, política de reintentos y límites de tiempo.

## Ejemplo [1] · Provocar un fallo controlado

```python
@task(retries=0)
def validar():
    raise ValueError("Falta columna amount")
validar()
```

El error se registra en Logs.

### Resultado

La tarea y el run de una sola tarea quedan failed.

## Para recordar

Una excepción no capturada marca un intento como fallido.
