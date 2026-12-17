---
titulo: Backoff exponencial y jitter
orden: 40
busqueda:
  - backoff
  - jitter
  - random
  - reintentos
plantilla: curso
---

## Explicación

El backoff aumenta las pausas tras fallos; el jitter agrega variación para reducir reintentos simultáneos de múltiples clientes.

## Ejemplo [1] · Calcular pausas de ejemplo

```python probar
import random
rng = random.Random(0)
print([round(min(30, 2 ** i) + rng.uniform(0, 0.5), 2) for i in range(3)])
```

Limita intentos y tiempo total; Retry-After tiene prioridad si aplica.

### Resultado

`[1.42, 2.38, 4.21]` segundos; no se duerme en este ejemplo.

## Para recordar

Limita intentos y tiempo total; Retry-After tiene prioridad si aplica.
