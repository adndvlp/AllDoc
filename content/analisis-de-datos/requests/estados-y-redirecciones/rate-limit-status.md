---
titulo: 429 y Retry-After
orden: 40
busqueda:
  - "429"
  - rate limit
  - retry after
plantilla: curso
---

## Explicación

429 indica demasiadas peticiones. Retry-After puede indicar segundos o una fecha HTTP para volver a intentar.

## Ejemplo [1] · Leer espera indicada

```python probar
r = requests.get(BASE + "/status/429", timeout=5)
print(r.status_code, r.headers.get("Retry-After"))
```

No reintentes inmediatamente de forma ilimitada.

### Resultado

429 0.

## Para recordar

No reintentes inmediatamente de forma ilimitada.
