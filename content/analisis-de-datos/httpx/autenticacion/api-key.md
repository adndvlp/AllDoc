---
titulo: API Key
orden: 20
busqueda:
  - X-API-Key
  - clave
  - token
plantilla: curso
---

## Explicación

La API puede pedir una clave en un header o parámetro definido por su contrato. No existe un parámetro universal de API key en HTTPX.

## Ejemplo [1] · Adjuntar una clave ficticia

```python probar
with demo() as c:
    r = c.get("/echo", headers={"X-API-Key": "clave-demo"})
    print(r.request.headers["X-API-Key"])
```

Prefiere headers cuando la API lo permita, para no exponer secretos en URLs.

### Resultado

`clave-demo`; no es una credencial real.

## Para recordar

Prefiere headers cuando la API lo permita, para no exponer secretos en URLs.
