---
titulo: Propiedades is_*
orden: 30
busqueda:
  - is_redirect
  - is_error
  - is_success
plantilla: curso
---

## Explicación

`is_informational`, `is_success`, `is_redirect`, `is_client_error`, `is_server_error` e `is_error` clasifican el código.

## Ejemplo [1] · Clasificar estados

```python probar
for n in (101, 200, 302, 404, 503):
    r = httpx.Response(n)
    print(n, r.is_informational, r.is_success, r.is_redirect, r.is_client_error, r.is_server_error)
```

`is_error` cubre 4xx y 5xx, no 3xx.

### Resultado

Cada fila tiene `True` en su familia correspondiente.

## Para recordar

`is_error` cubre 4xx y 5xx, no 3xx.
