---
titulo: Reintentos y rate limits
orden: 10
busqueda:
  - retry
  - rate limiting
  - API quota
plantilla: curso
---

## Explicación

Un reintento repite una petición tras un fallo transitorio. El límite de peticiones exige controlar frecuencia, esperas y número de intentos.

## Ejemplo [1] · Recuperarse de un 503 con un reintento

```python probar
r = requests.get(BASE + "/flaky", params={"key": "manual"}, timeout=5)
if r.status_code == 503:
    r = requests.get(BASE + "/flaky", params={"key": "manual"}, timeout=5)
r.raise_for_status()
print(r.status_code)
```

No reintentes cualquier error ni indefinidamente.

### Resultado

200; en un servidor recién iniciado el primer intento devuelve 503.

## Para recordar

No reintentes cualquier error ni indefinidamente.
