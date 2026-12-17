---
titulo: Retry exponential backoff
orden: 30
busqueda:
  - Retry exponential backoff
  - Control de ejecución y recuperación
  - Espaciar los reintentos
plantilla: curso
---

## Explicación

Aumenta la espera entre reintentos para no saturar un servicio que está fallando.

## Ejemplo [1] · Espaciar los reintentos

```python
@task(retries=3, retry_delay=timedelta(seconds=10), retry_exponential_backoff=True, max_retry_delay=timedelta(minutes=1))
def consultar():
    raise ConnectionError("Temporal")
consultar()
```

No asumas que las esperas son exactamente 10, 20 y 40 segundos; existe variación.

### Resultado

Se observan esperas calculadas entre intentos con límite de un minuto.

## Para recordar

Define un límite de espera apropiado.
