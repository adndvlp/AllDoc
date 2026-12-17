---
titulo: Límites y reintentos
orden: 10
busqueda:
  - retry
  - rate limit
  - "429"
  - "503"
  - backoff
plantilla: curso
---

## Explicación

Los servicios pueden limitar el ritmo de consultas o fallar temporalmente. Reintenta solo operaciones adecuadas, con límite y pausas.

## Ejemplo [1] · Detectar un límite de API

```python probar
with demo() as c:
    r = c.get("/status/429")
    print(r.status_code, r.headers.get("Retry-After"))
```

No confundas límite de concurrencia con peticiones por segundo.

### Resultado

`429 2`.

## Para recordar

No confundas límite de concurrencia con peticiones por segundo.
