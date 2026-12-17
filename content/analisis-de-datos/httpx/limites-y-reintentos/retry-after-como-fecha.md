---
titulo: Retry-After como fecha
orden: 70
busqueda:
  - Retry-After fecha
  - parsedate_to_datetime
  - UTC
plantilla: curso
---

## Explicación

Cuando Retry-After es una fecha HTTP, calcula los segundos restantes respecto a la hora actual UTC.

## Ejemplo [1] · Calcular una espera con reloj fijo

```python probar
from email.utils import parsedate_to_datetime
from datetime import datetime, timezone
ahora = datetime(2026, 8, 1, tzinfo=timezone.utc)
fecha = parsedate_to_datetime("Sat, 01 Aug 2026 00:00:05 GMT")
print(max(0, (fecha - ahora).total_seconds()))
```

Si la fecha ya pasó, usa cero; aplica también los límites de la política de reintentos.

### Resultado

`5.0` segundos.

## Para recordar

Si la fecha ya pasó, usa cero; aplica también los límites de la política de reintentos.
