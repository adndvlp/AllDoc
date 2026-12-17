---
titulo: Backoff y jitter
orden: 60
busqueda:
  - backoff_factor
  - backoff_max
  - backoff_jitter
plantilla: curso
---

## Explicación

El backoff exponencial aumenta la espera tras fallos consecutivos; jitter introduce variación para evitar reintentos simultáneos.

## Ejemplo [1] · Configurar esperas progresivas

```python probar
from urllib3.util import Retry
retry = Retry(total=3, backoff_factor=0.5, backoff_max=8, backoff_jitter=0.2, respect_retry_after_header=True)
print(retry.backoff_factor, retry.backoff_max)
```

Acota la espera y los intentos.

### Resultado

0.5 8. No se ejecuta ninguna espera.

## Para recordar

Acota la espera y los intentos.
