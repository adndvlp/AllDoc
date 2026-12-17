---
titulo: Retries y retry_delay
orden: 20
busqueda:
  - Retries y retry_delay
  - Control de ejecución y recuperación
  - Reintentar una conexión fallida
plantilla: curso
---

## Explicación

retries indica intentos adicionales después del primero; retry_delay fija la espera base.

## Ejemplo [1] · Reintentar una conexión fallida

```python
@task(retries=2, retry_delay=timedelta(seconds=10))
def conectar():
    raise ConnectionError("Servicio no disponible")
conectar()
```

Es un fallo deliberado para observar up_for_retry.

### Resultado

Hasta tres intentos en total; finalmente failed.

## Para recordar

Un reintento repite el cuerpo de la tarea, incluidos efectos secundarios.
