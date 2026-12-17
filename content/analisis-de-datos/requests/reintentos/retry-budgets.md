---
titulo: total, connect, read y status
orden: 40
busqueda:
  - retry total connect read status other
plantilla: curso
---

## Explicación

Retry permite límites globales y por tipo de fallo. El límite total restringe el conjunto de reintentos.

## Ejemplo [1] · Configurar presupuestos

```python probar
from urllib3.util import Retry
retry = Retry(total=3, connect=2, read=1, status=2, other=0)
print(retry.total, retry.connect, retry.read, retry.status)
```

total=2 permite hasta dos reintentos además del intento inicial.

### Resultado

3 2 1 2. Solo se configura el objeto.

## Para recordar

total=2 permite hasta dos reintentos además del intento inicial.
