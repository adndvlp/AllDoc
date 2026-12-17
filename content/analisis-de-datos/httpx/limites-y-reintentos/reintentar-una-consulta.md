---
titulo: Reintentar una consulta
orden: 50
busqueda:
  - retry loop
  - "503"
  - GET
  - intentos
plantilla: curso
---

## Explicación

Repite una consulta ante estados transitorios definidos por la política. Para POST verifica idempotencia o usa una clave de idempotencia si la API la admite.

## Ejemplo [1] · Simular recuperación tras un 503

```python probar
respuestas = iter([503, 200])
with httpx.Client(transport=httpx.MockTransport(lambda req: httpx.Response(next(respuestas)))) as c:
    for intento in range(3):
        r = c.get(BASE)
        if r.status_code not in (429, 502, 503, 504):
            break
        # En producción, espera según Retry-After o backoff.
    print(r.raise_for_status().status_code)
```

No reintentes 401/403/404 indiscriminadamente.

### Resultado

`200` en el segundo intento; la espera está omitida solo para la prueba.

## Para recordar

No reintentes 401/403/404 indiscriminadamente.
